export const loadHome = (req, res) => {
    res.render("home/index");
};

export const loadStudentLogin = (req, res) => {
    res.render("auth/student-login");
};

export const loadStaffLogin = (req, res) => {
    res.render("auth/staff-login");
};