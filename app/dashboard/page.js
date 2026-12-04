import Link from "next/link";
import { requireUser } from "@/lib/auth";
import * as db from "@/lib/db";
import { rankMatches } from "@/lib/match";
import { ageFromDob, fmtHeight, fmtDate } from "@/lib/format";
import Avatar from "@/components/Avatar";
import PhotoUploader from "@/components/PhotoUploader";
import Ornament from "@/components/Ornament";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage({ searchParams }) {
  const { user, profile } = await requireUser();
  const sp = (await searchParams) ?? {};

  // ── onboarding state ────────────────────────────────────────────────
  if (!profile) {
    return (
      <div className="container-page py-14">
        <div className="card mx-auto max-w-2xl p-9 text-center">
          <span className="text-5xl">🪷</span>
          <h1 className="mt-4 font-display text-3xl font-bold">
            Namaskar, {user.name || user.email.split("@")[0]}!
          </h1>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">
            Your account is ready — now build the profile that will introduce
            you to your matches. It takes about five minutes.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/wizard?welcome=1" className="btn btn-gold btn-lg">
              Create your profile
            </Link>
            <Link href="/browse" className="btn btn-lg btn-outline">
              Browse first
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── stats ───────────────────────────────────────────────────────────
  const myId = profile.id;
  const interests = db.filter(
    "interests",
    (i) => i.fromProfileId === myId || i.toProfileId === myId
  );
  const received = interests.filter((i) => i.toProfileId === myId);
  const sent = interests.filter((i) => i.fromProfileId === myId);
  const accepted = interests.filter((i) => i.status === "accepted");
  const pendingReceived = received.filter((i) => i.status === "pending");
  const shortlistCount = db.filter("shortlists", (s) => s.profileId === myId).length;

  const stats = [
    { label: "Interests received", value: received.length, sub: `${pendingReceived.length} pending`, tone: "maroon" },
    { label: "Interests sent", value: sent.length, sub: `${sent.filter((s) => s.status === "pending").length} awaiting`, tone: "gold" },
    { label: "Accepted", value: accepted.length, sub: "contacts unlocked", tone: "sage" },
    { label: "Shortlisted", value: shortlistCount, sub: "saved profiles", tone: "ink" },
  ];

  // recent interests awaiting response
  const recentPending = pendingReceived
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 3)
    .map((i) => ({ interest: i, from: db.findById("profiles", i.fromProfileId) }))
    .filter((x) => x.from);

  // top matches
  const prefs = profile.partnerPrefs;
  const candidates = db.filter(
    "profiles",
    (p) => p.status === "approved" && p.id !== myId && p.gender === (profile.seeking || (profile.gender === "female" ? "male" : "female"))
  );
  const topMatches = prefs ? rankMatches(profile, candidates, prefs).slice(0, 3) : [];

  // completeness
  const fields = [
    profile.name, profile.dob, profile.height, profile.religion, profile.community,
    profile.city, profile.state, profile.education, profile.occupation,
    profile.about, profile.expectations, profile.phone, profile.rashi,
    profile.partnerPrefs,
  ];
  const completeness = Math.round(
    (fields.filter(Boolean).length / fields.length) * 100
  );

  const age = ageFromDob(profile.dob);

  return (
    <div className="container-page py-10">
      {/* saved banner */}
      {sp.saved === "1" && (
        <div className="mb-6 rounded-xl border border-sage/30 bg-sage-light px-4 py-3 text-sm font-semibold text-sage">
          ✓ Your profile has been saved
          {profile.status === "pending"
            ? " and sent for review. You'll appear in search once approved."
            : "."}
        </div>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-kicker">My Rupkotha</span>
          <h1 className="mt-2 font-display text-3xl font-bold">
            Welcome back{(user.name || profile.name) ? `, ${(user.name || profile.name).split(" ")[0]}` : ""}
          </h1>
        </div>
        <Link href="/wizard" className="btn btn-outline btn-sm">
          Edit profile
        </Link>
      </div>

      {/* status banner */}
      {profile.status === "pending" && (
        <div className="mt-6 rounded-xl border border-gold/50 bg-parchment px-4 py-3 text-sm font-semibold text-ink">
          ⏳ Your profile is under review — usually approved within a few hours.
          Meanwhile you can browse and send interests.
        </div>
      )}
      {profile.status === "rejected" && (
        <div className="mt-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          Your profile needs a revision before it can go live.{" "}
          <Link href="/wizard" className="link-underline">Edit it now</Link>.
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          {/* profile card */}
          <div className="card p-6">
            <div className="flex flex-wrap items-start gap-5">
              <Avatar name={profile.name} hue={profile.avatarHue} photo={profile.photo} size={88} premium={profile.premium} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-2xl font-bold">{profile.name}</h2>
                  <span
                    className={`badge ${
                      profile.status === "approved"
                        ? "badge-verified"
                        : profile.status === "pending"
                          ? "badge-pending"
                          : "badge-rejected"
                    }`}
                  >
                    {profile.status}
                  </span>
                  {profile.verified && <span className="badge badge-verified">✓ Verified</span>}
                </div>
                <p className="mt-1 text-sm text-ink-soft">
                  {age} yrs · {fmtHeight(profile.height)} · {profile.occupation}
                  {profile.company ? ` @ ${profile.company}` : ""} · {profile.city}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {profile.religion} · {profile.community} · {profile.maritalStatus}
                </p>

                {/* completeness */}
                <div className="mt-3 max-w-sm">
                  <div className="flex justify-between text-xs font-semibold text-ink-soft">
                    <span>Profile strength</span>
                    <span className={completeness >= 80 ? "text-sage" : "text-maroon"}>
                      {completeness}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-ink/8">
                    <div
                      className={`h-full rounded-full transition-all ${
                        completeness >= 80 ? "bg-sage" : "bg-maroon"
                      }`}
                      style={{ width: `${completeness}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Link href={`/profile/${profile.id}`} className="btn btn-outline btn-sm">
                  View public profile
                </Link>
                <Link href="/wizard" className="btn btn-primary btn-sm">
                  Edit details
                </Link>
                <PhotoUploader photo={profile.photo} variant="compact" />
              </div>
            </div>
          </div>

          {/* stats */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-4 text-center">
                <p
                  className={`font-display text-3xl font-bold ${
                    s.tone === "maroon"
                      ? "text-maroon"
                      : s.tone === "gold"
                        ? "text-gold"
                        : s.tone === "sage"
                          ? "text-sage"
                          : "text-ink"
                  }`}
                >
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-ink">{s.label}</p>
                <p className="text-[11px] text-ink-soft">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* pending interests */}
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Waiting for your response</h2>
              <Link href="/interests" className="text-sm font-semibold text-maroon hover:underline">
                See all →
              </Link>
            </div>
            <div className="divider-gold mt-3" />
            {recentPending.length === 0 ? (
              <p className="mt-4 text-sm text-ink-soft">
                No pending interests right now — keep your profile fresh and
                browse others while you wait. 🍵
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {recentPending.map(({ interest, from }) => (
                  <li key={interest.id} className="flex items-center gap-3 rounded-xl border border-ink/8 p-3">
                    <Avatar name={from.name} hue={from.avatarHue} size={44} />
                    <div className="min-w-0 flex-1">
                      <Link href={`/profile/${from.id}`} className="font-semibold hover:text-maroon">
                        {from.name}
                      </Link>
                      <p className="truncate text-xs text-ink-soft">
                        {ageFromDob(from.dob)} yrs · {from.city} · sent {fmtDate(interest.createdAt)}
                      </p>
                    </div>
                    <Link href={`/profile/${from.id}`} className="btn btn-primary btn-sm">
                      Respond
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* top matches */}
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Top matches for you</h2>
              <Link href="/matches" className="text-sm font-semibold text-maroon hover:underline">
                All matches →
              </Link>
            </div>
            <div className="divider-gold mt-3" />
            {!prefs ? (
              <div className="mt-4 rounded-xl bg-parchment/60 p-4 text-sm text-ink-soft">
                Add partner preferences in the{" "}
                <Link href="/wizard" className="link-underline font-semibold text-maroon">
                  profile wizard
                </Link>{" "}
                to unlock compatibility scoring.
              </div>
            ) : topMatches.length === 0 ? (
              <p className="mt-4 text-sm text-ink-soft">
                No strong matches yet — try broadening your partner preferences.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {topMatches.map(({ target, score }) => (
                  <li key={target.id} className="flex items-center gap-3 rounded-xl border border-ink/8 p-3">
                    <Avatar name={target.name} hue={target.avatarHue} size={44} premium={target.premium} />
                    <div className="min-w-0 flex-1">
                      <Link href={`/profile/${target.id}`} className="font-semibold hover:text-maroon">
                        {target.name}
                      </Link>
                      <p className="truncate text-xs text-ink-soft">
                        {ageFromDob(target.dob)} yrs · {fmtHeight(target.height)} ·{" "}
                        {target.occupation} · {target.city}
                      </p>
                    </div>
                    <span className="badge badge-maroon">{score}%</span>
                    <Link href={`/profile/${target.id}`} className="btn btn-outline btn-sm">
                      View
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <div className="card p-5">
            <h3 className="font-display text-lg font-bold">Quick actions</h3>
            <div className="mt-3 space-y-2">
              <Link href="/browse" className="btn btn-outline w-full justify-start">
                🔍 Browse profiles
              </Link>
              <Link href="/matches" className="btn btn-outline w-full justify-start">
                ✨ Your matches
              </Link>
              <Link href="/interests" className="btn btn-outline w-full justify-start">
                💌 Interests ({received.length + sent.length})
              </Link>
              <Link href="/wizard" className="btn btn-gold w-full justify-start">
                ✏️ Edit profile
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-gold/40 bg-parchment/50 p-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold">
              Success tip
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">
              Profiles with a warm introduction and a photo-free but detailed
              biodata get <b>3× more responses</b>. Mention your family, your
              hobbies, and what a perfect Sunday looks like.
            </p>
          </div>

          <div className="card p-5 text-center">
            <p className="text-xs uppercase tracking-wider text-ink-soft">Member since</p>
            <p className="mt-1 font-display text-lg font-bold">
              {fmtDate(user.createdAt)}
            </p>
            <Ornament className="mt-3 justify-center" width={80} />
          </div>
        </aside>
      </div>
    </div>
  );
}
