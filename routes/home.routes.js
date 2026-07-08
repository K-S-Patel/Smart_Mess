import express from "express";

import {
    loadHome,
    loadStudentLogin,
    loadStaffLogin
} from "../controllers/home/home.controller.js";

const router = express.Router();

router.get("/", loadHome);

router.get("/student/login", loadStudentLogin);

router.get("/staff/login", loadStaffLogin);

export default router;