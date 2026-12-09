import { HttpError } from "../../errors/httpError";
import { comparePassword, hashPassword } from "../../utils/password";
import { signToken } from "../../utils/jwt";
import * as employeeRepository from "../employees/employee.repository";
import * as authRepository from "./auth.repository";
import type { LoginInput, RegisterInput } from "./auth.validation";

export async function register(input: RegisterInput) {
  const employee = await employeeRepository.findById(input.employee_id);
  if (!employee) {
    throw new HttpError(404, "Employee not found");
  }

  try {
    const passwordHash = await hashPassword(input.password);
    return await authRepository.create(
      input.employee_id,
      passwordHash,
      input.role,
    );
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      throw new HttpError(409, "This employee already has an account");
    }
    throw err;
  }
}

export async function login(input: LoginInput) {
  const user = await authRepository.findByEmail(input.email);

  const passwordMatches = user
    ? await comparePassword(input.password, user.password_hash)
    : false;

  if (!user || !passwordMatches || !user.is_active) {
    throw new HttpError(401, "Invalid email or password");
  }

  const token = signToken({
    userId: user.user_id,
    employeeId: user.employee_id,
    role: user.role,
  });

  const { password_hash: _passwordHash, ...safeUser } = user;

  return { token, user: safeUser };
}


export async function getMe(userId: number) {
  const user = await authRepository.findById(userId);
  if (!user || !user.is_active) {
    throw new HttpError(401, "Not authenticated");
  }
  return user;
}