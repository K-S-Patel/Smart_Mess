
DELETE FROM students;
INSERT IGNORE INTO students
(enrollment_no,username,name,email,password)

VALUES
(
'2023CSE001',
'shikhar',
'Shikhar',
'rahul@gmail.com',
'1234'
);

INSERT INTO students (enrollment_no, username, name, email, phone, course, branch, year, room_no, hostel, password, status) VALUES
('EN20260021', 'aarav.kumar', 'Aarav Kumar', 'aarav.kumar@example.com', '9876543230', 'B.Tech', 'Computer Science', 1, 'A-102', 'Ramanujan Hostel', 'aarav', 'active'),
('EN20260001', 'aarav.sharma', 'Aarav Sharma', 'aarav.sharma@example.com', '9876543210', 'B.Tech', 'Computer Science', 3, 'A-101', 'Ramanujan Hostel', 'aarav', 'active'),
('EN20260002', 'diya.patel', 'Diya Patel', 'diya.patel@example.com', '9876543211', 'B.Tech', 'Information Technology', 2, 'B-204', 'Kalpana Chawla Hostel', 'diya', 'active'),
('EN20260003', 'vihaan.verma', 'Vihaan Verma', 'vihaan.verma@example.com', '9876543212', 'B.Tech', 'Mechanical Engineering', 4, 'A-302', 'Ramanujan Hostel', 'vihaan', 'active'),
('EN20260004', 'ananya.iyer', 'Ananya Iyer', 'ananya.iyer@example.com', '9876543213', 'B.Sc', 'Mathematics', 1, 'C-105', 'Gargi Hostel', 'ananya', 'active'),
('EN20260005', 'kabir.singh', 'Kabir Singh', 'kabir.singh@example.com', '9876543214', 'B.Tech', 'Civil Engineering', 3, 'B-112', 'Aryabhata Hostel', 'kabir', 'active'),
('EN20260006', 'isha.gupta', 'Isha Gupta', 'isha.gupta@example.com', '9876543215', 'M.Tech', 'Data Science', 1, 'G-201', 'Kalpana Chawla Hostel', 'isha', 'active'),
('EN20260007', 'arjun.nair', 'Arjun Nair', 'arjun.nair@example.com', '9876543216', 'B.Tech', 'Electrical Engineering', 2, 'A-405', 'Ramanujan Hostel', 'arjun', 'active'),
('EN20260008', 'meera.joshi', 'Meera Joshi', 'meera.joshi@example.com', '9876543217', 'B.Com', 'Honours', 2, 'C-210', 'Gargi Hostel', 'meera', 'active'),
('EN20260009', 'sai.reddy', 'Sai Reddy', 'sai.reddy@example.com', '9876543218', 'B.Tech', 'Electronics', 3, 'B-315', 'Aryabhata Hostel', 'sai', 'active'),
('EN20260010', 'rhea.sen', 'Rhea Sen', 'rhea.sen@example.com', '9876543219', 'BA', 'English', 3, 'G-104', 'Kalpana Chawla Hostel', 'rhea', 'active'),
('EN20260011', 'rohan.das', 'Rohan Das', 'rohan.das@example.com', '9876543220', 'B.Tech', 'Computer Science', 1, 'A-108', 'Ramanujan Hostel', 'rohan', 'active'),
('EN20260012', 'avani.mishra', 'Avani Mishra', 'avani.mishra@example.com', '9876543221', 'B.Sc', 'Physics', 2, 'C-302', 'Gargi Hostel', 'avani', 'active'),
('EN20260013', 'aditya.rao', 'Aditya Rao', 'aditya.rao@example.com', '9876543222', 'MCA', 'Computer Applications', 2, 'B-402', 'Aryabhata Hostel', 'aditya', 'active'),
('EN20260014', 'myra.kapoor', 'Myra Kapoor', 'myra.kapoor@example.com', '9876543223', 'B.Tech', 'Biotechnology', 4, 'G-305', 'Kalpana Chawla Hostel', 'myra', 'active'),
('EN20260015', 'dev.choudhury', 'Dev Choudhury', 'dev.choudhury@example.com', '9876543224', 'B.Tech', 'Chemical Engineering', 3, 'A-215', 'Ramanujan Hostel', 'dev', 'active'),
('EN20260016', 'kritika.chawla', 'Kritika Chawla', 'kritika.chawla@example.com', '9876543225', 'MBA', 'Marketing', 1, 'C-111', 'Gargi Hostel', 'kritika', 'active'),
('EN20260017', 'vivek.kumar', 'Vivek Kumar', 'vivek.kumar@example.com', '9876543226', 'B.Tech', 'Information Technology', 4, 'B-220', 'Aryabhata Hostel', 'vivek', 'active'),
('EN20260018', 'tanya.sharma', 'Tanya Sharma', 'tanya.sharma@example.com', '9876543227', 'B.Arch', 'Architecture', 3, 'G-222', 'Kalpana Chawla Hostel', 'tanya', 'active'),
('EN20260019', 'rahul.mehta', 'Rahul Mehta', 'rahul.mehta@example.com', '9876543228', 'B.Tech', 'Computer Science', 2, 'A-310', 'Ramanujan Hostel', 'rahul', 'active'),
('EN20260020', 'sneha.patil', 'Sneha Patil', 'sneha.patil@example.com', '9876543229', 'B.Sc', 'Chemistry', 3, 'C-205', 'Gargi Hostel', 'sneha', 'active');

INSERT INTO menus (day, meal, items, meal_amount, start_time, end_time) VALUES
-- Monday
('Monday', 'Breakfast', 'Aloo Paratha, Curd, Pickle, Tea, Milk', 40.00, '07:30:00', '09:30:00'),
('Monday', 'Lunch', 'Dal Tadka, Aloo Gobhi, Rice, Roti, Salad, Butter Milk', 60.00, '12:30:00', '14:30:00'),
('Monday', 'Dinner', 'Mix Veg, Dal Fry, Roti, Rice, Kheer', 65.00, '19:30:00', '21:30:00'),

-- Tuesday
('Tuesday', 'Breakfast', 'Poha, Jalebi, Sprouts, Tea, Coffee', 35.00, '07:30:00', '09:30:00'),
('Tuesday', 'Lunch', 'Rajma, Jeera Rice, Seasonal Veg, Roti, Papad, Curd', 60.00, '12:30:00', '14:30:00'),
('Tuesday', 'Dinner', 'Lauki Kofta, Dal Mong, Roti, Rice, Salad', 55.00, '19:30:00', '21:30:00'),

-- Wednesday
('Wednesday', 'Breakfast', 'Idli, Sambar, Coconut Chutney, Tea, Milk', 40.00, '07:30:00', '09:30:00'),
('Wednesday', 'Lunch', 'Chole, Bhature, Veg Pulao, Boondi Raita, Salad', 65.00, '12:30:00', '14:30:00'),
('Wednesday', 'Dinner', 'Paneer Butter Masala, Dal Makhani, Tandoori Roti, Rice, Gulab Jamun', 80.00, '19:30:00', '21:30:00'),

-- Thursday
('Thursday', 'Breakfast', 'Bread Butter, Jam, Omelette/Boiled Eggs, Sprouts, Tea', 40.00, '07:30:00', '09:30:00'),
('Thursday', 'Lunch', 'Kadhi Pakoda, Khichdi, Aloo Bhujia, Roti, Papad', 55.00, '12:30:00', '14:30:00'),
('Thursday', 'Dinner', 'Matar Paneer, Dal Tadka, Roti, Rice, Ice Cream', 70.00, '19:30:00', '21:30:00'),

-- Friday
('Friday', 'Breakfast', 'Puri Sabji, Halwa, Tea, Milk', 45.00, '07:30:00', '09:30:00'),
('Friday', 'Lunch', 'Black Chana Dal, Bhindi Fry, Rice, Roti, Curd', 60.00, '12:30:00', '14:30:00'),
('Friday', 'Dinner', 'Veg Biryani, Raita, Dal Makhani, Rumali Roti, Sevaiyaan', 75.00, '19:30:00', '21:30:00'),

-- Saturday
('Saturday', 'Breakfast', 'Veg Cutlet, Toast, Green Chutney, Tea, Coffee', 40.00, '07:30:00', '09:30:00'),
('Saturday', 'Lunch', 'Aloo Matar Tariwala, Dal Fry, Rice, Roti, Salad', 55.00, '12:30:00', '14:30:00'),
('Saturday', 'Dinner', 'Chana Masala, Veg Jalfrezi, Roti, Rice, Rasgulla', 65.00, '19:30:00', '21:30:00'),

-- Sunday
('Sunday', 'Breakfast', 'Chole Puri, Pickle, Tea, Milk', 45.00, '07:30:00', '09:30:00'),
('Sunday', 'Lunch', 'Special Veg Pulao, Shahi Paneer, Butter Roti, Fryums, Mix Raita', 75.00, '12:30:00', '14:30:00'),
('Sunday', 'Dinner', 'Pav Bhaji / Pulao, Special Dal, Roti, Rice, Pastry', 80.00, '19:30:00', '21:30:00');



INSERT INTO notices (title, description, category, publish_date) VALUES
('Mess Timings Changed for Exams', 'In view of the upcoming end-semester examinations, the dinner timings have been extended by 30 minutes. The new timings will be 19:30 to 22:00, effective from tomorrow.', 'Urgent', CURDATE()),

('Special Sunday Menu Update', 'This Sunday dinner will feature a special Pav Bhaji and Pastry counter setup on account of the Hostel Foundation Day. No extra charges will be deducted.', 'Menu', CURDATE()),

('Hostel Cricket Tournament 2026', 'Registration is now open for the Annual Inter-Hostel Cricket Tournament. Interested students can register their teams via the student portal before this weekend.', 'Event', CURDATE());