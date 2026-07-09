import express from "express";

import {loadInventory} from "../../controllers/admin/inventory.controller.js"

const router = express.Router();

router.get("/", loadInventory);
export default router;