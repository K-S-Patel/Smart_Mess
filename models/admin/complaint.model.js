import db from '../../config/db.js'; // Adjust paths based on your db configurations

// 1. Get all complaints for the admin dashboard
export const getAllComplaints = async () => {
    const query = `
        SELECT id, student_id, title, description, status, admin_remarks, created_at 
        FROM complaints 
        ORDER BY created_at DESC
    `;
    const [rows] = await db.execute(query);
    return rows;
};

// 2. Update status to 'Under Review'
export const updateComplaintToReview = async (id) => {
    const query = `
        UPDATE complaints 
        SET status = 'Under Review' 
        WHERE id = ?
    `;
    const [result] = await db.execute(query, [id]);
    return result;
};

// 3. Save admin response and mark as resolved
export const resolveComplaintWithRemarks = async (id, remarks) => {
    const query = `
        UPDATE complaints 
        SET status = 'Resolved', admin_remarks = ? 
        WHERE id = ?
    `;
    const [result] = await db.execute(query, [remarks, id]);
    return result;
};