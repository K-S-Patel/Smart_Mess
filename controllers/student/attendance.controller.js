import { getCurrMonthAttendance } from "../../models/student/attendance.model.js";

export const loadAttendance = async (req, res) => {
    try {
        const studentId = req.session?.user?.id || 1; 
        const attendanceRecords = await getCurrMonthAttendance(studentId);

        // 1. Group records by date
        const groupedHistory = {};

        attendanceRecords.forEach(record => {
            const dateStr = record.formatted_date; // YYYY-MM-DD
            const mealType = record.meal_type?.toLowerCase(); // 'breakfast', 'lunch', 'dinner'
            
            // Agar ye date pehli baar aayi hai, to initialize karein
            if (!groupedHistory[dateStr]) {
                groupedHistory[dateStr] = {
                    date: record.attendance_date,
                    breakfast: '-',
                    lunch: '-',
                    dinner: '-'
                };
            }

            // Status set karna: Present -> P, Absent -> A, baaki ke liye '-'
            let displayStatus = '-';
            if (record.status === 'Present') displayStatus = 'P';
            else if (record.status === 'Absent') displayStatus = 'A';

            if (mealType === 'breakfast' || mealType === 'lunch' || mealType === 'dinner') {
                groupedHistory[dateStr][mealType] = displayStatus;
            }
        });

        // Object ko array me convert karna taaki loop chala sakein
        const historyList = Object.values(groupedHistory);

        // 2. Today's Live Status Logic (Pehle ki tarah hi)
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
            historyList, // Ab table ke liye ye naya data jayega
            todaysStatus 
        });

    } catch (error) {
        console.error("Error loading attendance:", error);
        res.status(500).send("Internal Server Error");
    }
};