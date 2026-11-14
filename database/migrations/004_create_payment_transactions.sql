CREATE TABLE IF NOT EXISTS payment_transactions (
    transaction_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    bill_id INT NULL,
    order_id VARCHAR(255) NOT NULL,
    payment_id VARCHAR(255) NULL,
    signature VARCHAR(255) NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    status ENUM('created','pending','paid','failed','cancelled','refunded') NOT NULL DEFAULT 'created',
    payment_method VARCHAR(50) NULL,
    receipt VARCHAR(255) NULL,
    razorpay_event VARCHAR(100) NULL,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    processed_at TIMESTAMP NULL,
    UNIQUE KEY uq_order_id (order_id),
    UNIQUE KEY uq_payment_id (payment_id),
    KEY idx_student_bill (student_id, bill_id),
    CONSTRAINT fk_payment_transactions_student
        FOREIGN KEY (student_id) REFERENCES students(student_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_payment_transactions_bill
        FOREIGN KEY (bill_id) REFERENCES bills(bill_id)
        ON DELETE SET NULL
);
