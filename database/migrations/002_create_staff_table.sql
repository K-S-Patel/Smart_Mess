CREATE TABLE IF NOT EXISTS staff (

    staff_id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- 1. Inventory Categories (Grains, Spices, Vegetables, Dairy, Oils, etc.)
CREATE TABLE IF NOT EXISTS inventory_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pre-populate common mess categories
INSERT IGNORE INTO inventory_categories (name) VALUES 
('Grains & Pulses'), ('Spices & Oils'), ('Vegetables & Fruits'), ('Dairy'), ('Gas & Utilities'), ('Cleaning Supplies');

-- 2. Inventory Items
CREATE TABLE IF NOT EXISTS inventory_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    unit ENUM('kg', 'liters', 'grams', 'packets', 'pieces', 'cans', 'boxes') NOT NULL,
    current_stock DECIMAL(10,2) DEFAULT 0.00,
    min_stock_alert DECIMAL(10,2) DEFAULT 10.00, -- Trigger low stock warning
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES inventory_categories(id) ON DELETE CASCADE
);

-- 3. Suppliers / Vendors
CREATE TABLE IF NOT EXISTS suppliers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Purchases (Header record for a batch buying order)
CREATE TABLE IF NOT EXISTS inventory_purchases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    supplier_id INT,
    invoice_no VARCHAR(100),
    purchase_date DATE NOT NULL,
    total_amount DECIMAL(10,2) DEFAULT 0.00,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL
);

-- 5. Stock Movement / Audit Logs (Tracks every IN/OUT event)
CREATE TABLE IF NOT EXISTS stock_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    type ENUM('IN', 'OUT') NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    reason ENUM('PURCHASE', 'DAILY_COOKING', 'WASTAGE', 'ADJUSTMENT', 'EXPIRED') NOT NULL,
    reference_id INT DEFAULT NULL, -- Can store purchase_id if type is PURCHASE
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES inventory_items(id) ON DELETE CASCADE
);