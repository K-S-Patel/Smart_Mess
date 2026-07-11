import express from "express";





import {loadDashboard} from "../../controllers/student/dashboard.controller.js";
const router = express.Router();


 router.get("/", loadDashboard);

 export default router;