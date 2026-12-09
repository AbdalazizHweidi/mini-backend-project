import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

export interface TokenPayload {
  userId: number;
  employeeId: number;
  role: string;
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, env.jwtSecret, {
  expiresIn: env.jwtExpiresIn as NonNullable<SignOptions["expiresIn"]>,
  });
}

export function verifyToken(token: string): TokenPayload {
  const decoded = jwt.verify(token, env.jwtSecret);
  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }
  return { userId: decoded.userId, employeeId: decoded.employeeId,
 role: decoded.role };
}