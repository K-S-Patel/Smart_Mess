import db from '../../config/db.js'; // Adjust paths based on your db configurations

export const StudentModel = {
    // Get all students matching an optional search filter
    getAll: async (search = '') => {
        let query = `SELECT student_id, enrollment_no, username, name, email, phone, course, branch, year, room_no, hostel, status FROM students`;
        let params = [];

        if (search.trim() !== '') {
            query += ` WHERE name LIKE ? OR enrollment_no LIKE ?`;
            params.push(`%${search}%`, `%${search}%`);
        }
        
        query += ` ORDER BY created_at DESC`;
        const [rows] = await db.execute(query, params);
        return rows;
    },

    // Save student details to DB
    create: async (studentData) => {
        const query = `
            INSERT INTO students 
            (enrollment_no, username, name, email, phone, course, branch, year, room_no, hostel, password, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const params = [
            studentData.enrollment_no,
            studentData.username,
            studentData.name,
            studentData.email,
            studentData.phone,
            studentData.course,
            studentData.branch,
            studentData.year || null,
            studentData.room_no || null,
            studentData.hostel || null,
            studentData.password, // Ideally hashed before arrival here
            studentData.status || 'active'
        ];
        const [result] = await db.execute(query, params);
        return result.insertId;
    },

    // Toggle Status Method
    toggleStatus: async (id, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
        const query = `UPDATE students SET status = ? WHERE student_id = ?`;
        await db.execute(query, [newStatus, id]);
        return newStatus;
    },

    // Fetch metric aggregate dashboard figures dynamically
    getMetrics: async () => {
        const [totalRows] = await db.execute(`SELECT COUNT(*) as total FROM students`);
        const [activeRows] = await db.execute(`SELECT COUNT(*) as active FROM students WHERE status = 'active'`);
        return {
            total: totalRows[0].total,
            active: activeRows[0].active
        };
    }
};