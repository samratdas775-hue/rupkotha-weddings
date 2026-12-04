"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "./LangProvider";

/**
 * Gender-first step: pick who you are, then we show only opposite-gender
 * profiles. Selection is remembered in a cookie for future visits.
 */
export default function GenderChooser({ viewerGender, currentGender }) {
  const router = useRouter();
  const { t } = useLang();
  const b = t?.browse ?? {};
  const [busy, setBusy] = useState(null);

  async function choose(gender) {
    if (busy) return;
    setBusy(gender);
    try {
      await fetch("/api/viewer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gender }),
      });
      const target = gender === "female" ? "male" : "female";
      router.push(`/browse?gender=${target}`);
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  const options = [
    {
      gender: "female",
      emoji: "👰",
      title: b.bride || "I'm a Bride",
      sub: b.brideSub || "Show me grooms",
      ring: "from-blush to-parchment border-maroon/30",
    },
    {
      gender: "male",
      emoji: "🤵",
      title: b.groom || "I'm a Groom",
      sub: b.groomSub || "Show me brides",
      ring: "from-parchment to-gold/15 border-gold/40",
    },
  ];

  return (
    <div className="card overflow-hidden border-maroon/15">
      <div className="border-b border-ink/8 bg-parchment/50 px-5 py-3.5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-maroon">
          {b.chooserKicker || "Step one · tell us who you are"}
        </p>
        <p className="mt-1 text-sm text-ink-soft">
          {b.chooserSub || "We'll show you profiles of the opposite gender — just like tradition intends."}
        </p>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {options.map((o) => {
          const selected = viewerGender === o.gender;
          return (
            <button
              key={o.gender}
              type="button"
              onClick={() => choose(o.gender)}
              disabled={!!busy}
              aria-pressed={selected}
              className={`group flex items-center gap-4 rounded-2xl border-2 bg-gradient-to-br ${o.ring} p-4 text-left transition hover:-translate-y-0.5 hover:shadow-card disabled:opacity-60 ${
                selected ? "shadow-card ring-2 ring-maroon/20" : ""
              }`}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/80 text-2xl shadow-sm">
                {o.emoji}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold text-ink">
                  {o.title}
                </span>
                <span className="mt-0.5 block text-sm text-ink-soft">{o.sub}</span>
                {selected && currentGender && (
                  <span className="mt-1.5 inline-block text-xs font-bold text-sage">
                    ✓ {b.showing || "Currently showing"} {currentGender === "female" ? (b.brides || "brides") : (b.grooms || "grooms")}
                  </span>
                )}
              </span>
              <span className="text-xl text-maroon/50 transition group-hover:translate-x-1">
                →
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
