import db from "../../config/db.js";

/* ==========================================================
   Student Basic Details
========================================================== */
export const getStudentDetails = async (studentId) => {
    const [rows] = await db.query(
        `
        SELECT
            student_id,
            enrollment_no,
            name,
            course,
            branch,
            year,
            room_no,
            hostel,
            profile_photo,
            status
        FROM students
        WHERE student_id = ?
        `,
        [studentId]
    );
    return rows[0];
};

/* ==========================================================
   Monthly Attendance Percentage
========================================================== */
export const getAttendancePercentage = async (studentId) => {
    const [rows] = await db.query(
        `
        SELECT
        ROUND(
            (
                SUM(status='Present') * 100.0
            ) / COUNT(*),
            2
        ) AS attendance_percentage
        FROM attendance
        WHERE student_id = ?
        AND MONTH(attendance_date)=MONTH(CURDATE())
        AND YEAR(attendance_date)=YEAR(CURDATE())
        `,
        [studentId]
    );
    return rows[0];
};

/* ==========================================================
   Current Month Bill
========================================================== */
export const getCurrentBill = async (studentId) => {
    const [rows] = await db.query(
        `
        SELECT
            total_amount,
            rebate,
            final_amount,
            due_date,
            payment_status
        FROM bills
        WHERE student_id=?
        ORDER BY bill_id DESC
        LIMIT 1
        `,
        [studentId]
    );
    return rows[0];
};

/* ==========================================================
   Meals Skipped This Month
========================================================== */
export const getMealLeaveSummary = async (studentId) => {
    const [rows] = await db.query(
        `
        SELECT
            COUNT(*) AS skipped_meals,
            IFNULL(SUM(rebate_amount),0) AS total_rebate
        FROM meal_leave
        WHERE student_id=?
        AND status='Approved'
        AND MONTH(meal_date)=MONTH(CURDATE())
        AND YEAR(meal_date)=YEAR(CURDATE())
        `,
        [studentId]
    );
    return rows[0];
};

/* ==========================================================
   Current Active QR Token
========================================================== */
export const getActiveQRToken = async (studentId) => {
    const [rows] = await db.query(
        `
        SELECT
            token,
            meal,
            expiry
        FROM qr_tokens
        WHERE student_id=?
        AND status='Active'
        ORDER BY expiry ASC
        LIMIT 1
        `,
        [studentId]
    );
    return rows[0];
};

/* ==========================================================
   Today's Menu
========================================================== */
export const getTodayMenu = async () => {
    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long"
    });
    const [rows] = await db.query(
        `
        SELECT
            meal,
            items,
            meal_amount,
            start_time,
            end_time
        FROM menus
        WHERE day=?
        ORDER BY FIELD(meal,'Breakfast','Lunch','Dinner')
        `,
        [today]
    );
    return rows;
};

/* ==========================================================
   Total Meal Cost Of Today
========================================================== */
export const getTodayMealCost = async () => {
    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long"
    });
    const [rows] = await db.query(
        `
        SELECT
            SUM(meal_amount) AS total_cost
        FROM menus
        WHERE day=?
        `,
        [today]
    );
    return rows[0];
};

/* ==========================================================
   Latest Notices
========================================================== */
export const getLatestNotices = async () => {
    const [rows] = await db.query(
        `
        SELECT
            title,
            description,
            category,
            publish_date
        FROM notices
        ORDER BY publish_date DESC
        LIMIT 5
        `
    );
    return rows;
};

/* ==========================================================
   Monthly Analytics Chart
========================================================== */
export const getMealAnalytics = async (studentId) => {
    const [rows] = await db.query(
        `
        SELECT
            WEEK(attendance_date,1)-
            WEEK(DATE_SUB(attendance_date,INTERVAL DAY(attendance_date)-1 DAY),1)+1
            AS week_no,
            SUM(status='Present') AS meals_taken,
            SUM(status='Absent') AS meals_skipped
        FROM attendance
        WHERE student_id=?
        AND MONTH(attendance_date)=MONTH(CURDATE())
        AND YEAR(attendance_date)=YEAR(CURDATE())
        GROUP BY week_no
        ORDER BY week_no
        `,
        [studentId]
    );
    return rows;
};

export const saveNewQRToken = async (studentId, token, meal, expiryTime) => {
    try {
        const query = `INSERT INTO qr_tokens (student_id, token, meal, expiry, status) VALUES (?, ?, ?, ?, 'Active')`;
        const [result] = await db.execute(query, [studentId, token, meal, expiryTime]);
        return result; 
    } catch (error) {
        throw error;
    }
};

/* ==========================================================
   Update Token Status To Expired
========================================================== */
export const updateTokenToExpired = async (token) => {
    try {
        const query = `UPDATE qr_tokens SET status = 'Expired' WHERE token = ? AND status = 'Active'`;
        const [result] = await db.execute(query, [token]);
        return result;
    } catch (error) {
        throw error;
    }
};