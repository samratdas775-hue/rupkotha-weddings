import Link from "next/link";
import { requireUser } from "@/lib/auth";
import * as db from "@/lib/db";
import { rankMatches } from "@/lib/match";
import { socialState } from "@/lib/social";
import ProfileCard from "@/components/ProfileCard";
import Ornament from "@/components/Ornament";

export const metadata = {
  title: "Your Matches",
  description: "Compatibility-ranked matches based on your partner preferences.",
};

export default async function MatchesPage({ searchParams }) {
  const { profile } = await requireUser();
  const sp = (await searchParams) ?? {};
  const tab = sp.tab === "shortlisted" ? "shortlisted" : "suggested";

  if (!profile) {
    return (
      <div className="container-page py-14">
        <div className="card mx-auto max-w-xl p-9 text-center">
          <span className="text-5xl">✨</span>
          <h1 className="mt-4 font-display text-2xl font-bold">Matches need a profile first</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Create your matrimonial profile and set your partner preferences —
            we&apos;ll rank everyone by compatibility.
          </p>
          <Link href="/wizard?welcome=1" className="btn btn-gold mt-6">
            Create your profile
          </Link>
        </div>
      </div>
    );
  }

  const myId = profile.id;
  const seekingGender =
    profile.seeking || (profile.gender === "female" ? "male" : "female");

  // ── suggested ────────────────────────────────────────────────────────
  const candidates = db.filter(
    "profiles",
    (p) => p.status === "approved" && p.id !== myId && p.gender === seekingGender
  );
  const ranked = profile.partnerPrefs
    ? rankMatches(profile, candidates, profile.partnerPrefs)
    : [];

  // ── shortlisted ──────────────────────────────────────────────────────
  const shortlistedTargets = db
    .filter("shortlists", (s) => s.profileId === myId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .map((s) => db.findById("profiles", s.targetProfileId))
    .filter((p) => p && p.status === "approved");

  const shown = tab === "suggested" ? ranked.map((r) => r.target) : shortlistedTargets;
  const { interests, shortlisted } = socialState(
    myId,
    shown.map((p) => p.id)
  );
  const scoreById = Object.fromEntries(ranked.map((r) => [r.target.id, r]));
  const reasonsById = Object.fromEntries(ranked.map((r) => [r.target.id, r.reasons]));

  const emptyState =
    tab === "suggested" ? (
      <>
        <p className="font-display text-lg font-bold">No strong matches yet</p>
        <p className="mt-1 text-sm text-ink-soft">
          We only show profiles scoring 45%+ against your preferences. Try
          broadening your age range, cities or communities in the wizard.
        </p>
        <Link href="/wizard" className="btn btn-primary mt-5">
          Adjust preferences
        </Link>
      </>
    ) : (
      <>
        <p className="font-display text-lg font-bold">Nothing shortlisted yet</p>
        <p className="mt-1 text-sm text-ink-soft">
          Tap the ♡ on any profile to save it here for later.
        </p>
        <Link href="/browse" className="btn btn-primary mt-5">
          Browse profiles
        </Link>
      </>
    );

  return (
    <div className="container-page py-10">
      <div className="text-center">
        <span className="section-kicker">Compatibility engine</span>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
          Your matches
        </h1>
        <Ornament className="mt-4 justify-center" />
      </div>

      {/* tabs */}
      <div className="mt-8 flex justify-center gap-2">
        <Link
          href="/matches?tab=suggested"
          className={`tab ${tab === "suggested" ? "tab-active" : ""}`}
        >
          ✨ Suggested ({ranked.length})
        </Link>
        <Link
          href="/matches?tab=shortlisted"
          className={`tab ${tab === "shortlisted" ? "tab-active" : ""}`}
        >
          ♡ Shortlisted ({shortlistedTargets.length})
        </Link>
      </div>

      {/* results */}
      {shown.length === 0 ? (
        <div className="card mx-auto mt-8 max-w-lg px-6 py-12 text-center">
          {emptyState}
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => {
            const it = interests[p.id];
            const scored = scoreById[p.id];
            return (
              <ProfileCard
                key={p.id}
                profile={p}
                myProfileId={myId}
                loggedIn
                interestState={it?.status ?? "none"}
                interestSent={it?.sent ?? false}
                shortlisted={!!shortlisted[p.id]}
                score={scored?.score ?? null}
                reasons={reasonsById[p.id] ?? []}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
