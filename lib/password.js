import crypto from "node:crypto";

const KEYLEN = 64;

/** Hash a password with scrypt. Returns "salt:hash" in hex. */
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(password), salt, KEYLEN).toString("hex");
  return `${salt}:${hash}`;
}

/** Verify a password against a stored "salt:hash" value. */
export function verifyPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  const candidate = crypto.scryptSync(String(password), salt, KEYLEN);
  const expected = Buffer.from(hash, "hex");
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}
