import InventoryModel from "../../models/admin/inventory.model.js";

export const loadInventory = async (req, res) => {
  try {
    const items = await InventoryModel.getAllItems();
    res.render("admin/inventory/listItem", { items });
  } catch (error) {
    res.status(500).send("Error loading inventory: " + error.message);
  }
};

export const loadAddItem = async (req, res) => {
  try {
    const categories = await InventoryModel.getCategories();
    res.render("admin/inventory/addItem", { categories });
  } catch (error) {
    res.status(500).send("Error loading add item page: " + error.message);
  }
};

export const createItem = async (req, res) => {
  try {
    const { category_id, name, unit, min_stock_alert, initial_stock } = req.body;
    await InventoryModel.createItem(category_id, name, unit, min_stock_alert, initial_stock);
    res.redirect("/admin/inventory");
  } catch (error) {
    res.status(500).send("Error adding item: " + error.message);
  }
};

export const loadPurchase = async (req, res) => {
  try {
    const items = await InventoryModel.getAllItems();
    const suppliers = await InventoryModel.getSuppliers();
    res.render("admin/inventory/purchase", { items, suppliers });
  } catch (error) {
    res.status(500).send("Error loading purchase page: " + error.message);
  }
};

export const recordPurchase = async (req, res) => {
  try {
    const { supplier_id, invoice_no, purchase_date, total_amount, notes, items } = req.body;
    // items should be parsed if passed as a JSON array string from frontend
    const parsedItems = typeof items === "string" ? JSON.parse(items) : items;
    
    await InventoryModel.recordPurchase({
      supplier_id,
      invoice_no,
      purchase_date,
      total_amount,
      notes,
      items: parsedItems
    });

    res.redirect("/admin/inventory");
  } catch (error) {
    res.status(500).send("Error recording purchase: " + error.message);
  }
};

export const recordStockOut = async (req, res) => {
  try {
    const { item_id, quantity, reason, notes } = req.body;
    await InventoryModel.recordStockOut(item_id, quantity, reason, notes);
    res.redirect("/admin/inventory");
  } catch (error) {
    res.status(500).send("Error logging stock out: " + error.message);
  }
};

export const loadStockHistory = async (req, res) => {
  try {
    const logs = await InventoryModel.getStockLogs();
    res.render("admin/inventory/stockHistory", { logs });
  } catch (error) {
    res.status(500).send("Error loading history: " + error.message);
  }
};