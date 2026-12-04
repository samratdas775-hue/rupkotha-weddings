"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShortlistButton, InterestButton } from "./Actions";

/**
 * Full action panel for the profile detail page:
 * shortlist, send interest (with message), respond, or cancel.
 */
export default function ProfileActions({
  profileId,
  loggedIn,
  isMine,
  shortlisted = false,
  interest = null, // { status, sent, id } | null
}) {
  const router = useRouter();
  const [local, setLocal] = useState(interest);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function respond(action) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/interests/${local.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      setLocal((s) => ({ ...s, status: action === "accept" ? "accepted" : "declined" }));
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/interests/${local.id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      setLocal(null);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  if (isMine) {
    return (
      <div className="rounded-2xl border border-maroon/25 bg-blush/50 p-4 text-center">
        <p className="text-sm font-semibold text-maroon">This is your profile</p>
        <Link href="/wizard" className="btn btn-outline btn-sm mt-3">
          Edit profile
        </Link>
      </div>
    );
  }

  if (!loggedIn) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-parchment/60 p-4 text-center">
        <p className="text-sm text-ink-soft">
          Log in to shortlist, send interests and reveal contact details.
        </p>
        <div className="mt-3 flex justify-center gap-2">
          <Link href="/login" className="btn btn-outline btn-sm">Log in</Link>
          <Link href="/register" className="btn btn-primary btn-sm">Register free</Link>
        </div>
      </div>
    );
  }

  // Received a pending interest → respond
  if (local && !local.sent && local.status === "pending") {
    return (
      <div className="rounded-2xl border border-maroon/25 bg-blush/40 p-4">
        <p className="text-sm font-semibold text-maroon">
          ✉ They&apos;re interested in you
        </p>
        <p className="mt-1 text-xs text-ink-soft">
          Accepting reveals their contact details to you too.
        </p>
        <div className="mt-3 flex gap-2">
          <button
            className="btn btn-primary btn-sm flex-1"
            onClick={() => respond("accept")}
            disabled={busy}
          >
            {busy ? "…" : "✓ Accept"}
          </button>
          <button
            className="btn btn-outline btn-sm flex-1"
            onClick={() => respond("decline")}
            disabled={busy}
          >
            Decline
          </button>
        </div>
        {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
      </div>
    );
  }

  // Sent a pending interest → show status + cancel
  if (local && local.sent && local.status === "pending") {
    return (
      <div className="rounded-2xl border border-ink/12 bg-white p-4 text-center">
        <p className="text-sm font-semibold text-ink">⏳ Interest sent — awaiting response</p>
        <button
          className="btn btn-ghost btn-sm mt-2 !text-red-600"
          onClick={cancel}
          disabled={busy}
        >
          {busy ? "Cancelling…" : "Cancel interest"}
        </button>
        {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
      </div>
    );
  }

  if (local && local.status === "accepted") {
    return (
      <div className="rounded-2xl border border-sage/30 bg-sage-light p-4 text-center">
        <p className="text-sm font-semibold text-sage">
          ✓ {local.sent ? "Interest accepted — contact revealed below" : "You accepted this interest"}
        </p>
      </div>
    );
  }

  if (local && local.status === "declined") {
    return (
      <div className="rounded-2xl border border-ink/10 bg-ink/4 p-4 text-center">
        <p className="text-sm font-semibold text-ink-soft">
          {local.sent ? "This interest was declined" : "You declined this interest"}
        </p>
      </div>
    );
  }

  // No interest yet → send with message
  return (
    <div className="space-y-3">
      <ShortlistButton targetId={profileId} initial={shortlisted} />
      <InterestButton targetId={profileId} withMessage className="w-full" />
    </div>
  );
}
