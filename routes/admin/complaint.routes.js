import express from "express";

import { loadComplaint } from "../../controllers/admin/complaint.controller.js";

const router = express.Router();

router.get("/", loadComplaint);

export default router;