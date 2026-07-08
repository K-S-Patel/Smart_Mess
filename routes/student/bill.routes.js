import express from "express";

import {loadBill} from "../../controllers/student/bill.controller.js";

const router = express.Router();
 router.get("/", loadBill);

 export default router;