import db from '../../config/db.js'; // Adjust paths based on your db configurations

export const getDashboardMetrics = async () => {
    // 1. Total Student Counters
    const [studentsCount] = await db.execute(`
        SELECT 
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active_students
        FROM students
    `);

    // 2. Turnout Metrics for Current Date
    const [turnoutMetrics] = await db.execute(`
        SELECT 
            COUNT(DISTINCT student_id) as actual_scanned
        FROM attendance 
        WHERE attendance_date = CURDATE() AND meal = (
            CASE 
                WHEN HOUR(CURTIME()) < 11 THEN 'Breakfast'
                WHEN HOUR(CURTIME()) < 16 THEN 'Lunch'
                ELSE 'Dinner'
            END
        ) AND status = 'Present'
    `);

    const [activeLeaves] = await db.execute(`
        SELECT COUNT(*) as leaves_count 
        FROM meal_leave 
        WHERE meal_date = CURDATE() AND status = 'Approved'
    `);

    // 3. Billing & Revenue Tracker Metrics
    const [billingMetrics] = await db.execute(`
        SELECT 
            COALESCE(SUM(CASE WHEN payment_status = 'Paid' THEN final_amount END), 0) AS total_collected,
            COALESCE(SUM(CASE WHEN payment_status = 'Pending' THEN final_amount END), 0) AS total_outstanding
        FROM bills
    `);

    // 4. Critical & Low Stock Watchlist
    const [lowStockInventory] = await db.execute(`
        SELECT item_name, quantity, unit, minimum_quantity, is_low_stock 
        FROM inventory 
        WHERE is_low_stock = 1 OR quantity <= (minimum_quantity * 1.5)
        ORDER BY is_low_stock DESC, quantity ASC 
        LIMIT 3
    `);

    // 5. Recent Complaints Stream
    const [recentComplaints] = await db.execute(`
        SELECT c.complaint_id, c.subject, c.description, c.status, s.name, s.room_no
        FROM complaints c
        JOIN students s ON c.student_id = s.student_id
        ORDER BY c.created_at DESC 
        LIMIT 5
    `);

    // 6. Aggregate Weekly Turnout Trend Matrix
    const [weeklyTrendData] = await db.execute(`
        SELECT 
            DAYNAME(attendance_date) as day_label,
            SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) as actual_checkins
        FROM attendance
        WHERE attendance_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
        GROUP BY DAYNAME(attendance_date), attendance_date
        ORDER BY attendance_date ASC
    `);

    return {
        totalStudents: studentsCount[0].total || 0,
        activeStudents: studentsCount[0].active_students || 0,
        actualTurnout: turnoutMetrics[0].actual_scanned || 0,
        leavesCount: activeLeaves[0].leaves_count || 0,
        collectedFees: billingMetrics[0].total_collected || 0,
        outstandingFees: billingMetrics[0].total_outstanding || 0,
        lowStockItems: lowStockInventory,
        complaints: recentComplaints,
        weeklyTrend: weeklyTrendData
    };
};