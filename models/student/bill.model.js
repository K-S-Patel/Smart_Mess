import db from "../../config/db.js";

export const getStudentById = async (studentId) => {
    const [rows] = await db.query(
        `SELECT student_id, enrollment_no, name, username, email, phone, course, branch, year, room_no, hostel, status
         FROM students
         WHERE student_id = ?
         LIMIT 1`,
        [studentId]
    );

    return rows[0] || null;
};

export const getLatestBillForStudent = async (studentId) => {
    const [rows] = await db.query(
        `SELECT b.*, s.name AS student_name, s.enrollment_no, s.room_no, s.hostel
         FROM bills b
         JOIN students s ON s.student_id = b.student_id
         WHERE b.student_id = ?
         ORDER BY b.bill_year DESC, b.bill_month DESC, b.bill_id DESC
         LIMIT 1`,
        [studentId]
    );

    return rows[0] || null;
};

export const getBillByIdAndStudentId = async (studentId, billId) => {
    const [rows] = await db.query(
        `SELECT b.*, s.name AS student_name, s.enrollment_no, s.room_no, s.hostel
         FROM bills b
         JOIN students s ON s.student_id = b.student_id
         WHERE b.bill_id = ? AND b.student_id = ?
         LIMIT 1`,
        [billId, studentId]
    );

    return rows[0] || null;
};

export const getPaymentHistoryForStudent = async (studentId) => {
    const [rows] = await db.query(
        `SELECT transaction_id,
                order_id,
                payment_id,
                amount,
                currency,
                status,
                payment_method,
                created_at,
                processed_at,
                notes
         FROM payment_transactions
         WHERE student_id = ?
         ORDER BY created_at DESC`,
        [studentId]
    );

    return rows;
};

export const createPaymentTransaction = async ({ studentId, billId, orderId, amount, currency, status, receipt, notes }) => {
    const query = `
        INSERT INTO payment_transactions (
            student_id,
            bill_id,
            order_id,
            amount,
            currency,
            status,
            receipt,
            notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(query, [
        studentId,
        billId,
        orderId,
        amount,
        currency || "INR",
        status || "created",
        receipt || null,
        notes || null
    ]);

    return result;
};

export const getPaymentTransactionByOrderId = async (orderId) => {
    const [rows] = await db.query(
        `SELECT *
         FROM payment_transactions
         WHERE order_id = ?
         LIMIT 1`,
        [orderId]
    );

    return rows[0] || null;
};

export const getPaymentTransactionByPaymentId = async (paymentId) => {
    const [rows] = await db.query(
        `SELECT *
         FROM payment_transactions
         WHERE payment_id = ?
         LIMIT 1`,
        [paymentId]
    );

    return rows[0] || null;
};

export const updatePaymentTransaction = async ({
    orderId,
    paymentId,
    signature,
    status,
    paymentMethod,
    razorpayEvent,
    notes,
    processedAt
}) => {
    const query = `
        UPDATE payment_transactions
        SET payment_id = COALESCE(?, payment_id),
            signature = COALESCE(?, signature),
            status = ?,
            payment_method = COALESCE(?, payment_method),
            razorpay_event = COALESCE(?, razorpay_event),
            notes = COALESCE(?, notes),
            processed_at = COALESCE(?, processed_at),
            updated_at = CURRENT_TIMESTAMP
        WHERE order_id = ?
    `;

    const [result] = await db.query(query, [
        paymentId || null,
        signature || null,
        status,
        paymentMethod || null,
        razorpayEvent || null,
        notes || null,
        processedAt || null,
        orderId
    ]);

    return result;
};

export const markBillPaidOnline = async (billId, paymentId) => {
    const query = `
        UPDATE bills
        SET payment_status = 'Paid',
            payment_mode = 'Online',
            paid_on = CURDATE(),
            payment_notes = CONCAT('Paid via Razorpay: ', ?)
        WHERE bill_id = ?
        AND payment_status <> 'Paid'
    `;

    const [result] = await db.query(query, [paymentId, billId]);
    return result;
};
