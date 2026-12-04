"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Resolve / dismiss a report from the admin console. */
export default function ReportActions({ reportId }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function act(action) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId, action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Action failed");
        return;
      }
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="flex gap-2">
        <button className="btn btn-primary btn-sm" onClick={() => act("resolve")} disabled={busy}>
          ✓ Resolve
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => act("dismiss")} disabled={busy}>
          Dismiss
        </button>
      </div>
      {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
    </div>
  );
}
