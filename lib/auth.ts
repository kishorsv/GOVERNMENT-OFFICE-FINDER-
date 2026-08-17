import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { createUser, findUserByEmail, findUserById, uid } from "./store";
import type { UserRecord } from "@/data/types";

const SESSION_COOKIE = "civicfind_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const SECRET = process.env.CIVICFIND_SESSION_SECRET || "civicfind-dev-secret-change-in-production";

/** Demo accounts seeded on first access (documented on the login screen). */
export const DEMO_CITIZEN = { email: "citizen@demo.civicfind.in", password: "civicfind123" };
export const DEMO_ADMIN = { email: "admin@civicfind.in", password: "civicfind123" };

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

function sign(payload: string): string {
  return createHmac("sha256", SECRET).update(payload).digest("hex");
}

function makeSessionToken(userId: string): string {
  const payload = `${userId}.${Date.now() + SESSION_TTL_MS}`;
  return `${payload}.${sign(payload)}`;
}

function parseSessionToken(token: string): { userId: string; expires: number } | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [userId, expStr, sig] = parts;
  if (sign(`${userId}.${expStr}`) !== sig) return null;
  const expires = Number(expStr);
  if (!Number.isFinite(expires) || expires < Date.now()) return null;
  return { userId, expires };
}

export async function loginUser(email: string, password: string): Promise<{ ok: boolean; user?: UserRecord; error?: string }> {
  let user = await findUserByEmail(email);
  if (!user) {
    // Seed demo accounts on first login attempt.
    if (email.toLowerCase() === DEMO_CITIZEN.email && password === DEMO_CITIZEN.password) {
      user = await createUser({
        id: uid("usr"),
        name: "Demo Citizen",
        email: DEMO_CITIZEN.email,
        passwordHash: hashPassword(DEMO_CITIZEN.password),
        role: "citizen",
        createdAt: new Date().toISOString(),
        savedOffices: [],
        savedServices: [],
        recentSearches: []
      });
    } else if (email.toLowerCase() === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
      user = await createUser({
        id: uid("usr"),
        name: "Platform Admin",
        email: DEMO_ADMIN.email,
        passwordHash: hashPassword(DEMO_ADMIN.password),
        role: "admin",
        createdAt: new Date().toISOString(),
        savedOffices: [],
        savedServices: [],
        recentSearches: []
      });
    } else {
      return { ok: false, error: "Invalid email or password." };
    }
  }
  if (!verifyPassword(password, user.passwordHash)) {
    return { ok: false, error: "Invalid email or password." };
  }
  return { ok: true, user };
}

export async function setSession(userId: string) {
  const c = await cookies();
  c.set(SESSION_COOKIE, makeSessionToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000
  });
}

export async function clearSession() {
  const c = await cookies();
  c.delete(SESSION_COOKIE);
}

export async function getSessionUser(): Promise<UserRecord | null> {
  const c = await cookies();
  const token = c.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const parsed = parseSessionToken(token);
  if (!parsed) return null;
  return (await findUserById(parsed.userId)) ?? null;
}

export async function requireUser(): Promise<UserRecord | null> {
  return getSessionUser();
}

export async function requireAdmin(): Promise<UserRecord | null> {
  const user = await getSessionUser();
  return user?.role === "admin" ? user : null;
}
