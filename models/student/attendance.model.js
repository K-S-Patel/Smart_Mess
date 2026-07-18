import db from "../../config/db.js";

export const getCurrMonthAttendance = async (studentId) => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; // January = 0
    const currentYear = currentDate.getFullYear();

    const [rows] = await db.query(
        `
        SELECT *, DATE_FORMAT(attendance_date, '%Y-%m-%d') as formatted_date
        FROM attendance
        WHERE student_id = ?
        AND MONTH(attendance_date) = ?
        AND YEAR(attendance_date) = ?
        ORDER BY attendance_date DESC
        `,
        [studentId, currentMonth, currentYear]
    );

    return rows;
};


export const getTokenStatusFromDb = async (token) => {
    const query = "SELECT status FROM qr_tokens WHERE token = ?";
    const [rows] = await db.query(query, [token]);
    return rows[0] || null;
};