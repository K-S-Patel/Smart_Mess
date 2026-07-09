import express from "express";

import { loadMenu } from "../../controllers/admin/menu.controller.js"

const router = express.Router();

router.get("/", loadMenu);

export default router;