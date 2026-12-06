import { pool } from "../../config/database";

export interface AuthUser {
  user_id: number;
  employee_id: number;
  role: string;
  is_active: boolean;
  full_name: string;
  email: string;
}

export interface AuthUserWithHash extends AuthUser {
  password_hash: string;
}

export async function findByEmail(
  email: string,
): Promise<AuthUserWithHash | undefined> {
  const result = await pool.query<AuthUserWithHash>(
    `SELECT u.user_id, u.employee_id, u.password_hash, u.role, u.is_active,
            e.full_name, e.email
     FROM users u
     JOIN employees e ON e.employee_id = u.employee_id
     WHERE e.email = $1`,
    [email],
  );
  return result.rows[0];
}

export async function findById(userId: number): Promise<AuthUser | undefined> {
  const result = await pool.query<AuthUser>(
    `SELECT u.user_id, u.employee_id, u.role, u.is_active,
            e.full_name, e.email
     FROM users u
     JOIN employees e ON e.employee_id = u.employee_id
     WHERE u.user_id = $1`,
    [userId],
  );
  return result.rows[0];
}

export async function create(
  employeeId: number,
  passwordHash: string,
  role: string,
): Promise<AuthUser> {
  const inserted = await pool.query<{ user_id: number }>(
    `INSERT INTO users (employee_id, password_hash, role)
     VALUES ($1, $2, $3)
     RETURNING user_id`,
    [employeeId, passwordHash, role],
  );
  const userId = (inserted.rows[0] as { user_id: number }).user_id;
  return (await findById(userId)) as AuthUser;
}