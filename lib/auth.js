import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hashPassword, verifyPassword } from "./password";
import * as db from "./db";

export const SESSION_COOKIE = "rupkotha_session";
const SESSION_DAYS = 30;

export { hashPassword, verifyPassword };

export async function createSession(userId) {
  const token = cryptoRandomToken();
  const expiresAt = Date.now() + SESSION_DAYS * 86400000;
  db.insert(
    "sessions",
    { token, userId, createdAt: new Date().toISOString(), expiresAt },
    "sess"
  );
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return token;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    db.remove("sessions", (s) => s.token === token);
  }
  jar.delete(SESSION_COOKIE);
}

function cryptoRandomToken() {
  // 32-byte hex token, unique per session
  const bytes = new Uint8Array(32);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Resolve the current request's user (or null). Checks expiry. */
export async function getCurrentUser() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = db.findOne("sessions", (s) => s.token === token);
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    db.remove("sessions", (s) => s.token === token);
    return null;
  }
  const user = db.findById("users", session.userId);
  if (!user || user.active === false) return null;
  return user;
}

/** Current user + their profile (if any). */
export async function getCurrentContext() {
  const user = await getCurrentUser();
  if (!user) return { user: null, profile: null, isAdmin: false };
  const profile = user.profileId ? db.findById("profiles", user.profileId) : null;
  return { user, profile, isAdmin: user.role === "admin" };
}

/** Server-component guard: redirect visitors to /login. */
export async function requireUser() {
  const ctx = await getCurrentContext();
  if (!ctx.user) redirect("/login");
  return ctx;
}

/** Server-component guard: redirect non-admins to /dashboard. */
export async function requireAdmin() {
  const ctx = await getCurrentContext();
  if (!ctx.user) redirect("/login");
  if (!ctx.isAdmin) redirect("/dashboard");
  return ctx;
}

/** Route-handler guard: returns { user } or an error object. */
export async function requireUserApi() {
  const ctx = await getCurrentContext();
  if (!ctx.user) return { error: "Not signed in", status: 401 };
  return ctx;
}

export async function requireAdminApi() {
  const ctx = await getCurrentContext();
  if (!ctx.user) return { error: "Not signed in", status: 401 };
  if (!ctx.isAdmin) return { error: "Admins only", status: 403 };
  return ctx;
}
