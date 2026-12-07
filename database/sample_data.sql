
-- 1. ROOM TYPES

INSERT INTO room_types (capacity, type_name, description, base_price)
VALUES
    (2, 'Standard', 'Comfortable standard room for up to two guests.', 80.00),
    (2, 'Deluxe', 'Larger room with upgraded amenities.', 120.00),
    (4, 'Family', 'Family room with space for up to four guests.', 180.00),
    (2, 'Suite', 'Spacious suite with separate sitting area.', 250.00)
ON CONFLICT (type_name) DO NOTHING;


-- 2. ROOMS

INSERT INTO rooms (room_number, floor, room_type_id)
VALUES
    ('101', 1, (SELECT room_type_id FROM room_types WHERE type_name = 'Standard')),
    ('102', 1, (SELECT room_type_id FROM room_types WHERE type_name = 'Deluxe')),
    ('103', 1, (SELECT room_type_id FROM room_types WHERE type_name = 'Standard')),
    ('201', 2, (SELECT room_type_id FROM room_types WHERE type_name = 'Suite')),
    ('202', 2, (SELECT room_type_id FROM room_types WHERE type_name = 'Family'));



-- 3. GUESTS

INSERT INTO guests (full_name, email, phone, nationality, passport_number)
VALUES
    ('Sarah Ahmad', 'sarah@example.com', '70123456', 'Lebanese', 'P100001'),
    ('John Smith', 'john@example.com', '71123456', 'American', 'P100002'),
    ('Maya Hassan', 'maya@example.com', '76123456', 'Lebanese', 'P100003');


-- 4. EMPLOYEES

INSERT INTO employees (full_name, phone, email, job_position)
VALUES
    ('Ali Hassan', '76111111', 'ali@hotel.com', 'Receptionist'),
    ('Omar Khalil', '71111111', 'omar@hotel.com', 'Manager');


-- 5. RESERVATIONS

INSERT INTO reservations (
    guest_id,
    room_id,
    employee_id,
    check_in_date,
    check_out_date,
    status,
    number_of_guests,
    total_amount
)
VALUES
(
    (SELECT guest_id FROM guests WHERE email = 'sarah@example.com'),
    (SELECT room_id FROM rooms WHERE room_number = '101'),
    (SELECT employee_id FROM employees WHERE email = 'ali@hotel.com'),
    '2026-12-10',
    '2026-12-13',
    'Confirmed',
    1,
    150.00
),
(
    (SELECT guest_id FROM guests WHERE email = 'john@example.com'),
    (SELECT room_id FROM rooms WHERE room_number = '102'),
    (SELECT employee_id FROM employees WHERE email = 'ali@hotel.com'),
    '2026-12-15',
    '2026-12-18',
    'Confirmed',
    2,
    240.00
),
(
    (SELECT guest_id FROM guests WHERE email = 'maya@example.com'),
    (SELECT room_id FROM rooms WHERE room_number = '201'),
    (SELECT employee_id FROM employees WHERE email = 'omar@hotel.com'),
    '2026-12-20',
    '2026-12-23',
    'Confirmed',
    3,
    450.00
);
INSERT INTO guests (full_name, email, phone, nationality, passport_number) VALUES
  ('Sarah Ahmad',    NULL,                '70123456', NULL,       NULL),
  ('Sarah Mohammad', 'sarah@example.com', '70123456', 'Lebanese', '4379539475');

INSERT INTO employees (full_name, phone, email, job_position) VALUES
  ('Ahmad Nasser', '70111222', 'ahmad.nasser@hotel.test', 'Receptionist'),
  ('Sarah Karim',  '71122334', 'sarah.karim@hotel.test',  'Receptionist'),
  ('Omar Haddad',  '76123456', 'omar.haddad@hotel.test',  'Manager');
