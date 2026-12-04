import { ageFromDob } from "./format";

/**
 * Public-safe projection of a profile (no contact details).
 */
export function sanitizeProfile(p) {
  if (!p) return null;
  const { phone, email, userId, partnerPrefs, ...rest } = p;
  return { ...rest, age: ageFromDob(p.dob) };
}

/** Full projection for the owner / admin. */
export function fullProfile(p) {
  if (!p) return null;
  const { userId, ...rest } = p;
  return { ...rest, age: ageFromDob(p.dob) };
}
