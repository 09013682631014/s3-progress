import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export type AccountRole = "SUPER_ADMIN" | "ADMIN" | "REGISTERED_USER";
export type Account = { name: string; email: string; role: AccountRole; passwordHash?: string; password?: string };

export const builtinAccounts: Account[] = [
  {
    name: "Super Administrator",
    email: process.env.SUPER_ADMIN_EMAIL || "09013682631014@student.unsri.ac.id",
    role: "SUPER_ADMIN",
    password: process.env.SUPER_ADMIN_PASSWORD || "Super!123456789",
  },
  {
    name: "Administrator",
    email: process.env.ADMIN_EMAIL || "admin@unsri.ac.id",
    role: "ADMIN",
    password: process.env.ADMIN_PASSWORD || "Admin!123456789",
  },
  {
    name: "Registered User",
    email: process.env.USER_EMAIL || "user@unsri.ac.id",
    role: "REGISTERED_USER",
    password: process.env.USER_PASSWORD || "User!123456789",
  },
];

export const registeredAccounts = new Map<string, Account>();
export const captchaChallenges = new Map<string, { answer: number; expiresAt: number }>();
export const registrationAttempts = new Map<string, number[]>();

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string) {
  if (!stored.startsWith("scrypt:")) return false;
  const [, salt, expected] = stored.split(":");
  const actual = scryptSync(password, salt, 64).toString("hex");
  const expectedBuffer = Buffer.from(expected, "hex");
  const actualBuffer = Buffer.from(actual, "hex");
  return expectedBuffer.length === actualBuffer.length && timingSafeEqual(expectedBuffer, actualBuffer);
}
