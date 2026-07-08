import express from "express";

import {
    studentLogin,
    staffLogin
} from "../controllers/auth/auth.controller.js";

const router = express.Router();

router.post("/student/login", studentLogin);
router.post("/staff/login", staffLogin);

export default router;