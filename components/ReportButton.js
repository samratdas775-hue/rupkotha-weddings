"use client";

import { useState } from "react";

const REASONS = [
  "Fake or duplicate profile",
  "Inappropriate content",
  "Suspicious / scam behaviour",
  "Already married",
  "Harassment",
  "Other",
];

/** Inline "Report this profile" form for the profile sidebar. */
export default function ReportButton({ profileId }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState(REASONS[0]);
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId, reason, details }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not send report");
        return;
      }
      setDone(true);
      setOpen(false);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <p className="rounded-xl bg-sage-light px-4 py-3 text-xs font-semibold text-sage">
        ✓ Thank you — our moderation team will review this profile.
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        className="text-xs font-semibold text-ink-soft underline-offset-2 transition hover:text-red-600 hover:underline"
        onClick={() => setOpen(true)}
      >
        🚩 Report this profile
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-red-200 bg-red-50/60 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-red-700">
        Report profile
      </p>
      <select className="select" value={reason} onChange={(e) => setReason(e.target.value)}>
        {REASONS.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </select>
      <textarea
        className="textarea !min-h-[4.5rem] text-sm"
        maxLength={600}
        placeholder="Add details (optional) — what happened?"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />
      {error && <p className="text-xs font-semibold text-red-700">{error}</p>}
      <div className="flex justify-end gap-2">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
          Cancel
        </button>
        <button type="submit" className="btn btn-sm bg-red-600 text-white hover:bg-red-700" disabled={busy}>
          {busy ? "Sending…" : "Send report"}
        </button>
      </div>
    </form>
  );
}
