import session from "express-session";

const sessionMiddleware = session({

    secret: process.env.SESSION_SECRET || "smart_mess_secret_key",

    resave: false,

    saveUninitialized: false,

    cookie: {

        maxAge: 1000 * 60 * 60, // 1 hour

        httpOnly: true,

        secure: false

    }

});

export default sessionMiddleware;