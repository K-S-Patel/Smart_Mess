
INSERT INTO students (
    enrollment_no,
    username,
    name,
    email,
    phone,
    course,
    branch,
    year,
    room_no,
    hostel,
    profile_photo,
    password,
    status
)
VALUES
(
    '2026CS101',
    'rahul123',
    'Rahul Sharma',
    'rahul@gmail.com',
    '9876543210',
    'B.Tech',
    'Computer Science',
    2,
    'A-101',
    'Boys Hostel',
    'uploads/rahul.jpg',
    'rahul123',
    'active'
),
(
    '2026CS102',
    'amit456',
    'Amit Verma',
    'amit@gmail.com',
    '9876543211',
    'B.Tech',
    'Computer Science',
    3,
    'B-202',
    'Boys Hostel',
    'uploads/amit.jpg',
    'hashed_password_456',
    'active'
),
(
    '2026EC103',
    'priya789',
    'Priya Singh',
    'priya@gmail.com',
    '9876543212',
    'B.Tech',
    'Electronics',
    1,
    'C-303',
    'Girls Hostel',
    'uploads/priya.jpg',
    'hashed_password_789',
    'active'
);


INSERT INTO notices (title, description, category, publish_date) VALUES
('Mess Timings Changed for Exams', 'In view of the upcoming end-semester examinations, the dinner timings have been extended by 30 minutes. The new timings will be 19:30 to 22:00, effective from tomorrow.', 'Urgent', CURDATE()),

('Special Sunday Menu Update', 'This Sunday dinner will feature a special Pav Bhaji and Pastry counter setup on account of the Hostel Foundation Day. No extra charges will be deducted.', 'Menu', CURDATE()),

('Hostel Cricket Tournament 2026', 'Registration is now open for the Annual Inter-Hostel Cricket Tournament. Interested students can register their teams via the student portal before this weekend.', 'Event', CURDATE());

INSERT INTO complaints (student_id, title, description)
VALUES
(
    7,
    'Poor Food Quality',
    'The quality of food served during dinner has been poor for the last three days. The vegetables were undercooked and the chapatis were hard.'
);

INSERT INTO complaints (student_id, title, description)
VALUES
(
    15,
    'Drinking Water Issue',
    'The water purifier on the second floor is not working properly. Students are facing difficulty getting clean drinking water.'
);