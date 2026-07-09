import express from "express";

import {loadStudent, loadAddStudent} from "../../controllers/admin/student.controller.js"

const router = express.Router();

router.get("/", loadStudent);
router.get("/addStudent", loadAddStudent);

export default router;