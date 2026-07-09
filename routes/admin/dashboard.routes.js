// import express from "express";
// import { isAdmin } from "../../middleware/admin.middleware.js";

// const router = express.Router();

// router.get("/", isAdmin, (req, res) => {

//     res.render("admin/dashboard");

// });

// export default router;

import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.render("admin/dashboard");
});

export default router;