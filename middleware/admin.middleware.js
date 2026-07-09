export const isAdmin = (req, res, next) => {

    // User not logged in
    if (!req.session.user) {

        return res.redirect("/auth/staff/login");

    }

    // Logged in but not an admin
    if (req.session.user.usertype !== "admin") {

        return res.status(403).send("Access Denied");

    }

    next();

};