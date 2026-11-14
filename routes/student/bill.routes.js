import express from "express";

import {
    loadBill,
    createRazorpayOrder,
    verifyRazorpayPayment,
    handleRazorpayWebhook
} from "../../controllers/student/bill.controller.js";

const router = express.Router();

router.get("/", loadBill);
router.post("/create-order", createRazorpayOrder);
router.post("/verify-payment", verifyRazorpayPayment);
router.post("/webhook", handleRazorpayWebhook);

export default router;