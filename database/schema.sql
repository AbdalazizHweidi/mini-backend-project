CREATE TABLE guests ( 
guest_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
full_name TEXT NOT NULL, 
email TEXT, 
phone TEXT NOT NULL, 
nationality TEXT, 
passport_number TEXT UNIQUE); 

CREATE TABLE room_types ( 
room_type_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
capacity INTEGER NOT NULL CHECK (capacity > 0), 
type_name TEXT NOT NULL UNIQUE, 
description TEXT, 
base_price NUMERIC (10,2) NOT NULL CHECK (base_price >= 0) );

CREATE TABLE rooms ( 
room_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
floor INTEGER NOT NULL, 
room_type_id INTEGER NOT NULL 
REFERENCES room_types(room_type_id) 
ON DELETE RESTRICT, 
room_number TEXT NOT NULL UNIQUE 
);

CREATE TABLE employees ( 
employee_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
full_name TEXT NOT NULL, 
phone TEXT, 
email TEXT NOT NULL UNIQUE, 
job_position TEXT NOT NULL 
);

CREATE TABLE reservations ( 
reservation_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
guest_id INTEGER NOT NULL 
        REFERENCES guests(guest_id) 
        ON DELETE RESTRICT, 
 
room_id INTEGER NOT NULL 
        REFERENCES rooms(room_id) 
        ON DELETE RESTRICT, 
 
employee_id INTEGER NOT NULL 
        REFERENCES employees(employee_id) 
        ON DELETE RESTRICT, 

reservation_date DATE NOT NULL DEFAULT CURRENT_DATE, 
check_in_date DATE NOT NULL, 
check_out_date DATE NOT NULL, 
status TEXT NOT NULL DEFAULT 'Confirmed', 
CHECK (check_out_date > check_in_date),
CHECK (status IN ('Confirmed', 'Checked In', 'Checked Out', 'Cancelled')),

 number_of_guests INTEGER NOT NULL DEFAULT 1
 CHECK (number_of_guests > 0),

total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0)

);

CREATE TABLE payments ( 
payment_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
reservation_id INTEGER NOT NULL 
REFERENCES reservations(reservation_id) 
ON DELETE RESTRICT, 
amount NUMERIC(10,2) NOT NULL CHECK (amount > 0), 
payment_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
payment_method TEXT NOT NULL, 
CHECK (payment_method IN ('Cash', 'Card', 'Bank Transfer', 'Online', 'Other')),
payment_status TEXT NOT NULL 
CHECK (payment_status IN ('Pending', 'Completed', 'Failed', 'Refunded'))
);

CREATE TABLE users (
user_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
employee_id INTEGER NOT NULL UNIQUE
    REFERENCES employees(employee_id)
    ON DELETE RESTRICT,
password_hash TEXT NOT NULL,
role TEXT NOT NULL
  CHECK (role IN ('Admin', 'Manager', 'Receptionist')),
is_active BOOLEAN NOT NULL DEFAULT TRUE,
created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP

);