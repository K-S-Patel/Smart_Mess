import express from "express";

import { loadMenu, updateMenuDetails } from "../../controllers/admin/menu.controller.js"

const router = express.Router();

router.get("/", loadMenu);
router.post('/update', updateMenuDetails);

export default router;