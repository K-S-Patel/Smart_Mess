import db from "../../config/db.js";

/* ==========================================================
   Fetch All Notices (Latest to Oldest)
========================================================== */
export const getAllNotices = async () => {
    const [rows] = await db.query(
        `
        SELECT 
            notice_id,
            title,
            description,
            category,
            publish_date,
            created_at
        FROM notices
        ORDER BY created_at DESC
        `
    );
    return rows;
};

/* ==========================================================
   Create / Insert New Notice
========================================================== */
export const createNotice = async (noticeData) => {
    const [result] = await db.query(
        `
        INSERT INTO notices (title, description, category, publish_date)
        VALUES (?, ?, ?, ?)
        `,
        [
            noticeData.title,
            noticeData.description,
            noticeData.category || 'General',
            noticeData.publish_date
        ]
    );
    return result.insertId;
};