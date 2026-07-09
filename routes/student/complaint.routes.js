import express from "express";

import {loadComplaint} from "../../controllers/student/complaint.controller.js";

const router = express.Router();

router.get("/", loadComplaint);

export default router;