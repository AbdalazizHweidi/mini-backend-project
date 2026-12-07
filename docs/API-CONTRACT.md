# API Contract

Base URL: `http://localhost:3000/api`

All errors return `{ "message": "..." }`.
Authentication uses an httpOnly cookie named `token`, set by login.

## Auth

### POST /auth/login

Body: `{ "email": "string", "password": "string" }`

| Status | Meaning                                                                                               |
| ------ | ----------------------------------------------------------------------------------------------------- |
| 200    | `{ "user": { user_id, employee_id, role, is_active, full_name, email } }` and sets the `token` cookie |
| 400    | Invalid body                                                                                          |
| 401    | Invalid email or password                                                                             |

### POST /auth/logout

No body.

| Status | Meaning        |
| ------ | -------------- |
| 204    | Cookie cleared |

### GET /auth/me

Requires login.

| Status | Meaning                                                       |
| ------ | ------------------------------------------------------------- |
| 200    | `{ user_id, employee_id, role, is_active, full_name, email }` |
| 401    | Not authenticated                                             |

### POST /auth/register

Requires role: Admin.
Body: `{ "employee_id": number, "password": "string (min 8)", "role": "Admin | Manager | Receptionist" }`

| Status | Meaning                                 |
| ------ | --------------------------------------- |
| 201    | The new user (same shape as `/auth/me`) |
| 400    | Invalid body                            |
| 401    | Not authenticated                       |
| 403    | Not an Admin                            |
| 404    | Employee not found                      |
| 409    | This employee already has an account    |

## Guests

All guest endpoints require login (401 if not authenticated).

Guest object: `{ guest_id, full_name, email, phone, nationality, passport_number }`

### GET /guests

| Status | Meaning         |
| ------ | --------------- |
| 200    | Array of guests |

### GET /guests/:id

| Status | Meaning          |
| ------ | ---------------- |
| 200    | One guest        |
| 400    | Invalid guest id |
| 404    | Guest not found  |

### POST /guests

Body: `{ "full_name": "string", "phone": "string", "email"?: "string", "nationality"?: "string", "passport_number"?: "string" }`
`full_name` and `phone` are required.

| Status | Meaning                                          |
| ------ | ------------------------------------------------ |
| 201    | The new guest                                    |
| 400    | Invalid body                                     |
| 409    | A guest with this passport number already exists |

### PATCH /guests/:id

Body: any of the POST fields.

| Status | Meaning                                          |
| ------ | ------------------------------------------------ |
| 200    | The updated guest                                |
| 400    | Invalid id or body                               |
| 404    | Guest not found                                  |
| 409    | A guest with this passport number already exists |

### DELETE /guests/:id

Requires role: Admin or Manager.

| Status | Meaning                                    |
| ------ | ------------------------------------------ |
| 204    | Deleted                                    |
| 400    | Invalid id                                 |
| 403    | Not allowed for this role                  |
| 404    | Guest not found                            |
| 409    | Cannot delete a guest who has reservations |

## Employees

All employee endpoints require login (401 if not authenticated).

Employee object: `{ employee_id, full_name, phone, email, job_position }`

### GET /employees

Requires role: Admin or Manager.

| Status | Meaning                   |
| ------ | ------------------------- |
| 200    | Array of employees        |
| 403    | Not allowed for this role |

### GET /employees/:id

Requires role: Admin or Manager.

| Status | Meaning                   |
| ------ | ------------------------- |
| 200    | One employee              |
| 400    | Invalid employee id       |
| 403    | Not allowed for this role |
| 404    | Employee not found        |

### POST /employees

Requires role: Admin.
Body: `{ "full_name": "string", "email": "string", "job_position": "string", "phone"?: "string" }`

| Status | Meaning                                    |
| ------ | ------------------------------------------ |
| 201    | The new employee                           |
| 400    | Invalid body                               |
| 403    | Not an Admin                               |
| 409    | An employee with this email already exists |

### PATCH /employees/:id

Requires role: Admin.
Body: any of the POST fields.

| Status | Meaning                                    |
| ------ | ------------------------------------------ |
| 200    | The updated employee                       |
| 400    | Invalid id or body                         |
| 403    | Not an Admin                               |
| 404    | Employee not found                         |
| 409    | An employee with this email already exists |

### DELETE /employees/:id

Requires role: Admin.

| Status | Meaning                                                          |
| ------ | ---------------------------------------------------------------- |
| 204    | Deleted                                                          |
| 400    | Invalid id                                                       |
| 403    | Not an Admin                                                     |
| 404    | Employee not found                                               |
| 409    | Cannot delete an employee who has reservations or a user account |
