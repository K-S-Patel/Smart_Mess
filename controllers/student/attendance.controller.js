export const loadAttendance = (req, res) => {
   //Dummy data
    const student = {
        tokenId: "1024",
        name: "Rahul",
        rollNo: "2026CS101",
        rebate: 24.50,
        balance: 120.00,
        attendancePercentage: 88
    };

    res.render("student/attendance/attendance", { student });

};