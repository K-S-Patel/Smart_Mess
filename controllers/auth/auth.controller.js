import {
    findStudentByUsername,
    findStaffByEmail
} from "../../models/auth/auth.model.js";


// Student Login
export const studentLogin = async (req, res) => {

    try {

        const { username, password } = req.body;

        const student = await findStudentByUsername(username);

        if (!student) {
            return res.send("Student not found");
        }

        if (student.password !== password) {
            return res.send("Invalid Password");
        }

        // Create Session
        req.session.user = {
        id: student.student_id,
        username: student.username,
        usertype: "student"
        };
        //console.log(req.session)

        return res.redirect("/student/dashboard");

    } catch (err) {

        console.error(err);
        return res.status(500).send("Internal Server Error");

    }

};


// Staff Login
export const staffLogin = async (req, res) => {

    try {

        const { email, password } = req.body;

        const staff = await findStaffByEmail(email);

        if (!staff) {
            return res.send("Staff not found");
        }

        if (staff.password !== password) {
            return res.send("Invalid Password");
        }

        req.session.user = {
        id: staff.staff_id,
        email: staff.email,
        usertype: "admin"
        };
        //console.log(req.session);
        return res.redirect("/admin/dashboard");

    } catch (err) {

        console.error(err);
        return res.status(500).send("Internal Server Error");

    }

};