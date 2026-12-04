"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Upgrade / cancel the caller's premium membership (demo checkout). */
export default function PremiumButton({ plan = "gold", premium = false, className = "" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function act(action) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/premium", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, plan }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  if (premium) {
    return (
      <span className={`flex flex-col items-center gap-2 ${className}`}>
        <span className="badge badge-premium !text-sm !px-4 !py-1.5">★ Premium active</span>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          disabled={busy}
          onClick={() => act("cancel")}
        >
          {busy ? "…" : "Cancel membership (demo)"}
        </button>
        {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
      </span>
    );
  }

  return (
    <span className={`flex flex-col items-center gap-2 ${className}`}>
      <button
        type="button"
        className="btn btn-gold btn-lg w-full"
        disabled={busy}
        onClick={() => act("upgrade")}
      >
        {busy ? "Processing…" : "Upgrade now — demo checkout"}
      </button>
      {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
    </span>
  );
}
