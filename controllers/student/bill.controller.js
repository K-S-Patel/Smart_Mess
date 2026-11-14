import crypto from "crypto";

import db from "../../config/db.js";
import razorpay from "../../config/razorpay.js";
import {
    getStudentById,
    getLatestBillForStudent,
    getBillByIdAndStudentId,
    getPaymentHistoryForStudent,
    createPaymentTransaction,
    getPaymentTransactionByOrderId,
    getPaymentTransactionByPaymentId,
    updatePaymentTransaction,
    markBillPaidOnline
} from "../../models/student/bill.model.js";

const formatMoney = (value) => {
    const numericValue = Number(value || 0);
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(numericValue);
};

export const loadBill = async (req, res) => {
    try {
        const studentId = Number(req.session?.user?.id);

        if (!studentId) {
            return res.redirect("/auth/student/login");
        }

        const [student, bill, paymentHistory] = await Promise.all([
            getStudentById(studentId),
            getLatestBillForStudent(studentId),
            getPaymentHistoryForStudent(studentId)
        ]);

        if (!student) {
            return res.status(404).send("Student profile not found.");
        }

        res.render("student/bill/bill", {
            student,
            bill,
            paymentHistory,
            formatMoney,
            razorpayKeyId: process.env.RAZORPAY_KEY_ID || ""
        });
    } catch (error) {
        console.error("Student bill load error:", error);
        res.status(500).send("Unable to load bill details.");
    }
};

export const createRazorpayOrder = async (req, res) => {
    try {
        const studentId = Number(req.session?.user?.id);

        if (!studentId) {
            return res.status(401).json({ success: false, error: "Unauthorized access." });
        }

        if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
            return res.status(500).json({
                success: false,
                error: "Razorpay is not configured on this server."
            });
        }

        const bill = await getLatestBillForStudent(studentId);

        if (!bill) {
            return res.status(404).json({ success: false, error: "No bill found for this student." });
        }

        if (bill.payment_status === "Paid") {
            return res.status(400).json({
                success: false,
                error: "This bill is already fully paid."
            });
        }

        const amountInPaise = Math.round(Number(bill.final_amount || 0) * 100);

        if (amountInPaise <= 0) {
            return res.status(400).json({
                success: false,
                error: "Bill amount must be greater than zero."
            });
        }

        const order = await razorpay.orders.create({
            amount: amountInPaise,
            currency: "INR",
            receipt: `bill_${bill.bill_id}`,
            notes: {
                student_id: String(studentId),
                bill_id: String(bill.bill_id),
                student_name: studentId ? String(studentId) : "student"
            }
        });

        await createPaymentTransaction({
            studentId,
            billId: bill.bill_id,
            orderId: order.id,
            amount: Number(bill.final_amount),
            currency: order.currency,
            status: "created",
            receipt: order.receipt,
            notes: JSON.stringify(order.notes)
        });

        return res.status(200).json({
            success: true,
            order,
            amount: Number(bill.final_amount)
        });
    } catch (error) {
        console.error("Razorpay order creation error:", error);
        return res.status(500).json({
            success: false,
            error: "Unable to create Razorpay order."
        });
    }
};

export const verifyRazorpayPayment = async (req, res) => {
    try {
        const studentId = Number(req.session?.user?.id);

        if (!studentId) {
            return res.status(401).json({ success: false, error: "Unauthorized access." });
        }

        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bill_id } = req.body || {};

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({
                success: false,
                error: "Missing payment verification fields."
            });
        }

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                error: "Invalid Razorpay payment signature."
            });
        }

        const paymentRecord = await getPaymentTransactionByPaymentId(razorpay_payment_id);

        if (paymentRecord && paymentRecord.status === "paid") {
            return res.status(200).json({
                success: true,
                message: "Payment already verified and processed."
            });
        }

        const selectedBillId = Number(bill_id || paymentRecord?.bill_id);
        const bill = await getBillByIdAndStudentId(studentId, selectedBillId);

        if (!bill) {
            return res.status(404).json({
                success: false,
                error: "Bill not found for this student."
            });
        }

        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            const [rows] = await connection.query(
                `SELECT * FROM payment_transactions WHERE order_id = ? AND student_id = ? FOR UPDATE`,
                [razorpay_order_id, studentId]
            );

            if (rows.length === 0) {
                await connection.query(
                    `INSERT INTO payment_transactions (student_id, bill_id, order_id, payment_id, signature, amount, currency, status, receipt, notes)
                     VALUES (?, ?, ?, ?, ?, ?, ?, 'paid', ?, ?)
                     ON DUPLICATE KEY UPDATE
                        payment_id = VALUES(payment_id),
                        signature = VALUES(signature),
                        status = 'paid'`,
                    [
                        studentId,
                        bill.bill_id,
                        razorpay_order_id,
                        razorpay_payment_id,
                        razorpay_signature,
                        Number(bill.final_amount),
                        "INR",
                        `bill_${bill.bill_id}`,
                        JSON.stringify({ bill_id: bill.bill_id, payment_verified: true })
                    ]
                );
            }

            const [updateBills] = await connection.query(
                `UPDATE bills
                 SET payment_status = 'Paid',
                     payment_mode = 'Online',
                     paid_on = CURDATE(),
                     payment_notes = CONCAT('Paid via Razorpay: ', ?)
                 WHERE bill_id = ?
                 AND student_id = ?
                 AND payment_status <> 'Paid'`,
                [razorpay_payment_id, bill.bill_id, studentId]
            );

            await connection.query(
                `UPDATE payment_transactions
                 SET payment_id = ?,
                     signature = ?,
                     status = 'paid',
                     payment_method = 'Razorpay',
                     processed_at = CURRENT_TIMESTAMP,
                     notes = COALESCE(notes, 'Payment verified on server')
                 WHERE order_id = ? AND student_id = ?`,
                [razorpay_payment_id, razorpay_signature, razorpay_order_id, studentId]
            );

            await connection.commit();

            return res.status(200).json({
                success: true,
                message: "Payment verified successfully.",
                paid: updateBills.affectedRows > 0
            });
        } catch (transactionError) {
            await connection.rollback();
            throw transactionError;
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error("Payment verification error:", error);
        return res.status(500).json({
            success: false,
            error: "Payment verification failed."
        });
    }
};

export const handleRazorpayWebhook = async (req, res) => {
    try {
        const rawBody = req.body ? req.body.toString() : "";
        const signature = req.headers["x-razorpay-signature"];
        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "";

        if (!signature || !webhookSecret) {
            return res.status(400).send("Webhook verification failed.");
        }

        const expectedSignature = crypto
            .createHmac("sha256", webhookSecret)
            .update(rawBody)
            .digest("hex");

        if (expectedSignature !== signature) {
            return res.status(400).send("Invalid webhook signature.");
        }

        const payload = JSON.parse(rawBody);
        const eventName = payload.event;
        const paymentEntity = payload.payload?.payment?.entity;
        const orderEntity = payload.payload?.order?.entity;

        if (!paymentEntity && !orderEntity) {
            return res.status(400).send("Webhook payload missing required entities.");
        }

        const orderId = orderEntity?.id || paymentEntity?.order_id;

        if (!orderId) {
            return res.status(400).send("Webhook missing order identifier.");
        }

        const existingTransaction = await getPaymentTransactionByOrderId(orderId);

        if (!existingTransaction) {
            return res.status(200).send("No matching transaction found; webhook ignored.");
        }

        if (existingTransaction.status === "paid" && (eventName === "payment.captured" || eventName === "order.paid")) {
            return res.status(200).send("Duplicate payment event already processed.");
        }

        if (eventName === "payment.failed") {
            await updatePaymentTransaction({
                orderId,
                paymentId: paymentEntity?.id || null,
                signature: null,
                status: "failed",
                paymentMethod: paymentEntity?.method || null,
                razorpayEvent: eventName,
                notes: JSON.stringify(paymentEntity || {}),
                processedAt: new Date()
            });

            return res.status(200).send("Payment failed recorded.");
        }

        if (eventName === "payment.captured" || eventName === "order.paid") {
            await updatePaymentTransaction({
                orderId,
                paymentId: paymentEntity?.id || null,
                signature: paymentEntity?.signature || null,
                status: "paid",
                paymentMethod: paymentEntity?.method || null,
                razorpayEvent: eventName,
                notes: JSON.stringify(paymentEntity || {}),
                processedAt: new Date()
            });

            if (existingTransaction.bill_id) {
                await markBillPaidOnline(existingTransaction.bill_id, paymentEntity?.id || existingTransaction.payment_id || orderId);
            }

            return res.status(200).send("Payment captured and bill updated.");
        }

        return res.status(200).send("Webhook event acknowledged.");
    } catch (error) {
        console.error("Webhook processing error:", error);
        return res.status(500).send("Webhook processing failed.");
    }
};
