import Link from "next/link";
import { notFound } from "next/navigation";
import * as db from "@/lib/db";
import { getCurrentContext } from "@/lib/auth";
import { socialStateFor, canSeeContact } from "@/lib/social";
import { scoreMatch, normalizePrefs } from "@/lib/match";
import { ageFromDob, fmtHeight, fmtDate } from "@/lib/format";
import { sanitizeProfile } from "@/lib/profileView";
import Avatar from "@/components/Avatar";
import ProfileActions from "@/components/ProfileActions";
import ReportButton from "@/components/ReportButton";
import Ornament from "@/components/Ornament";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = db.findById("profiles", id);
  if (!p) return { title: "Profile not found" };
  return {
    title: `${p.name}, ${ageFromDob(p.dob)} — ${p.city || "Profile"}`,
    description: `${p.name}'s matrimonial profile on Rupkotha Weddings. ${p.occupation || ""} ${p.city ? "· " + p.city : ""}`.trim(),
  };
}

export default async function ProfilePage({ params }) {
  const { id } = await params;
  const profile = db.findById("profiles", id);
  const { user, profile: myProfile, isAdmin } = await getCurrentContext();

  if (!profile) notFound();
  const isMine = myProfile?.id === profile.id;
  if (profile.status !== "approved" && !isMine && !isAdmin) notFound();

  const social = socialStateFor(myProfile?.id, profile.id);
  const showContact = canSeeContact(user, profile);
  const age = ageFromDob(profile.dob);

  // compatibility with the viewer, when both sides have profiles
  let match = null;
  if (myProfile && !isMine && myProfile.partnerPrefs) {
    match = scoreMatch(myProfile, profile, myProfile.partnerPrefs);
  }

  const similar = db
    .filter(
      "profiles",
      (p) =>
        p.status === "approved" &&
        p.id !== profile.id &&
        p.community === profile.community &&
        p.gender !== profile.gender
    )
    .slice(0, 3);

  const details = [
    ["Age", age ? `${age} years` : null],
    ["Height", fmtHeight(profile.height)],
    ["Marital status", profile.maritalStatus],
    ["Religion", profile.religion],
    ["Community", profile.community],
    ["Mother tongue", profile.motherTongue],
    ["Diet", profile.diet],
    ["Location", [profile.city, profile.state, profile.country].filter(Boolean).join(", ")],
  ].filter(([, v]) => v);

  const career = [
    ["Education", profile.education],
    ["Details", profile.educationDetail],
    ["Occupation", profile.occupation],
    ["Company", profile.company],
    ["Income", profile.income && profile.income !== "Not disclosed" ? profile.income : null],
  ].filter(([, v]) => v);

  const family = [
    ["Family type", profile.familyType],
    ["Family values", profile.familyValues],
    ["Family status", profile.familyStatus],
  ].filter(([, v]) => v);

  const astro = [
    ["Rashi", profile.rashi],
    ["Nakshatra", profile.nakshatra],
  ].filter(([, v]) => v);

  const prefs = normalizePrefs(profile.partnerPrefs);

  return (
    <div className="container-page py-8">
      {/* breadcrumb */}
      <nav className="text-sm text-ink-soft">
        <Link href="/browse" className="hover:text-maroon">Browse</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">{profile.name}</span>
      </nav>

      {/* status banners */}
      {profile.status === "pending" && isMine && (
        <div className="mt-4 rounded-xl border border-gold/50 bg-parchment px-4 py-3 text-sm font-semibold text-ink">
          ⏳ This profile is under review by our team. You can keep editing it —
          it will appear in search once approved.
        </div>
      )}
      {profile.status === "rejected" && isMine && (
        <div className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          This profile was not approved. Please revise the details and resubmit.
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* ── Main ─────────────────────────────────────────────────── */}
        <div className="space-y-6">
          {/* hero */}
          <div className="card overflow-hidden">
            <div className="bg-maroon-dark bg-motif-dark h-24 w-full" aria-hidden="true" />
            <div className="-mt-12 flex flex-wrap items-end gap-4 px-6 pb-5">
              <Avatar
                name={profile.name}
                hue={profile.avatarHue}
                photo={user ? profile.photo ?? null : null}
                size={104}
                premium={profile.premium}
                className="border-4 border-white shadow-pop"
              />
              <div className="flex-1 pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-3xl font-bold">{profile.name}</h1>
                  {profile.premium && <span className="badge badge-premium">Premium</span>}
                  {profile.verified && <span className="badge badge-verified">✓ Verified</span>}
                  {isAdmin && (
                    <span className="badge badge-maroon">Status: {profile.status}</span>
                  )}
                </div>
                <p className="mt-1 text-sm text-ink-soft">
                  {age} yrs · {fmtHeight(profile.height)} · {profile.occupation}
                  {profile.company ? ` at ${profile.company}` : ""} · {profile.city}
                </p>
              </div>
              {match && (
                <div
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-full"
                  style={{
                    background: `conic-gradient(#7b1e3c ${match.score * 3.6}deg, #f3e2e6 0deg)`,
                  }}
                  title={`${match.score}% compatible with your preferences`}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-sm font-bold text-maroon">
                    {match.score}%
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-ink/8 px-6 py-3">
              <span className="chip">📍 {profile.city}{profile.country !== "India" ? `, ${profile.country}` : ""}</span>
              <span className="chip">{profile.religion}</span>
              <span className="chip">{profile.community}</span>
              <span className="chip">{profile.maritalStatus}</span>
              <span className="chip">{profile.diet}</span>
              <span className="chip">🗣 {profile.motherTongue}</span>
            </div>
          </div>

          {match?.reasons?.length > 0 && (
            <div className="rounded-2xl border border-sage/25 bg-sage-light px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-wider text-sage">
                Why this match works for you
              </p>
              <ul className="mt-2 space-y-1 text-sm text-sage">
                {match.reasons.map((r, i) => (
                  <li key={i}>✦ {r}</li>
                ))}
              </ul>
            </div>
          )}

          {/* about */}
          <Section title="About {name}" name={profile.name}>
            <p className="whitespace-pre-line leading-relaxed text-ink-soft">
              {profile.about || "This member hasn't written an introduction yet."}
            </p>
            {profile.expectations && (
              <>
                <h3 className="mt-5 font-display text-lg font-bold">
                  What they seek in a partner
                </h3>
                <p className="mt-1.5 whitespace-pre-line leading-relaxed text-ink-soft">
                  {profile.expectations}
                </p>
              </>
            )}
          </Section>

          {/* details */}
          <Section title="Basic details">
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {details.map(([k, v]) => (
                <DetailRow key={k} label={k} value={v} />
              ))}
            </dl>
          </Section>

          {/* career */}
          {career.length > 0 && (
            <Section title="Education & career">
              <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {career.map(([k, v]) => (
                  <DetailRow key={k} label={k} value={v} />
                ))}
              </dl>
            </Section>
          )}

          {/* family */}
          {family.length > 0 && (
            <Section title="Family & background">
              <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {family.map(([k, v]) => (
                  <DetailRow key={k} label={k} value={v} />
                ))}
              </dl>
            </Section>
          )}

          {/* astrology */}
          {astro.length > 0 && (
            <Section title="Horoscope">
              <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {astro.map(([k, v]) => (
                  <DetailRow key={k} label={k} value={v} />
                ))}
              </dl>
            </Section>
          )}

          {/* their preferences */}
          <Section title="Partner preferences">
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              <DetailRow label="Age" value={`${prefs.ageMin}–${prefs.ageMax} years`} />
              <DetailRow label="Height" value={`${fmtHeight(prefs.heightMin)} – ${fmtHeight(prefs.heightMax)}`} />
              <DetailRow
                label="Religion"
                value={prefs.religions?.length ? prefs.religions.join(", ") : "Any"}
              />
              <DetailRow
                label="Community"
                value={prefs.communities?.length ? prefs.communities.join(", ") : "Any"}
              />
              <DetailRow
                label="Location"
                value={prefs.cities?.length ? prefs.cities.join(", ") : "Anywhere"}
              />
              <DetailRow
                label="Marital status"
                value={prefs.maritalStatuses?.length ? prefs.maritalStatuses.join(", ") : "Any"}
              />
              <DetailRow
                label="Education"
                value={prefs.educationLevels?.length ? prefs.educationLevels.join(", ") : "Any"}
              />
              <DetailRow
                label="Diet"
                value={prefs.diets?.length ? prefs.diets.join(", ") : "No preference"}
              />
            </dl>
          </Section>

          {/* similar */}
          {similar.length > 0 && (
            <Section title={`More from ${profile.community}`}>
              <div className="grid gap-3 sm:grid-cols-3">
                {similar.map((p) => (
                  <Link
                    key={p.id}
                    href={`/profile/${p.id}`}
                    className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white p-3 transition hover:border-maroon/40"
                  >
                    <Avatar name={p.name} hue={p.avatarHue} photo={user ? p.photo ?? null : null} size={40} />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{p.name}</span>
                      <span className="block truncate text-xs text-ink-soft">
                        {ageFromDob(p.dob)} yrs · {p.city}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </Section>
          )}
        </div>

        {/* ── Sidebar ──────────────────────────────────────────────── */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          {/* actions */}
          <div className="card p-5">
            <h2 className="font-display text-lg font-bold">Interested in {profile.name.split(" ")[0]}?</h2>
            <div className="mt-3">
              <ProfileActions
                profileId={profile.id}
                loggedIn={!!user}
                isMine={isMine}
                shortlisted={social.shortlisted}
                interest={social.interest}
              />
            </div>
          </div>

          {/* contact */}
          <div className="card p-5">
            <h2 className="font-display text-lg font-bold">Contact details</h2>
            {showContact ? (
              <ul className="mt-3 space-y-2.5 text-sm">
                {profile.phone && (
                  <li className="flex items-center gap-2">
                    <span aria-hidden="true">📱</span>
                    <a href={`tel:${profile.phone}`} className="link-underline font-semibold text-maroon">
                      {profile.phone}
                    </a>
                  </li>
                )}
                <li className="flex items-center gap-2">
                  <span aria-hidden="true">✉️</span>
                  <a href={`mailto:${profile.email}`} className="link-underline font-semibold text-maroon break-all">
                    {profile.email}
                  </a>
                </li>
                <li className="text-xs text-ink-soft">Member since {fmtDate(profile.createdAt)}</li>
              </ul>
            ) : (
              <div className="mt-3 rounded-xl bg-parchment/70 p-4 text-center">
                <p className="text-2xl">🔒</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  Phone & email stay private. Send an interest — when it&apos;s
                  accepted, contact details unlock for both of you.
                </p>
              </div>
            )}
          </div>

          {/* safety */}
          <div className="rounded-2xl border border-gold/40 bg-parchment/50 p-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold">
              Safety reminders
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-soft">
              <li>• Never share money or OTP codes.</li>
              <li>• Meet in public places for the first few times.</li>
              <li>• Involve your family early — that&apos;s the Rupkotha way.</li>
            </ul>
            {user && !isMine && (
              <div className="mt-3 border-t border-gold/30 pt-3">
                <ReportButton profileId={profile.id} />
              </div>
            )}
          </div>
        </aside>
      </div>

      <Ornament className="mt-14 justify-center" />
    </div>
  );
}

function Section({ title, name, children }) {
  const heading = title.replace("{name}", name ?? "");
  return (
    <section className="card p-6">
      <h2 className="font-display text-xl font-bold">{heading}</h2>
      <div className="divider-gold mt-3" />
      <div className="mt-4">{children}</div>
    </section>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-dashed border-ink/10 pb-2">
      <dt className="text-sm text-ink-soft">{label}</dt>
      <dd className="text-right text-sm font-semibold">{value}</dd>
    </div>
  );
}
