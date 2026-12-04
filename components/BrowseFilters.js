"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useLang } from "./LangProvider";
import {
  CITIES,
  COMMUNITIES,
  EDUCATION_LEVELS,
  MARITAL_STATUSES,
  RELIGIONS,
  DIETS,
} from "@/lib/options";

/**
 * Filter sidebar for /browse. Every change pushes a new URL (SSR results).
 */
export default function BrowseFilters({ values, resultCount }) {
  const router = useRouter();
  const { t } = useLang();
  const [, startTransition] = useTransition();
  const [openMobile, setOpenMobile] = useState(false);
  const [busy, setBusy] = useState(false);

  const v = (k) => values[k] ?? "";

  function apply(patch) {
    const next = { ...values, ...patch };
    for (const k of Object.keys(next)) {
      if (next[k] === "" || next[k] == null || next[k] === "any") delete next[k];
    }
    delete next.page;
    const qs = new URLSearchParams(
      Object.entries(next).map(([k, val]) => [k, String(val)])
    ).toString();
    setBusy(true);
    startTransition(() => {
      router.replace(`/browse${qs ? "?" + qs : ""}`, { scroll: false });
      setBusy(false);
    });
  }

  function set(key) {
    return (e) => apply({ [key]: e.target.value });
  }

  const activeCount = Object.entries(values).filter(
    ([k, val]) => val && val !== "any" && k !== "page"
  ).length;

  const body = (
    <div className="space-y-5">
      {/* keyword */}
      <div>
        <label className="label" htmlFor="f-q">Keyword</label>
        <input
          id="f-q"
          className="input"
          placeholder="Name, profession, city…"
          defaultValue={v("q")}
          onKeyDown={(e) => {
            if (e.key === "Enter") apply({ q: e.currentTarget.value });
          }}
          onBlur={(e) => apply({ q: e.target.value })}
        />
      </div>

      {/* gender */}
      <div>
        <label className="label">Looking for</label>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ["", "Any"],
            ["female", "Bride"],
            ["male", "Groom"],
          ].map(([val, lab]) => (
            <button
              key={lab}
              type="button"
              onClick={() => apply({ gender: val })}
              className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                v("gender") === val
                  ? "border-maroon bg-maroon text-cream"
                  : "border-ink/12 bg-white text-ink-soft hover:border-maroon/40"
              }`}
            >
              {lab}
            </button>
          ))}
        </div>
      </div>

      {/* age */}
      <div>
        <label className="label">Age range</label>
        <div className="grid grid-cols-2 gap-2">
          <select
            className="select"
            value={v("ageMin")}
            onChange={(e) => apply({ ageMin: e.target.value })}
          >
            <option value="">Min</option>
            {Array.from({ length: 33 }, (_, i) => 18 + i).map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <select
            className="select"
            value={v("ageMax")}
            onChange={(e) => apply({ ageMax: e.target.value })}
          >
            <option value="">Max</option>
            {Array.from({ length: 33 }, (_, i) => 18 + i).map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
      </div>

      <FilterSelect label="Religion" field="religion" value={v("religion")} options={RELIGIONS} onChange={set("religion")} />
      <FilterSelect label="Community" field="community" value={v("community")} options={COMMUNITIES} onChange={set("community")} />
      <FilterSelect label="City" field="city" value={v("city")} options={CITIES} onChange={set("city")} />
      <FilterSelect label="Education" field="education" value={v("education")} options={EDUCATION_LEVELS} onChange={set("education")} />
      <FilterSelect label="Marital status" field="maritalStatus" value={v("maritalStatus")} options={MARITAL_STATUSES} onChange={set("maritalStatus")} />
      <FilterSelect label="Diet" field="diet" value={v("diet")} options={DIETS} onChange={set("diet")} />

      <div className="divider-gold" />
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink-soft">
          {resultCount} {t?.common?.results || "results"}
          {busy ? " …" : ""}
        </span>
        {activeCount > 0 && (
          <button
            type="button"
            className="btn btn-ghost btn-sm !px-2 !text-maroon"
            onClick={() => router.replace("/browse", { scroll: false })}
          >
            {t?.common?.reset || "Reset"} ({activeCount})
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* mobile toggle */}
      <button
        type="button"
        className="btn btn-outline w-full lg:hidden"
        onClick={() => setOpenMobile((o) => !o)}
      >
        ⚙ Filters {activeCount > 0 ? `(${activeCount})` : ""} {openMobile ? "▲" : "▼"}
      </button>

      <div
        className={`${openMobile ? "block" : "hidden"} mt-4 rounded-2xl border border-ink/10 bg-white p-5 lg:sticky lg:top-20 lg:mt-0 lg:block`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">{t?.common?.filters || "Filters"}</h2>
          <span className="badge badge-maroon">{resultCount}</span>
        </div>
        {body}
      </div>
    </>
  );
}

function FilterSelect({ label, field, value, options, onChange }) {
  return (
    <div>
      <label className="label" htmlFor={`f-${field}`}>{label}</label>
      <select id={`f-${field}`} className="select" value={value} onChange={onChange}>
        <option value="">Any</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
