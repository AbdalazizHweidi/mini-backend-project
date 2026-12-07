INSERT INTO room_types (capacity, type_name, description, base_price)
VALUES
    (2, 'Standard', 'Comfortable standard room for up to two guests.', 80.00),
    (2, 'Deluxe', 'Larger room with upgraded amenities.', 120.00),
    (4, 'Family', 'Family room with space for up to four guests.', 180.00),
    (2, 'Suite', 'Spacious suite with separate sitting area.', 250.00)
ON CONFLICT (type_name) DO NOTHING;


INSERT INTO room_types (room_type_id, capacity, type_name, description, base_price)
VALUES
    (1, 2, 'Standard', 'Comfortable standard room for up to two guests.', 80.00),
    (2, 2, 'Deluxe', 'Larger room with upgraded amenities.', 120.00),
    (3, 4, 'Family', 'Family room with space for up to four guests.', 180.00),
    (4, 2, 'Suite', 'Spacious suite with separate sitting area.', 250.00)
ON CONFLICT (room_type_id) DO NOTHING;


