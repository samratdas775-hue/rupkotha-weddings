import { ageFromDob } from "./format";

/**
 * Compatibility scoring between a viewer and a target profile,
 * using the viewer's saved partner preferences when available.
 *
 * Returns { score (0-100), reasons: string[] }
 */

function defaultPrefs() {
  return {
    ageMin: 21,
    ageMax: 40,
    heightMin: 150,
    heightMax: 185,
    religions: [],
    communities: [],
    cities: [],
    educationLevels: [],
    diets: [],
    maritalStatuses: ["Never married"],
    seeking: null, // gender the viewer is looking for
  };
}

/** Merge stored prefs (from profile.partnerPrefs) with defaults. */
export function normalizePrefs(stored) {
  return { ...defaultPrefs(), ...(stored ?? {}) };
}

export function scoreMatch(viewer, target, prefs) {
  const p = normalizePrefs(prefs);
  const reasons = [];
  let score = 0;

  if (!viewer || !target) return { score: 0, reasons: [] };
  if (viewer.id === target.id) return { score: 0, reasons: ["This is your own profile"] };

  const tAge = ageFromDob(target.dob) ?? 30;

  // Gender / seeking (hard requirement, but still counted)
  const genderOk = !p.seeking || p.seeking === "both" || target.gender === p.seeking;
  if (genderOk) {
    score += 20;
    reasons.push(target.gender === "female" ? "Matches your search for a bride" : "Matches your search for a groom");
  }

  // Age window — full 25 points
  if (tAge >= p.ageMin && tAge <= p.ageMax) {
    score += 25;
    const mid = (p.ageMin + p.ageMax) / 2;
    const dist = Math.abs(tAge - mid);
    if (dist <= 2) reasons.push("Age is right in your preferred range");
    else reasons.push(`Age ${tAge} fits your range`);
  } else if (tAge >= p.ageMin - 2 && tAge <= p.ageMax + 2) {
    score += 12;
    reasons.push(`Age ${tAge} is slightly outside your range`);
  }

  // Height window — 15 points
  const h = target.height ?? 170;
  if (h >= p.heightMin && h <= p.heightMax) {
    score += 15;
    reasons.push("Height matches your preference");
  } else if (h >= p.heightMin - 5 && h <= p.heightMax + 5) {
    score += 8;
  }

  // Religion — 15 points
  if (!p.religions?.length || p.religions.includes(target.religion)) {
    score += 15;
    if (p.religions?.length) reasons.push(`Same faith: ${target.religion}`);
    else reasons.push(`${target.religion} background`);
  }

  // Community — 10 points
  if (!p.communities?.length || p.communities.includes(target.community)) {
    score += 10;
    if (p.communities?.length) reasons.push(`Community matches (${target.community})`);
  }

  // Marital status — 5 points
  if (!p.maritalStatuses?.length || p.maritalStatuses.includes(target.maritalStatus)) {
    score += 5;
    if (target.maritalStatus !== "Never married") reasons.push(`Open to ${target.maritalStatus.toLowerCase()} matches`);
  }

  // Location — 5 points
  if (!p.cities?.length || p.cities.includes(target.city)) {
    score += 5;
    if (p.cities?.length) reasons.push(`Lives in ${target.city}, your preferred city`);
  }

  // Education — 5 points
  if (!p.educationLevels?.length || p.educationLevels.includes(target.education)) {
    score += 5;
  }

  // Diet — 5 points
  if (!p.diets?.length || p.diets.includes(target.diet)) {
    score += 5;
    if (p.diets?.length) reasons.push(`Diet preference matches (${target.diet})`);
  }

  return { score: Math.min(100, score), reasons: reasons.slice(0, 4) };
}

/**
 * Rank candidate profiles for a viewer.
 * candidates: already gender/age-filtered list of approved profiles.
 */
export function rankMatches(viewer, candidates, prefs) {
  return candidates
    .map((target) => ({ target, ...scoreMatch(viewer, target, prefs) }))
    .filter((m) => m.score >= 45)
    .sort((a, b) => b.score - a.score);
}
