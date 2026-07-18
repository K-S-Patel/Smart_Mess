import express from "express";
import { 
    loadAttendance, 
    processQRScan, 
    processManualAttendance, 
    clearAllTokensHandler 
} from "../../controllers/admin/attendance.controller.js";

const router = express.Router();

router.get("/", loadAttendance);
router.post("/scan-qr", processQRScan);
router.post("/manual", processManualAttendance);
router.post("/clear-tokens", clearAllTokensHandler);

export default router;