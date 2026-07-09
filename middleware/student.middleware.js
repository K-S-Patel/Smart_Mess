export const isStudent = (req, res, next) => {

    // User not logged in
    if (!req.session.user) {

        return res.redirect("/auth/student/login");

    }

    // Logged in but not a student
    if (req.session.user.usertype !== "student") {

        return res.status(403).send("Access Denied");

    }

    next();

};