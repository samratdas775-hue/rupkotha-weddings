"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "./LangProvider";

/** Heart / shortlist toggle used across cards, matches and profile pages. */
export function ShortlistButton({ targetId, initial = false, compact = false, onChanged }) {
  const router = useRouter();
  const { t } = useLang();
  const [active, setActive] = useState(initial);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/shortlist", {
        method: active ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetId }),
      });
      if (res.ok) {
        const data = await res.json();
        setActive(data.shortlisted);
        onChanged?.(data.shortlisted);
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      title={active ? "Remove from shortlist" : "Add to shortlist"}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
        active
          ? "border-maroon bg-maroon text-cream"
          : "border-ink/15 bg-white text-ink-soft hover:border-maroon/50 hover:text-maroon"
      } ${compact ? "px-2.5" : ""}`}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
      {active ? (t?.common?.saved || "Saved") : compact ? "" : (t?.common?.shortlist || "Shortlist")}
    </button>
  );
}

/** Send-interest button with optional message composer. */
export function InterestButton({
  targetId,
  state = "none", // none | pending | accepted | declined
  sent = false, // true when the current user is the sender
  withMessage = false,
  className = "",
}) {
  const router = useRouter();
  const [status, setStatus] = useState(state);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/interests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetId, message: message.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not send interest");
        return;
      }
      setStatus("pending");
      setOpen(false);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  if (status === "accepted" && sent) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1.5 text-xs font-semibold text-sage ${className}`}>
        ✓ Interest accepted
      </span>
    );
  }
  if (status === "accepted" && !sent) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1.5 text-xs font-semibold text-sage ${className}`}>
        ✓ Accepted your interest
      </span>
    );
  }
  if (status === "pending" && sent) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-parchment px-3 py-1.5 text-xs font-semibold text-ink-soft ${className}`}>
        ⏳ Interest sent
      </span>
    );
  }
  if (status === "pending" && !sent) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1.5 text-xs font-semibold text-maroon ${className}`}>
        Awaiting your response
      </span>
    );
  }
  if (status === "declined") {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-ink/6 px-3 py-1.5 text-xs font-semibold text-ink-soft ${className}`}>
        {sent ? "Declined" : "Declined (you)"}
      </span>
    );
  }

  // status === "none"
  if (!withMessage) {
    return (
      <button
        type="button"
        onClick={send}
        disabled={busy}
        className={`btn btn-primary btn-sm ${className}`}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
        </svg>
        {busy ? (t?.common?.sending || "Sending…") : (t?.common?.sendInterest || "Send Interest")}
      </button>
    );
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={`btn btn-primary ${className}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
        </svg>
        {t?.common?.sendInterest || "Send Interest"}
      </button>
    );
  }

  return (
    <div className={`rounded-2xl border border-maroon/25 bg-white p-4 shadow-pop ${className}`}>
      <label className="label" htmlFor="interest-msg">
        Add a personal message <span className="font-normal text-ink-soft/70">(optional)</span>
      </label>
      <textarea
        id="interest-msg"
        className="textarea"
        rows={3}
        maxLength={500}
        placeholder="Namaskar! I liked your profile and would be happy to talk…"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={send} disabled={busy}>
          {busy ? (t?.common?.sending || "Sending…") : (t?.common?.sendInterest || "Send Interest")}
        </button>
      </div>
    </div>
  );
}
