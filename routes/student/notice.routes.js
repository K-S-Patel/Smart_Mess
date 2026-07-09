import express from "express";

import {loadNotice} from "../../controllers/student/notice.controller.js";

const router = express.Router();

router.get("/", loadNotice);

export default router;