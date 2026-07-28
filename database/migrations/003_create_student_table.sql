CREATE TABLE IF NOT EXISTS students (

    student_id INT AUTO_INCREMENT PRIMARY KEY,

    enrollment_no VARCHAR(30) UNIQUE NOT NULL,

    username VARCHAR(50) UNIQUE NOT NULL,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) UNIQUE NOT null,

    phone VARCHAR(15) UNIQUE NOT NULL,

    course VARCHAR(100),

    branch VARCHAR(100),

    year INT,

    room_no VARCHAR(20),

    hostel VARCHAR(50),

    profile_photo VARCHAR(255),

    password VARCHAR(255) NOT NULL,

    status ENUM('active','inactive') DEFAULT 'active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


CREATE TABLE IF NOT EXISTS attendance (

    attendance_id INT AUTO_INCREMENT PRIMARY KEY,

    student_id INT NOT NULL,

    attendance_date DATE NOT NULL,

    meal ENUM('Breakfast','Lunch','Dinner') NOT NULL,

    status ENUM('Present','Absent') DEFAULT 'Absent',

    -- Meal price at the time attendance was marked
    meal_amount DECIMAL(10,2) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(student_id, attendance_date, meal),

    FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE CASCADE

);



CREATE TABLE IF NOT EXISTS meal_leave (

    leave_id INT AUTO_INCREMENT PRIMARY KEY,

    student_id INT NOT NULL,

    meal_date DATE NOT NULL,

    meal ENUM('Breakfast','Lunch','Dinner') NOT NULL,

    reason VARCHAR(255),

    rebate_amount DECIMAL(10,2) DEFAULT 0,

    status ENUM('Pending','Approved','Rejected') DEFAULT 'Pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, meal_date, meal),

    FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE CASCADE

);

CREATE TABLE IF NOT EXISTS bills (

    bill_id INT AUTO_INCREMENT PRIMARY KEY,

    student_id INT NOT NULL,

    bill_month TINYINT NOT NULL,

    bill_year SMALLINT NOT NULL,

    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,

    rebate DECIMAL(10,2) DEFAULT 0,

    final_amount DECIMAL(10,2) NOT NULL DEFAULT 0,

    due_date DATE,

    payment_status ENUM('Pending','Paid') DEFAULT 'Pending',

    paid_on DATE,

    generated_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(student_id, bill_month, bill_year),

    FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE CASCADE

);
ALTER TABLE bills 
ADD COLUMN fine_amount DECIMAL(10,2) DEFAULT 0 AFTER rebate,
ADD COLUMN payment_mode ENUM('Online', 'Cash') NULL AFTER payment_status,
ADD COLUMN payment_notes VARCHAR(255) NULL AFTER paid_on;



CREATE TABLE complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL, -- Assumes you have a students/users table
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('Pending', 'Under Review', 'Resolved') DEFAULT 'Pending',
    admin_remarks TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS qr_tokens (

    token_id INT AUTO_INCREMENT PRIMARY KEY,

    student_id INT NOT NULL,

    token VARCHAR(100) UNIQUE NOT NULL,

    meal ENUM('Breakfast','Lunch','Dinner') NOT NULL,

    expiry DATETIME NOT NULL,

    status ENUM('Active','Used','Expired')
    DEFAULT 'Active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE CASCADE

);


CREATE TABLE IF NOT EXISTS menus (

    menu_id INT AUTO_INCREMENT PRIMARY KEY,

    day ENUM(
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
    ) NOT NULL,

    meal ENUM(
        'Breakfast',
        'Lunch',
        'Dinner'
    ) NOT NULL,

    items TEXT NOT NULL,

    meal_amount DECIMAL(10,2) NOT NULL,

    start_time TIME NOT NULL,

    end_time TIME NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(day, meal)

);


CREATE TABLE IF NOT EXISTS notices (

    notice_id INT AUTO_INCREMENT PRIMARY KEY,

    title VARCHAR(200) NOT NULL,

    description TEXT NOT NULL,

    category ENUM(
        'Urgent',
        'General',
        'Menu',
        'Holiday',
        'Event'
    ) DEFAULT 'General',

    publish_date DATE NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);