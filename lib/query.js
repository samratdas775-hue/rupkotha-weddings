import * as db from "./db";
import { ageFromDob } from "./format";

/**
 * Shared profile query used by /api/profiles and the Browse page.
 * params: plain object (searchParams or URLSearchParams-like).
 */
export function queryProfiles(params = {}) {
  const g = (k) => {
    const v = params[k];
    return v == null || v === "" ? null : String(v);
  };
  const num = (k) => {
    const v = g(k);
    return v != null && !Number.isNaN(Number(v)) ? Number(v) : null;
  };

  let list = db.filter("profiles", (pr) => pr.status === "approved");

  const gender = g("gender");
  if (gender && gender !== "any") list = list.filter((pr) => pr.gender === gender);

  const ageMin = num("ageMin");
  const ageMax = num("ageMax");
  if (ageMin != null || ageMax != null) {
    list = list.filter((pr) => {
      const age = ageFromDob(pr.dob);
      if (age == null) return false;
      if (ageMin != null && age < ageMin) return false;
      if (ageMax != null && age > ageMax) return false;
      return true;
    });
  }

  for (const key of ["city", "community", "religion", "education", "maritalStatus", "diet"]) {
    const v = g(key);
    if (v) list = list.filter((pr) => pr[key] === v);
  }

  const q = (g("q") ?? "").trim().toLowerCase();
  if (q) {
    list = list.filter((pr) =>
      [pr.name, pr.occupation, pr.city, pr.community, pr.educationDetail, pr.about, pr.company]
        .filter(Boolean)
        .some((s) => String(s).toLowerCase().includes(q))
    );
  }

  if (g("premium") === "1") list = list.filter((pr) => pr.premium);

  // newest first, premium slightly boosted
  list = list.sort((a, b) => {
    if (!!b.premium !== !!a.premium) return b.premium ? 1 : -1;
    return (b.createdAt ?? "") < (a.createdAt ?? "") ? -1 : 1;
  });

  const limit = Math.min(num("limit") ?? 12, 60);
  const page = Math.max(1, num("page") ?? 1);
  const total = list.length;

  return {
    items: list.slice((page - 1) * limit, page * limit),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / limit)),
  };
}
