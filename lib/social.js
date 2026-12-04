import * as db from "./db";

/**
 * Batch-compute social state (interests + shortlists) between the current
 * viewer and a set of target profile ids — used to render cards in bulk.
 *
 * Returns:
 *   interests:  { [targetId]: { status, sent, id } }
 *   shortlisted:{ [targetId]: true }
 */
export function socialState(myProfileId, targetIds = []) {
  const interests = {};
  const shortlisted = {};
  if (!myProfileId || targetIds.length === 0) return { interests, shortlisted };

  const ids = new Set(targetIds);

  for (const i of db.filter(
    "interests",
    (x) => ids.has(x.toProfileId) || ids.has(x.fromProfileId)
  )) {
    if (i.fromProfileId === myProfileId && ids.has(i.toProfileId)) {
      interests[i.toProfileId] = { status: i.status, sent: true, id: i.id };
    } else if (i.toProfileId === myProfileId && ids.has(i.fromProfileId)) {
      interests[i.fromProfileId] ??= { status: i.status, sent: false, id: i.id };
    }
  }

  for (const s of db.filter(
    "shortlists",
    (x) => x.profileId === myProfileId && ids.has(x.targetProfileId)
  )) {
    shortlisted[s.targetProfileId] = true;
  }

  return { interests, shortlisted };
}

/** Single-profile version (for the profile detail page). */
export function socialStateFor(myProfileId, targetId) {
  const { interests, shortlisted } = socialState(myProfileId, [targetId]);
  return {
    interest: interests[targetId] ?? null,
    shortlisted: !!shortlisted[targetId],
  };
}

/** Contact info is revealed only to an accepted counterparty (or admin/owner). */
export function canSeeContact(viewer, profile) {
  if (!viewer || !profile) return false;
  if (viewer.role === "admin") return true;
  if (viewer.profileId === profile.id) return true;
  const accepted = db.findOne(
    "interests",
    (i) =>
      i.status === "accepted" &&
      ((i.fromProfileId === viewer.profileId && i.toProfileId === profile.id) ||
        (i.fromProfileId === profile.id && i.toProfileId === viewer.profileId))
  );
  return !!accepted;
}
