import { cookies } from "next/headers";

export const VIEWER_COOKIE = "rupkotha_viewer";

/** The gender of the person browsing ("female" = bride, "male" = groom). */
export async function getViewerGender() {
  const jar = await cookies();
  const value = jar.get(VIEWER_COOKIE)?.value;
  return value === "female" || value === "male" ? value : null;
}

export function oppositeGender(gender) {
  return gender === "female" ? "male" : gender === "male" ? "female" : null;
}
