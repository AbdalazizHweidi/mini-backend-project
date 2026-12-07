import { pool } from "../config/database";
import { hashPassword } from "../utils/password";

async function main() {
  const [email, password] = process.argv.slice(2);

  if (!email || !password) {
    throw new Error(
      "Usage: npx tsx src/scripts/createAdmin.ts <employee-email> <password>",
    );
  }
  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters");
  }

  const employee = await pool.query<{ employee_id: number }>(
    "SELECT employee_id FROM employees WHERE email = $1",
    [email],
  );
  const row = employee.rows[0];
  if (!row) {
    throw new Error("No employee found with this email");
  }

  const passwordHash = await hashPassword(password);

  try {
    await pool.query(
      `INSERT INTO users (employee_id, password_hash, role)
       VALUES ($1, $2, 'Admin')`,
      [row.employee_id, passwordHash],
    );
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      throw new Error("This employee already has an account");
    }
    throw err;
  }

  console.log(`Admin account created for ${email}`);
}

main()
  .catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exitCode = 1;
  })
  .finally(() => pool.end());