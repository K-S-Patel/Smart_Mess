import express from "express";
import {
  loadInventory,
  loadAddItem,
  createItem,
  loadPurchase,
  recordPurchase,
  recordStockOut,
  loadStockHistory
} from "../../controllers/admin/inventory.controller.js";

const router = express.Router();

router.get("/", loadInventory);
router.get("/add", loadAddItem);
router.post("/add", createItem);

router.get("/purchase", loadPurchase);
router.post("/purchase", recordPurchase);

router.post("/stock-out", recordStockOut);

router.get("/history", loadStockHistory);

export default router;