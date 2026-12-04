"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Avatar from "./Avatar";
import { ageFromDob, fmtHeight } from "@/lib/format";
import { ShortlistButton, InterestButton } from "./Actions";
import { useLang } from "./LangProvider";

/**
 * The profile card used on Browse, Matches and Shortlists.
 */
export default function ProfileCard({
  profile,
  myProfileId = null,
  loggedIn = true,
  interestState = "none",
  interestSent = false,
  shortlisted = false,
  score = null,
  reasons = [],
}) {
  const router = useRouter();
  const { t } = useLang();
  const c = t?.common ?? {};
  const age = ageFromDob(profile.dob);
  const isMine = myProfileId && profile.id === myProfileId;

  return (
    <article className="card card-hover flex flex-col overflow-hidden">
      {/* header */}
      <div className="relative flex items-start gap-4 p-5 pb-4">
        <div className="relative">
          <Avatar
            name={profile.name}
            hue={profile.avatarHue}
            photo={loggedIn ? profile.photo ?? null : null}
            size={64}
            premium={profile.premium}
          />
          {profile.verified && (
            <span
              className="absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-sage text-[10px] font-bold text-white"
              title="Verified profile"
            >
              ✓
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/profile/${profile.id}`}
              className="font-display text-lg font-bold leading-tight text-ink hover:text-maroon"
            >
              {profile.name}
            </Link>
            {profile.premium && <span className="badge badge-premium">{c.premium || "Premium"}</span>}
            {isMine && <span className="badge badge-maroon">{c.you || "You"}</span>}
          </div>
          <p className="mt-0.5 text-sm text-ink-soft">
            <span className="text-maroon">{profile.gender === "female" ? "♀" : "♂"}</span>{" "}
            {age ?? "—"} yrs · {fmtHeight(profile.height)} · {profile.community}
          </p>
          <p className="mt-1 truncate text-sm font-medium text-maroon">
            {profile.occupation}
            {profile.company ? ` · ${profile.company}` : ""}
          </p>
        </div>
        {score != null && (
          <div
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-xs font-bold"
            style={{
              background: `conic-gradient(#7b1e3c ${score * 3.6}deg, #f3e2e6 0deg)`,
            }}
            title="Compatibility"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-maroon">
              {score}%
            </span>
          </div>
        )}
      </div>

      {/* meta chips */}
      <div className="flex flex-wrap gap-1.5 px-5">
        <span className="chip">📍 {profile.city}{profile.country !== "India" ? `, ${profile.country}` : ""}</span>
        <span className="chip">{profile.religion}</span>
        <span className="chip">{profile.maritalStatus}</span>
        <span className="chip">{profile.education}</span>
      </div>

      {reasons.length > 0 && (
        <ul className="mt-3 space-y-1 px-5 text-xs text-sage">
          {reasons.slice(0, 2).map((r, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span aria-hidden="true">✦</span> {r}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 line-clamp-2 flex-1 px-5 text-sm leading-relaxed text-ink-soft">
        {profile.about || "This member hasn't written an introduction yet."}
      </p>

      {/* actions */}
      {!isMine && (
        <div className="mt-4 flex items-center gap-2 border-t border-ink/8 px-5 py-3.5">
          <Link href={`/profile/${profile.id}`} className="btn btn-outline btn-sm flex-1">
            {c.view || "View"}
          </Link>
          {loggedIn ? (
            <>
              <ShortlistButton targetId={profile.id} initial={shortlisted} compact />
              <InterestButton
                targetId={profile.id}
                state={interestState}
                sent={interestSent}
                className="btn-sm"
              />
            </>
          ) : (
            <Link href="/login" className="btn btn-primary btn-sm">
              {c.loginToConnect || "Log in to connect"}
            </Link>
          )}
        </div>
      )}
      {isMine && (
        <div className="mt-4 border-t border-ink/8 px-5 py-3.5">
          <Link href="/wizard" className="btn btn-ghost btn-sm w-full">
            {c.editProfile || "Edit your profile"}
          </Link>
        </div>
      )}
    </article>
  );
}
