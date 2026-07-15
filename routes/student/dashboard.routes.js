import express from "express";
import { loadDashboard, generateQRToken, expireQRToken } from "../../controllers/student/dashboard.controller.js";

const router = express.Router();

router.get("/", loadDashboard);

// NEW: Endpoint to handle AJAX request for QR generation
router.post("/generate-qr", generateQRToken);

router.post("/expire-qr", expireQRToken);

export default router;