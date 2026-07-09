import express from "express";

const router = express.Router()
import {loadNotice} from "../../controllers/admin/notice.controller.js"

router.get("/", loadNotice);

export default router;