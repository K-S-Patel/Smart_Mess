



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