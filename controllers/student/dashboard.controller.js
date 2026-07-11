// export const loadDashboard = (req, res) => {
//     res.render("student/dashboard")
// }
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
    getMealAnalytics
    

} from "../../models/student/dashboard.model.js";


export const loadDashboard = async (req, res) => {

    try {

        // Logged in Student ID
        const studentId = req.session.user.id;

        // Fetch all dashboard data in parallel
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



        // Separate Breakfast Lunch Dinner
        const breakfast = todayMenu.find(
            meal => meal.meal === "Breakfast"
        );

        const lunch = todayMenu.find(
            meal => meal.meal === "Lunch"
        );

        const dinner = todayMenu.find(
            meal => meal.meal === "Dinner"
        );



        // Chart Data
        const chartLabels = [];
        const mealsTaken = [];
        const mealsSkipped = [];

        analytics.forEach(row => {

            chartLabels.push(`Week ${row.week_no}`);

            mealsTaken.push(row.meals_taken);

            mealsSkipped.push(row.meals_skipped);

        });
        



        // Render Dashboard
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

    }

    catch (error) {

        console.error("Dashboard Error :", error);

        res.status(500).send("Unable to load dashboard.");

    }

};