import { cookies } from "next/headers";
import { timingSafeEqual } from "crypto";
import {
  SESSION_COOKIE,
  adminPassword,
  computeSessionToken,
  sessionSecret,
} from "./session-token";

export { SESSION_COOKIE };

export function verifyPassword(password: string): boolean {
  const expected = adminPassword();
  try {
    const a = Buffer.from(password);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export async function sessionToken(): Promise<string> {
  return computeSessionToken(adminPassword(), sessionSecret());
}

export async function isAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const value = jar.get(SESSION_COOKIE)?.value;
  if (!value) return false;
  const expected = await sessionToken();
  try {
    const a = Buffer.from(value);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function cookieOptions(maxAge = 60 * 60 * 24 * 14) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
