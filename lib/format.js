/** Age in completed years from an ISO date string (yyyy-mm-dd). */
export function ageFromDob(dob) {
  if (!dob) return null;
  const d = new Date(dob + "T00:00:00");
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

/** Height in cm -> "5' 6\"" */
export function fmtHeight(cm) {
  if (!cm) return "—";
  const totalIn = Math.round(cm / 2.54);
  const ft = Math.floor(totalIn / 12);
  const inch = totalIn % 12;
  return `${ft}' ${inch}"`;
}

/** Initials for the avatar (supports multi-word Bengali/English names). */
export function initials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Deterministic hue (0-360) derived from a string, for stable avatar colors. */
export function hashHue(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h % 360;
}

/** Format a money/INR-ish label safely. */
export function formatIncome(v) {
  if (!v) return "Not disclosed";
  return v;
}

/** ISO timestamp a few days ago. */
export function daysAgo(n) {
  return new Date(Date.now() - n * 86400000).toISOString();
}

/** "2026-03-12" style date for display. */
export function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
