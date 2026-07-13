CREATE TABLE IF NOT EXISTS staff (

    staff_id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


CREATE TABLE IF NOT EXISTS inventory (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(100) NOT NULL,
    category ENUM('Grains', 'Vegetables', 'Fruits', 'Dairy', 'Spices', 'Oil', 'Beverages', 'Cleaning', 'Others') DEFAULT 'Others',
    quantity DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    unit ENUM('kg', 'g', 'litre', 'ml', 'packet', 'piece', 'dozen') NOT NULL,
    minimum_quantity DECIMAL(10,2) DEFAULT 0.00,
    -- Automatically flags TRUE (1) if quantity drops below minimum_quantity
    is_low_stock TINYINT(1) GENERATED ALWAYS AS (quantity <= minimum_quantity) STORED,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS inventory_transactions (
    transaction_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    transaction_type ENUM('Stock_In', 'Stock_Out') NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    reason VARCHAR(255), -- e.g., "Daily Lunch Preparation", "Monthly Restock", "Spoiled/Wasted"
    performed_by INT, -- Optional: links to staff_id if you want to track who did it
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES inventory(item_id) ON DELETE CASCADE,
    FOREIGN KEY (performed_by) REFERENCES staff(staff_id) ON DELETE SET NULL
);