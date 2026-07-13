import express from "express";

import {loadStudent, loadAddStudent, addStudent, toggleStudentStatus} from "../../controllers/admin/student.controller.js"

const router = express.Router();

router.get("/", loadStudent);
router.get("/addStudent", loadAddStudent);
router.post('/add', addStudent);
router.post('/toggle-status', toggleStudentStatus);

export default router;