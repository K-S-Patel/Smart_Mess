import express from "express";

import {
    studentLogin,
    staffLogin
} from "../controllers/auth/auth.controller.js";

const router = express.Router();

// Show Login Pages
router.get("/student/login", (req, res) => {
    res.render("auth/student-login");
});

router.get("/staff/login", (req, res) => {
    res.render("auth/staff-login");
});

// Handle Login Forms
router.post("/student/login", studentLogin);
router.post("/staff/login", staffLogin);

export default router;