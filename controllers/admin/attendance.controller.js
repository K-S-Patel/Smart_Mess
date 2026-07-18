import {
    getFilteredAttendanceList,
    verifyActiveToken,
    getMealPrice,
    insertAttendance,
    markTokenAsUsed,
    deleteAllTokens
} from "../../models/admin/attendance.model.js";

// Helper to calculate current meal structure type by time
const getCurrentMealType = () => {
    const currentHour = new Date().getHours();
    if (currentHour >= 11 && currentHour < 16) return 'Lunch';
    if (currentHour >= 16 || currentHour < 4) return 'Dinner';
    return 'Breakfast';
};

export const loadAttendance = async (req, res) => {
    try {
        const attendanceRecords = await getFilteredAttendanceList();
        const currentMeal = getCurrentMealType();
        
        // Filter live count for today's current meal
        const todayStr = new Date().toISOString().split('T')[0];
        const liveCount = attendanceRecords.filter(r => 
            new Date(r.attendance_date).toISOString().split('T')[0] === todayStr && 
            r.meal === currentMeal && 
            r.status === 'Present'
        ).length;

        res.render("admin/attendance/list", {
            attendanceRecords,
            currentMeal,
            liveCount
        });
    } catch (error) {
        console.error("Error loading admin attendance:", error);
        res.status(500).send("Internal Server Error");
    }
};

export const processQRScan = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) return res.status(400).json({ success: false, error: "Token data missing." });

        const tokenData = await verifyActiveToken(token);
        if (!tokenData) {
            return res.status(400).json({ success: false, error: "Token is invalid, already used, or expired." });
        }

        const todayDay = new Date().toLocaleDateString("en-US", { weekday: "long" });
        const todayDate = new Date().toISOString().split('T')[0];

        const mealPrice = await getMealPrice(todayDay, tokenData.meal);
        
        // Log attendance and mark token state
        await insertAttendance(tokenData.student_id, todayDate, tokenData.meal, mealPrice);
        await markTokenAsUsed(tokenData.token_id);

        return res.status(200).json({ success: true, message: "Attendance logged successfully via QR!" });
    } catch (error) {
        console.error("QR Scan Error:", error);
        return res.status(500).json({ success: false, error: "Database error or duplicate log entry." });
    }
};

export const processManualAttendance = async (req, res) => {
    try {
        const { studentId } = req.body;
        if (!studentId) return res.status(400).json({ success: false, error: "Student ID is required." });

        const currentMeal = getCurrentMealType();
        const todayDay = new Date().toLocaleDateString("en-US", { weekday: "long" });
        const todayDate = new Date().toISOString().split('T')[0];

        const mealPrice = await getMealPrice(todayDay, currentMeal);
        await insertAttendance(studentId, todayDate, currentMeal, mealPrice);

        return res.status(200).json({ success: true, message: "Manual attendance marked successfully!" });
    } catch (error) {
        console.error("Manual Attendance Error:", error);
        return res.status(500).json({ success: false, error: "Failed to log manual entry. Check constraints." });
    }
};

export const clearAllTokensHandler = async (req, res) => {
    try {
        await deleteAllTokens();
        return res.status(200).json({ success: true, message: "All qr tokens flushed successfully." });
    } catch (error) {
        console.error("Error clearing tokens:", error);
        return res.status(500).json({ success: false, error: "Failed to wipe token log storage." });
    }
};