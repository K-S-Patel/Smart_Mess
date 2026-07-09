export const isAuthenticated = (req, res, next) => {

    // Check if user session exists
    if (!req.session.user) {

        return res.redirect("/");

    }

    // User is logged in
    next();

};