import db from "../../config/db.js";


const InventoryModel = {
  // Get all items with low stock warning calculation
  async getAllItems() {
    const [rows] = await db.query(`
      SELECT i.*, c.name AS category_name,
             (i.current_stock <= i.min_stock_alert) AS is_low_stock
      FROM inventory_items i
      LEFT JOIN inventory_categories c ON i.category_id = c.id
      ORDER BY i.name ASC
    `);
    return rows;
  },

  async getCategories() {
    const [rows] = await db.query("SELECT * FROM inventory_categories ORDER BY name ASC");
    return rows;
  },

  async getSuppliers() {
    const [rows] = await db.query("SELECT * FROM suppliers ORDER BY name ASC");
    return rows;
  },

  async createItem(category_id, name, unit, min_stock_alert, initial_stock) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      const [res] = await connection.query(
        "INSERT INTO inventory_items (category_id, name, unit, min_stock_alert, current_stock) VALUES (?, ?, ?, ?, ?)",
        [category_id, name, unit, min_stock_alert, initial_stock || 0]
      );

      if (initial_stock > 0) {
        await connection.query(
          "INSERT INTO stock_logs (item_id, type, quantity, reason, notes) VALUES (?, 'IN', ?, 'ADJUSTMENT', 'Initial opening stock')",
          [res.insertId, initial_stock]
        );
      }

      await connection.commit();
      return res.insertId;
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  },

  // Record a bulk purchase (Stock IN)
  async recordPurchase({ supplier_id, invoice_no, purchase_date, items, total_amount, notes }) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Save purchase entry
      const [purchaseRes] = await connection.query(
        "INSERT INTO inventory_purchases (supplier_id, invoice_no, purchase_date, total_amount, notes) VALUES (?, ?, ?, ?, ?)",
        [supplier_id || null, invoice_no, purchase_date, total_amount, notes]
      );
      const purchaseId = purchaseRes.insertId;

      // 2. Loop through purchased items -> Update stock & insert log
      for (const item of items) {
        // Increment stock
        await connection.query(
          "UPDATE inventory_items SET current_stock = current_stock + ? WHERE id = ?",
          [item.quantity, item.item_id]
        );

        // Add log entry
        await connection.query(
          "INSERT INTO stock_logs (item_id, type, quantity, reason, reference_id, notes) VALUES (?, 'IN', ?, 'PURCHASE', ?, ?)",
          [item.item_id, item.quantity, purchaseId, `Purchase Price: ₹${item.unit_price}`]
        );
      }

      await connection.commit();
      return purchaseId;
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  },

  // Record Daily Usage or Wastage (Stock OUT)
  async recordStockOut(item_id, quantity, reason, notes) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      // Check available stock
      const [[item]] = await connection.query("SELECT current_stock FROM inventory_items WHERE id = ?", [item_id]);
      if (!item || item.current_stock < quantity) {
        throw new Error("Insufficient stock available.");
      }

      // Deduct stock
      await connection.query(
        "UPDATE inventory_items SET current_stock = current_stock - ? WHERE id = ?",
        [quantity, item_id]
      );

      // Log transaction
      await connection.query(
        "INSERT INTO stock_logs (item_id, type, quantity, reason, notes) VALUES (?, 'OUT', ?, ?, ?)",
        [item_id, quantity, reason, notes]
      );

      await connection.commit();
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  },

  // Get audit log history
  async getStockLogs() {
    const [rows] = await db.query(`
      SELECT l.*, i.name AS item_name, i.unit
      FROM stock_logs l
      JOIN inventory_items i ON l.item_id = i.id
      ORDER BY l.created_at DESC
      LIMIT 200
    `);
    return rows;
  }
};

export default InventoryModel;