import db from "../../config/db.js";

// Fetch historical attendance for current and last month only
export const getFilteredAttendanceList = async () => {
    const query = `
        SELECT 
            a.attendance_id,
            s.name AS student_name,
            s.enrollment_no,
            a.attendance_date,
            a.meal,
            a.status,
            a.meal_amount
        FROM attendance a
        JOIN students s ON a.student_id = s.student_id
        WHERE a.attendance_date >= DATE_SUB(DATE_FORMAT(CURDATE(), '%Y-%m-01'), INTERVAL 1 MONTH)
        ORDER BY a.attendance_date DESC, a.created_at DESC
    `;
    const [rows] = await db.query(query);
    return rows;
};

// Fetch token details if it is Active and not expired
export const verifyActiveToken = async (token) => {
    const query = `
        SELECT token_id, student_id, meal, expiry, status 
        FROM qr_tokens 
        WHERE token = ? AND status = 'Active' AND expiry > NOW()
    `;
    const [rows] = await db.query(query, [token]);
    return rows[0];
};

// Find current meal price from menu based on day and meal type
export const getMealPrice = async (day, meal) => {
    const query = `SELECT meal_amount FROM menus WHERE day = ? AND meal = ?`;
    const [rows] = await db.query(query, [day, meal]);
    return rows[0] ? rows[0].meal_amount : 0.00;
};

// Mark student attendance
export const insertAttendance = async (studentId, date, meal, amount) => {
    const query = `
        INSERT INTO attendance (student_id, attendance_date, meal, status, meal_amount)
        VALUES (?, ?, ?, 'Present', ?)
        ON DUPLICATE KEY UPDATE status = 'Present', meal_amount = ?
    `;
    const [result] = await db.execute(query, [studentId, date, meal, amount, amount]);
    return result;
};

// Mark token as Used
export const markTokenAsUsed = async (tokenId) => {
    const query = `UPDATE qr_tokens SET status = 'Used' WHERE token_id = ?`;
    const [result] = await db.execute(query, [tokenId]);
    return result;
};

// Clear all tokens from the table
export const deleteAllTokens = async () => {
    const query = `DELETE FROM qr_tokens`;
    const [result] = await db.execute(query);
    return result;
};