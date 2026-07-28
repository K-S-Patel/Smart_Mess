import db from '../../config/db.js'; // Adjust path to your MySQL pool/connection

const BillModel = {
  // 1. Generate bulk bills for a given month/year using the attendance table
  // Ignores inactive students & protects already 'Paid' bills from being overwritten
  generateMonthlyBills: async (month, year, dueDate) => {
    const query = `
      INSERT INTO bills (student_id, bill_month, bill_year, total_amount, final_amount, due_date, payment_status)
      SELECT 
        s.student_id,
        ? AS bill_month,
        ? AS bill_year,
        IFNULL(SUM(a.meal_amount), 0) AS total_amount,
        IFNULL(SUM(a.meal_amount), 0) AS final_amount,
        ? AS due_date,
        'Pending' AS payment_status
      FROM students s
      LEFT JOIN attendance a ON s.student_id = a.student_id 
        AND MONTH(a.attendance_date) = ? 
        AND YEAR(a.attendance_date) = ?
        AND a.status = 'Present'
      WHERE s.status = 'active'
      GROUP BY s.student_id
      ON DUPLICATE KEY UPDATE 
        total_amount = IF(bills.payment_status = 'Pending', VALUES(total_amount), bills.total_amount),
        final_amount = IF(bills.payment_status = 'Pending', VALUES(final_amount) - bills.rebate + bills.fine_amount, bills.final_amount),
        due_date = IF(bills.payment_status = 'Pending', VALUES(due_date), bills.due_date);
    `;
    const [result] = await db.query(query, [month, year, dueDate, month, year]);
    return result;
  },

  // 2. Get all bills with search/filter options
  getAllBills: async ({ month, year, status }) => {
    let query = `
      SELECT b.*, s.name AS student_name, s.enrollment_no, s.enrollment_no AS roll_number, s.room_no, s.hostel
      FROM bills b
      JOIN students s ON b.student_id = s.student_id
      WHERE 1=1
    `;
    const params = [];

    if (month) {
      query += ` AND b.bill_month = ?`;
      params.push(month);
    }
    if (year) {
      query += ` AND b.bill_year = ?`;
      params.push(year);
    }
    if (status) {
      query += ` AND b.payment_status = ?`;
      params.push(status);
    }

    query += ` ORDER BY b.generated_on DESC`;
    const [rows] = await db.query(query, params);
    return rows;
  },

  // 3. Search Pending Bill by Enrollment Number (For Counter/Payment Portal)
  getPendingBillByEnrollmentNo: async (enrollmentNo) => {
    const query = `
      SELECT b.*, s.name AS student_name, s.enrollment_no, s.enrollment_no AS roll_number, s.email, s.phone
      FROM bills b
      JOIN students s ON b.student_id = s.student_id
      WHERE s.enrollment_no = ? AND b.payment_status = 'Pending'
      ORDER BY b.bill_year DESC, b.bill_month DESC
      LIMIT 1
    `;
    const [rows] = await db.query(query, [enrollmentNo]);
    return rows[0] || null;
  },

  // 4. Mark bill as paid (For Quick Cash Entry directly from history table)
  markAsPaidCash: async (billId, paymentNotes) => {
    const query = `
      UPDATE bills 
      SET payment_status = 'Paid',
          payment_mode = 'Cash',
          paid_on = CURDATE(),
          payment_notes = ?
      WHERE bill_id = ?
    `;
    const [result] = await db.query(query, [paymentNotes || 'Paid via Cash to Admin', billId]);
    return result;
  },

  // 5. Process Manual Counter Payment (Handles flexible mode: Cash / Online)
  processManualPayment: async (billId, paymentMode, paymentNotes) => {
    const query = `
      UPDATE bills 
      SET payment_status = 'Paid',
          payment_mode = ?,
          paid_on = CURDATE(),
          payment_notes = ?
      WHERE bill_id = ?
    `;
    const [result] = await db.query(query, [paymentMode, paymentNotes || 'Paid at counter', billId]);
    return result;
  },

  // 6. Add fine or rebate manually
  updateBillAdjustments: async (billId, rebate, fineAmount) => {
    const query = `
      UPDATE bills 
      SET rebate = ?,
          fine_amount = ?,
          final_amount = (total_amount - ? + ?)
      WHERE bill_id = ?
    `;
    const [result] = await db.query(query, [rebate, fineAmount, rebate, fineAmount, billId]);
    return result;
  }
};

export default BillModel;