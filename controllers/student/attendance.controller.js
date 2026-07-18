import { getCurrMonthAttendance, getTokenStatusFromDb } from "../../models/student/attendance.model.js";

export const loadAttendance = async (req, res) => {
    try {
        const studentId = req.session?.user?.id || 1; 
        const attendanceRecords = await getCurrMonthAttendance(studentId);

        
        const groupedHistory = {};

        attendanceRecords.forEach(record => {
            const dateStr = record.formatted_date; // YYYY-MM-DD
            const mealType = record.meal_type?.toLowerCase(); // 'breakfast', 'lunch', 'dinner'
            
            if (!groupedHistory[dateStr]) {
                groupedHistory[dateStr] = {
                    date: record.attendance_date,
                    breakfast: '-',
                    lunch: '-',
                    dinner: '-'
                };
            }

            let displayStatus = '-';
            if (record.status === 'Present') displayStatus = 'P';
            else if (record.status === 'Absent') displayStatus = 'A';

            if (mealType === 'breakfast' || mealType === 'lunch' || mealType === 'dinner') {
                groupedHistory[dateStr][mealType] = displayStatus;
            }
        });

        const historyList = Object.values(groupedHistory);

        // 2. Today's Live Status Logic
        const todayStr = new Date().toISOString().split('T')[0];
        const todayMeals = attendanceRecords.filter(record => record.formatted_date === todayStr);
        const currentHour = new Date().getHours();

        const todaysStatus = {
            breakfast: currentHour < 11 ? "Upcoming" : "Not Taken",
            lunch: currentHour < 16 ? "Upcoming" : "Not Taken",
            dinner: currentHour < 22 ? "Upcoming" : "Not Taken"
        };

        todayMeals.forEach(record => {
            const type = record.meal_type?.toLowerCase();
            if (todaysStatus.hasOwnProperty(type)) {
                todaysStatus[type] = record.status;
            }
        });

        res.render("student/attendance/attendance", { 
            historyList, 
            todaysStatus 
        });

    } catch (error) {
        console.error("Error loading attendance:", error);
        res.status(500).send("Internal Server Error");
    }
};


export const checkTokenStatus = async (req, res) => {
    try {
        const { token } = req.query;
        if (!token) {
            return res.status(400).json({ success: false, error: "Token is required" });
        }

        
        const tokenData = await getTokenStatusFromDb(token);

        if (!tokenData) {
            return res.status(404).json({ success: false, error: "Token not found" });
        }

        return res.status(200).json({ success: true, status: tokenData.status });
    } catch (error) {
        console.error("Error checking token status:", error);
        return res.status(500).json({ success: false, error: "Internal server error" });
    }
};