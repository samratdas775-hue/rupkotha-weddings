"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Approve / reject / premium controls for the admin dashboard.
 */
export default function ModerateButtons({ profileId, status, premium = false, compact = false }) {
  const router = useRouter();
  const [localStatus, setLocalStatus] = useState(status);
  const [localPremium, setLocalPremium] = useState(premium);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function act(action) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/moderate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId, action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Action failed");
        return;
      }
      if (action === "approve") setLocalStatus("approved");
      if (action === "reject") setLocalStatus("rejected");
      if (action === "premium-on") setLocalPremium(true);
      if (action === "premium-off") setLocalPremium(false);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="flex flex-wrap justify-end gap-2">
        {localStatus !== "approved" && (
          <button className="btn btn-primary btn-sm" onClick={() => act("approve")} disabled={busy}>
            ✓ Approve
          </button>
        )}
        {localStatus !== "rejected" && (
          <button
            className="btn btn-outline btn-sm !border-red-300 !text-red-600"
            onClick={() => act("reject")}
            disabled={busy}
          >
            Reject
          </button>
        )}
        {!compact && (
          <button
            className={`btn btn-sm ${localPremium ? "btn-gold" : "btn-ghost"}`}
            onClick={() => act(localPremium ? "premium-off" : "premium-on")}
            disabled={busy}
            title={localPremium ? "Remove premium" : "Make premium"}
          >
            {localPremium ? "★ Premium" : "☆ Make premium"}
          </button>
        )}
      </div>
      {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
    </div>
  );
}
