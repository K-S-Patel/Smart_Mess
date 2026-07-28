import BillModel from "../../models/admin/bill.model.js";

// Render Bill History / All Bills Page
export const renderHistory = async (req, res) => {
  try {
    const { month, year, status } = req.query;
    const bills = await BillModel.getAllBills({ month, year, status });
    
    res.render("admin/bill/history", { 
      bills, 
      filters: { month, year, status } 
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading bill history.");
  }
};

// Render Generate Bills Page
export const renderGeneratePage = (req, res) => {
  res.render("admin/bill/generate");
};

// Process Bulk Generation
export const generateBills = async (req, res) => {
  try {
    const { month, year, due_date } = req.body;
    await BillModel.generateMonthlyBills(month, year, due_date);
    res.redirect("/admin/bills/history");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error generating bills.");
  }
};

// Mark Cash Payment directly from history page
export const updateCashPayment = async (req, res) => {
  try {
    const { bill_id, notes } = req.body;
    await BillModel.markAsPaidCash(bill_id, notes);
    res.redirect("/admin/bills/history");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error updating payment.");
  }
};

// Update Rebate / Fine
export const updateAdjustments = async (req, res) => {
  try {
    const { bill_id, rebate, fine_amount } = req.body;
    await BillModel.updateBillAdjustments(bill_id, rebate || 0, fine_amount || 0);
    res.redirect("/admin/bills/history");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error updating bill adjustments.");
  }
};

// Render Counter Payment Portal Page (Search by enrollment)
export const renderPaymentPortal = async (req, res) => {
  try {
    const { enrollment_no } = req.query;
    let bill = null;
    let message = null;

    if (enrollment_no) {
      bill = await BillModel.getPendingBillByEnrollmentNo(enrollment_no);
      if (!bill) {
        message = "No pending bill found for this Enrollment Number.";
      }
    }

    res.render("admin/bill/payment", { 
      bill, 
      enrollment_no: enrollment_no || '', 
      message 
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching student payment details.");
  }
};

// Process Manual Payment Submission from Payment Portal (MISSING FUNCTION ADDED HERE)
export const submitManualPayment = async (req, res) => {
  try {
    const { bill_id, payment_mode, notes, enrollment_no } = req.body;
    await BillModel.processManualPayment(bill_id, payment_mode, notes);
    
    // Redirect back to payment page with updated view
    res.redirect(`/admin/bills/payment?enrollment_no=${enrollment_no}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error submitting payment.");
  }
};