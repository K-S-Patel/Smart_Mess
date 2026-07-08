import express from "express";

import {loadMeal} from "../../controllers/student/meal.controller.js";

const router = express.Router();
 router.get("/", loadMeal);

 export default router;