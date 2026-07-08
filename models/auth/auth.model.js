import db from "../../config/db.js";

// Find Student by Username
export const findStudentByUsername = async (username) => {

    const [rows] = await db.query(
        `SELECT * FROM students WHERE username = ? LIMIT 1`,
        [username]
    );

    return rows[0];
};

// Find Staff by Email
export const findStaffByEmail = async (email) => {

    const [rows] = await db.query(
        `SELECT * FROM staff WHERE email = ? LIMIT 1`,
        [email]
    );

    return rows[0];
};