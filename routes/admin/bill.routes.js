import express from "express";
import { 
  renderHistory, 
  renderGeneratePage, 
  generateBills, 
  updateCashPayment, 
  updateAdjustments,
  renderPaymentPortal,   // Added for counter page view
  submitManualPayment     // Added for manual cash/online submission
} from "../../controllers/admin/bill.controller.js";

const router = express.Router();

// 1. Root route redirects to history
router.get("/", (req, res) => {
  res.redirect("/admin/bills/history"); 
});

// 2. View routes
router.get("/history", renderHistory);
router.get("/generate", renderGeneratePage);
router.get("/payment", renderPaymentPortal); // NEW: Counter Payment Page (Search by enrollment)

// 3. Action routes
router.post("/generate", generateBills);
router.post("/pay-cash", updateCashPayment);
router.post("/adjustments", updateAdjustments);
router.post("/manual-payment", submitManualPayment); // NEW: Submit Cash/Offline Payment

export default router;