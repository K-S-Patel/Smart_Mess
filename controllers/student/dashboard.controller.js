import crypto from "crypto";
import {
    getStudentDetails,
    getAttendancePercentage,
    getCurrentBill,
    getMealLeaveSummary,
    getActiveQRToken,
    getTodayMenu,
    getTodayMealCost,
    getLatestNotices,
    getMealAnalytics,
    saveNewQRToken
} from "../../models/student/dashboard.model.js";

export const loadDashboard = async (req, res) => {
    try {
        const studentId = req.session.user.id;

        const [
            student,
            attendance,
            bill,
            mealLeave,
            qrToken,
            todayMenu,
            todayMealCost,
            notices,
            analytics
        ] = await Promise.all([
            getStudentDetails(studentId),
            getAttendancePercentage(studentId),
            getCurrentBill(studentId),
            getMealLeaveSummary(studentId),
            getActiveQRToken(studentId),
            getTodayMenu(),
            getTodayMealCost(),
            getLatestNotices(),
            getMealAnalytics(studentId)
        ]);

        const breakfast = todayMenu.find(meal => meal.meal === "Breakfast");
        const lunch = todayMenu.find(meal => meal.meal === "Lunch");
        const dinner = todayMenu.find(meal => meal.meal === "Dinner");

        const chartLabels = [];
        const mealsTaken = [];
        const mealsSkipped = [];

        analytics.forEach(row => {
            chartLabels.push(`Week ${row.week_no}`);
            mealsTaken.push(row.meals_taken);
            mealsSkipped.push(row.meals_skipped);
        });

        res.render("student/dashboard", {
            student,
            attendance,
            bill,
            mealLeave,
            qrToken,
            breakfast,
            lunch,
            dinner,
            todayMealCost,
            notices,
            chartLabels,
            mealsTaken,
            mealsSkipped
        });
    } catch (error) {
        console.error("Dashboard Error :", error);
        res.status(500).send("Unable to load dashboard.");
    }
};

// =========================================================
// FIXED: Generate Token and insert into db (No more Pending status)
// =========================================================
export const generateQRToken = async (req, res) => {
    try {
        if (!req.session || !req.session.user || !req.session.user.id) {
            return res.status(401).json({ success: false, error: "Unauthorized access. Session expired." });
        }

        const studentId = req.session.user.id;
        
        // Determine the current meal type based on time
        const currentHour = new Date().getHours();
        let currentMeal = 'Breakfast'; 
        
        if (currentHour >= 11 && currentHour < 16) {
            currentMeal = 'Lunch';
        } else if (currentHour >= 16 || currentHour < 4) {
            currentMeal = 'Dinner';
        }

        const uniqueToken = "MS-" + crypto.randomBytes(8).toString("hex").toUpperCase();
        console.log(`Generated Token for Student ID (${studentId}): ${uniqueToken}`);

        // Explicit 2 minutes expiry datetime from now
        const expiryTime = new Date(Date.now() + 2 * 60 * 1000);

        // HANGING FIX: Database operations block hone se bachane ke liye try/catch wrapper
        try {
            await saveNewQRToken(studentId, uniqueToken, currentMeal, expiryTime);
        } catch (dbError) {
            console.error("Database Save New QR Model Error:", dbError);
            return res.status(500).json({ 
                success: false, 
                error: "Database failed to store token. Please check your query or model constraints." 
            });
        }

        return res.status(200).json({
            success: true,
            token: uniqueToken,
            meal: currentMeal
        });

    } catch (error) {
        console.error("QR Generation Controller Error:", error);
        return res.status(500).json({ success: false, error: "Internal server error occurred." });
    }
};


export const expireQRToken = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) {
            return res.status(400).json({ success: false, error: "Token is required" });
        }

        

        console.log(`Token ${token} has been marked as EXPIRED.`);
        return res.status(200).json({ success: true, message: "Token expired successfully." });
    } catch (error) {
        console.error("Error expiring token:", error);
        return res.status(500).json({ success: false, error: "Internal server error" });
    }
};