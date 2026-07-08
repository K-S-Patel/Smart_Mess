export const studentLogin = (req, res) => {

    const { username, password } = req.body;

    // Temporary login
    if (username === "student" && password === "1234") {
        return res.redirect("/student/dashboard");
    }

    res.send("Invalid Student Credentials");

};


export const staffLogin = (req, res) => {

    const { email, password } = req.body;

    // Temporary login
    if (email === "admin@gmail.com" && password === "1234") {
        return res.redirect("/admin/dashboard");
    }

    res.send("Invalid Staff Credentials");

};