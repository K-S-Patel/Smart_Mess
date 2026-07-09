import express from "express";
import {loadAttendance} from "../../controllers/admin/attendance.controller.js"

const router = express.Router();

router.get("/", loadAttendance);

export default router;