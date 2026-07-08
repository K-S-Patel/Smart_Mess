CREATE TABLE IF NOT EXISTS students (

    student_id INT AUTO_INCREMENT PRIMARY KEY,

    enrollment_no VARCHAR(30) UNIQUE NOT NULL,

    username VARCHAR(50) UNIQUE NOT NULL,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100),

    password VARCHAR(255) NOT NULL,

    status ENUM('active','inactive') DEFAULT 'active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);