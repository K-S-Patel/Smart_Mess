import express from "express";

const router = express.Router()
import {loadNoticeList, loadCreateNotice, handleCreateNotice} from "../../controllers/admin/notice.controller.js"

router.get("/", loadNoticeList);
router.get('/create', loadCreateNotice);    
router.post('/create', handleCreateNotice);

export default router;