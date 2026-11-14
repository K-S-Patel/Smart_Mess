INSERT IGNORE INTO staff
(name,email,password)

VALUES
(
'Administrator',
'admin@gmail.com',
'1234'
);

INSERT INTO menus (day, meal, items, meal_amount, start_time, end_time) VALUES
-- Monday
('Monday', 'Breakfast', 'Poha, Tea, Boiled Eggs', 40.00, '07:30:00', '09:30:00'),
('Monday', 'Lunch', 'Dal Tadka, Jeera Rice, Roti, Salad', 80.00, '12:30:00', '14:30:00'),
('Monday', 'Dinner', 'Paneer Bhurji, Roti, Rice', 90.00, '19:30:00', '21:30:00'),

-- Tuesday
('Tuesday', 'Breakfast', 'Aloo Paratha, Curd, Tea', 45.00, '07:30:00', '09:30:00'),
('Tuesday', 'Lunch', 'Rajma, Rice, Roti, Pickle', 85.00, '12:30:00', '14:30:00'),
('Tuesday', 'Dinner', 'Mix Veg, Roti, Dal Fry', 80.00, '19:30:00', '21:30:00'),

-- Wednesday
('Wednesday', 'Breakfast', 'Idli Sambar, Chutney, Tea', 50.00, '07:30:00', '09:30:00'),
('Wednesday', 'Lunch', 'Chole, Rice, Roti, Salad', 90.00, '12:30:00', '14:30:00'),
('Wednesday', 'Dinner', 'Soyabean Curry, Rice, Roti', 85.00, '19:30:00', '21:30:00'),

-- Thursday
('Thursday', 'Breakfast', 'Upma, Tea, Banana', 40.00, '07:30:00', '09:30:00'),
('Thursday', 'Lunch', 'Kadhi Pakora, Rice, Roti', 75.00, '12:30:00', '14:30:00'),
('Thursday', 'Dinner', 'Aloo Jeera, Dal, Roti', 75.00, '19:30:00', '21:30:00'),

-- Friday
('Friday', 'Breakfast', 'Bread Butter, Sprouts, Tea', 45.00, '07:30:00', '09:30:00'),
('Friday', 'Lunch', 'Dal Makhani, Jeera Rice, Butter Roti', 95.00, '12:30:00', '14:30:00'),
('Friday', 'Dinner', 'Paneer Butter Masala, Rice, Roti', 110.00, '19:30:00', '21:30:00'),

-- Saturday
('Saturday', 'Breakfast', 'Puri Sabji, Jalebi, Tea', 60.00, '07:30:00', '09:30:00'),
('Saturday', 'Lunch', 'Veg Biryani, Raita, Salad', 90.00, '12:30:00', '14:30:00'),
('Saturday', 'Dinner', 'Khichdi, Kadhi, Papad', 70.00, '19:30:00', '21:30:00'),

-- Sunday
('Sunday', 'Breakfast', 'Masala Dosa, Chutney, Coffee', 60.00, '08:00:00', '10:00:00'),
('Sunday', 'Lunch', 'Special Thali (Pulao, Paneer, Dal, Sweet)', 130.00, '12:30:00', '14:30:00'),
('Sunday', 'Dinner', 'Fried Rice, Manchurian, Soup', 100.00, '19:30:00', '21:30:00');