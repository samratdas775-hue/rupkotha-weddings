"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Avatar from "./Avatar";
import { ageFromDob, fmtDate } from "@/lib/format";

/**
 * One row in /interests — responds, cancels or reveals contact details.
 */
export default function InterestRow({ interest, counter, iAmSender, showContact }) {
  const router = useRouter();
  const [status, setStatus] = useState(interest.status);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function respond(action) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/interests/${interest.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      setStatus(action === "accept" ? "accepted" : "declined");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/interests/${interest.id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      setStatus("cancelled");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  if (status === "cancelled") return null;

  return (
    <li className="card overflow-hidden">
      <div className="flex flex-wrap items-start gap-4 p-5">
        <Avatar name={counter.name} hue={counter.avatarHue} photo={counter.photo} size={56} premium={counter.premium} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/profile/${counter.id}`} className="font-display text-lg font-bold hover:text-maroon">
              {counter.name}
            </Link>
            <span className="text-xs text-ink-soft">
              {ageFromDob(counter.dob)} yrs · {counter.city}
            </span>
            {iAmSender ? (
              <span className="badge badge-maroon">You sent</span>
            ) : (
              <span className="badge badge-verified">Received</span>
            )}
          </div>

          {interest.message && (
            <blockquote className="mt-2 rounded-xl bg-parchment/60 px-4 py-2.5 text-sm italic leading-relaxed text-ink-soft">
              “{interest.message}”
            </blockquote>
          )}

          <p className="mt-2 text-xs text-ink-soft">
            Sent {fmtDate(interest.createdAt)}
            {interest.respondedAt ? ` · responded ${fmtDate(interest.respondedAt)}` : ""}
          </p>

          {/* contact reveal on acceptance */}
          {status === "accepted" && showContact && (
            <div className="mt-3 rounded-xl border border-sage/30 bg-sage-light p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-sage">
                ✓ Mutual interest — contact unlocked
              </p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {counter.phone && (
                  <a href={`tel:${counter.phone}`} className="link-underline font-semibold text-maroon">
                    📱 {counter.phone}
                  </a>
                )}
                <a href={`mailto:${counter.email}`} className="link-underline font-semibold break-all text-maroon">
                  ✉️ {counter.email}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* actions */}
        <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
          {status === "pending" && !iAmSender && (
            <>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => respond("accept")}
                disabled={busy}
              >
                {busy ? "…" : "✓ Accept"}
              </button>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => respond("decline")}
                disabled={busy}
              >
                Decline
              </button>
            </>
          )}
          {status === "pending" && iAmSender && (
            <button
              className="btn btn-ghost btn-sm !text-red-600"
              onClick={cancel}
              disabled={busy}
            >
              {busy ? "…" : "Cancel"}
            </button>
          )}
          {status === "accepted" && (
            <Link href={`/profile/${counter.id}`} className="btn btn-outline btn-sm">
              View profile
            </Link>
          )}
          {status === "declined" && (
            <span className="badge bg-ink/6 text-ink-soft">
              {iAmSender ? "Declined" : "You declined"}
            </span>
          )}
        </div>
      </div>
      {error && (
        <p className="border-t border-red-100 bg-red-50 px-5 py-2 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}
    </li>
  );
}
