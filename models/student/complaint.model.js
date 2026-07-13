import db from '../../config/db.js'; // Adjust paths based on your db configurations

// 1. Create a new complaint from a student
export const createComplaint = async (studentId, subject, description) => {
    const query = `
        INSERT INTO complaints (student_id, title, description, status) 
        VALUES (?, ?, ?, 'Pending')
    `;
    const [result] = await db.execute(query, [studentId, subject, description]);
    return result.insertId;
};

// 2. Get all complaints with student name for the public feed
export const getAllPublicComplaints = async () => {
    const query = `
        SELECT c.id, c.title, c.description, c.status, c.admin_remarks, c.created_at, s.name 
        FROM complaints c
        JOIN students s ON c.student_id = s.student_id
        ORDER BY c.created_at DESC
    `;
    const [rows] = await db.execute(query);
    return rows;
};