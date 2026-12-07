"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Avatar from "./Avatar";
import PhotoUploader from "./PhotoUploader";
import { ageFromDob, fmtHeight } from "@/lib/format";
import {
  CITIES,
  COUNTRIES,
  COMMUNITIES,
  DIETS,
  EDUCATION_LEVELS,
  FAMILY_STATUS,
  FAMILY_TYPES,
  FAMILY_VALUES,
  GENDERS,
  INCOMES,
  MARITAL_STATUSES,
  MOTHER_TONGUES,
  NAKSHATRAS,
  OCCUPATIONS,
  RASHIS,
  RELIGIONS,
  SEEKING_OPTIONS,
  STATES,
  heightOptions,
} from "@/lib/options";

const STEPS = [
  { n: 1, label: "Basics" },
  { n: 2, label: "Background" },
  { n: 3, label: "Career" },
  { n: 4, label: "About you" },
  { n: 5, label: "Partner prefs" },
  { n: 6, label: "Review" },
];

const today = new Date();
const maxDob = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())
  .toISOString()
  .slice(0, 10);
const minDob = new Date(today.getFullYear() - 80, today.getMonth(), today.getDate())
  .toISOString()
  .slice(0, 10);

const DEFAULT_PREFS = {
  ageMin: 21,
  ageMax: 40,
  heightMin: 150,
  heightMax: 185,
  religions: [],
  communities: [],
  cities: [],
  educationLevels: [],
  diets: [],
  maritalStatuses: ["Never married"],
};

export default function Wizard({ existing, welcome = false }) {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState(() => ({
    name: existing?.name ?? "",
    gender: existing?.gender ?? "",
    seeking: existing?.seeking ?? "",
    dob: existing?.dob ?? "",
    height: existing?.height ?? "",
    maritalStatus: existing?.maritalStatus ?? "Never married",
    religion: existing?.religion ?? "",
    community: existing?.community ?? "",
    motherTongue: existing?.motherTongue ?? "Bengali",
    city: existing?.city ?? "",
    state: existing?.state ?? "",
    country: existing?.country ?? "India",
    familyType: existing?.familyType ?? "Nuclear",
    familyValues: existing?.familyValues ?? "Moderate",
    familyStatus: existing?.familyStatus ?? "Middle class",
    rashi: existing?.rashi ?? "",
    nakshatra: existing?.nakshatra ?? "",
    education: existing?.education ?? "",
    educationDetail: existing?.educationDetail ?? "",
    occupation: existing?.occupation ?? "",
    income: existing?.income ?? "",
    company: existing?.company ?? "",
    diet: existing?.diet ?? "Non-vegetarian",
    about: existing?.about ?? "",
    expectations: existing?.expectations ?? "",
    phone: existing?.phone ?? "",
  }));

  const [prefs, setPrefs] = useState(() => ({
    ...DEFAULT_PREFS,
    ...(existing?.partnerPrefs ?? {}),
  }));

  const set = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function togglePref(key, value) {
    setPrefs((p) => {
      const list = p[key] ?? [];
      return {
        ...p,
        [key]: list.includes(value)
          ? list.filter((v) => v !== value)
          : [...list, value],
      };
    });
  }

  function validate() {
    if (step === 0) {
      if (form.name.trim().length < 2) return "Please enter your full name";
      if (!form.gender) return "Please select your gender";
      if (!form.dob || ageFromDob(form.dob) == null) return "Please enter a valid date of birth";
      if (ageFromDob(form.dob) < 18) return "You must be 18 or older";
      if (!form.religion) return "Please select your religion";
      if (!form.community) return "Please select your community";
    }
    if (step === 2) {
      if (!form.education) return "Please select your education level";
      if (!form.occupation) return "Please select your occupation";
    }
    if (step === 3 && form.about.trim().length < 30) {
      return "Please write at least a couple of sentences about yourself (30+ characters)";
    }
    if (step === 4) {
      if (Number(prefs.ageMin) > Number(prefs.ageMax)) return "Minimum age must be lower than maximum age";
    }
    return null;
  }

  function next() {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submit() {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, partnerPrefs: prefs }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not save your profile");
        return;
      }
      setSaved(true);
      router.push("/dashboard?saved=1");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  // Short curated list, plus any non-standard saved values so editing an
  // existing profile never blanks out its height.
  const baseHeights = heightOptions(145, 195);
  const savedHeights = [form.height, prefs.heightMin, prefs.heightMax].map(Number).filter(Boolean);
  // Prefer saved values when their label would otherwise duplicate a base one.
  const byLabel = new Map(baseHeights.map((h) => [h.label, h]));
  for (const cm of savedHeights) byLabel.set(fmtHeight(cm), { value: cm, label: fmtHeight(cm) });
  const heights = [...byLabel.values()].sort((a, b) => a.value - b.value);
  const age = ageFromDob(form.dob);

  return (
    <div className="container-page max-w-3xl py-10">
      {/* header */}
      <div className="text-center">
        <span className="section-kicker">
          {existing ? "Edit your profile" : "Step " + (step + 1) + " of " + STEPS.length}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold">
          {existing ? `Update ${existing.name.split(" ")[0]}'s profile` : "Build your রূপকথা"}
        </h1>
        {welcome && !existing && (
          <p className="mx-auto mt-2 max-w-md rounded-xl bg-sage-light px-4 py-2 text-sm font-semibold text-sage">
            🎉 Welcome aboard! Tell us about yourself so we can find your matches.
          </p>
        )}
      </div>

      {/* progress */}
      <div className="mt-8 flex items-center justify-between">
        {STEPS.map((s, i) => (
          <div key={s.n} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`wizard-dot ${
                  i === step ? "wizard-dot-active" : i < step ? "wizard-dot-done" : ""
                }`}
              >
                {i < step ? "✓" : s.n}
              </span>
              <span
                className={`hidden text-[10px] font-bold uppercase tracking-wider sm:block ${
                  i === step ? "text-maroon" : "text-ink-soft/60"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                className={`mx-1 mb-4 h-0.5 flex-1 rounded ${
                  i < step ? "bg-sage" : "bg-ink/12"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* body */}
      <div className="card mt-6 p-6 sm:p-8">
        {step === 0 && (
          <div className="space-y-5">
            <SectionTitle title="The essentials" sub="Who you are — the details every family checks first." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name *">
                <input className="input" value={form.name} onChange={set("name")} placeholder="e.g. Ananya Sen" />
              </Field>
              <Field label="Date of birth *">
                <input type="date" className="input" value={form.dob} onChange={set("dob")} min={minDob} max={maxDob} />
                {age != null && age >= 18 && (
                  <p className="mt-1 text-xs text-ink-soft">{age} years old</p>
                )}
              </Field>
              <Field label="Gender *">
                <select className="select" value={form.gender} onChange={set("gender")}>
                  <option value="">Select…</option>
                  {GENDERS.map((g) => (
                    <option key={g.value} value={g.value}>{g.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="I'm looking for">
                <select className="select" value={form.seeking} onChange={set("seeking")}>
                  <option value="">Auto (based on gender)</option>
                  {SEEKING_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Height">
                <select className="select" value={form.height} onChange={set("height")}>
                  <option value="">Select…</option>
                  {heights.map((h) => (
                    <option key={h.value} value={h.value}>{h.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Marital status">
                <select className="select" value={form.maritalStatus} onChange={set("maritalStatus")}>
                  {MARITAL_STATUSES.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </Field>
              <Field label="Religion *">
                <select className="select" value={form.religion} onChange={set("religion")}>
                  <option value="">Select…</option>
                  {RELIGIONS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </Field>
              <Field label="Community *">
                <select className="select" value={form.community} onChange={set("community")}>
                  <option value="">Select…</option>
                  {COMMUNITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Mother tongue">
                <select className="select" value={form.motherTongue} onChange={set("motherTongue")}>
                  {MOTHER_TONGUES.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <SectionTitle title="Roots & family" sub="Where you come from and the values you grew up with." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City">
                <select className="select" value={form.city} onChange={set("city")}>
                  <option value="">Select…</option>
                  {CITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="State / Division">
                <select className="select" value={form.state} onChange={set("state")}>
                  <option value="">Select…</option>
                  {STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="Country">
                <select className="select" value={form.country} onChange={set("country")}>
                  {COUNTRIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Family type">
                <select className="select" value={form.familyType} onChange={set("familyType")}>
                  {FAMILY_TYPES.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </Field>
              <Field label="Family values">
                <select className="select" value={form.familyValues} onChange={set("familyValues")}>
                  {FAMILY_VALUES.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </Field>
              <Field label="Family status">
                <select className="select" value={form.familyStatus} onChange={set("familyStatus")}>
                  {FAMILY_STATUS.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="rounded-xl bg-parchment/60 p-4">
              <p className="text-sm font-bold text-ink">Horoscope (optional)</p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field label="Rashi">
                  <select className="select" value={form.rashi} onChange={set("rashi")}>
                    <option value="">Select…</option>
                    {RASHIS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Nakshatra">
                  <select className="select" value={form.nakshatra} onChange={set("nakshatra")}>
                    <option value="">Select…</option>
                    {NAKSHATRAS.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <SectionTitle title="Education & career" sub="Your achievements, in your own words." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Education level *">
                <select className="select" value={form.education} onChange={set("education")}>
                  <option value="">Select…</option>
                  {EDUCATION_LEVELS.map((e) => (
                    <option key={e}>{e}</option>
                  ))}
                </select>
              </Field>
              <Field label="Degree / institution">
                <input
                  className="input"
                  value={form.educationDetail}
                  onChange={set("educationDetail")}
                  placeholder="e.g. M.Tech, Jadavpur University"
                />
              </Field>
              <Field label="Occupation *">
                <select className="select" value={form.occupation} onChange={set("occupation")}>
                  <option value="">Select…</option>
                  {OCCUPATIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field label="Company / Organisation">
                <input className="input" value={form.company} onChange={set("company")} placeholder="e.g. Infosys" />
              </Field>
              <Field label="Annual income">
                <select className="select" value={form.income} onChange={set("income")}>
                  <option value="">Select…</option>
                  {INCOMES.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </Field>
              <Field label="Diet">
                <select className="select" value={form.diet} onChange={set("diet")}>
                  {DIETS.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <SectionTitle title="About you" sub="The heart of your profile — be warm, be honest, be you." />
            <PhotoUploader photo={existing?.photo ?? null} />
            <Field label="Introduction *">
              <textarea
                className="textarea"
                rows={6}
                maxLength={1200}
                value={form.about}
                onChange={set("about")}
                placeholder="Who are you beyond the biodata? Hobbies, family, what a perfect Sunday looks like…"
              />
              <p className="mt-1 text-right text-xs text-ink-soft">{form.about.length}/1200</p>
            </Field>
            <Field label="What do you seek in a partner?">
              <textarea
                className="textarea"
                rows={4}
                maxLength={800}
                value={form.expectations}
                onChange={set("expectations")}
                placeholder="Values, lifestyle, career goals, family expectations…"
              />
            </Field>
            <Field label="Phone (for accepted matches)">
              <input
                className="input"
                value={form.phone}
                onChange={set("phone")}
                placeholder="+91 98300 12345"
              />
              <p className="mt-1 text-xs text-ink-soft">
                Shown only after an interest is mutually accepted.
              </p>
            </Field>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <SectionTitle title="Who are you looking for?" sub="We use these to score your compatibility." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Preferred age">
                <div className="grid grid-cols-2 gap-2">
                  <select
                    className="select"
                    value={prefs.ageMin}
                    onChange={(e) => setPrefs((p) => ({ ...p, ageMin: Number(e.target.value) }))}
                  >
                    {Array.from({ length: 43 }, (_, i) => 18 + i).map((a) => (
                      <option key={a} value={a}>Min {a}</option>
                    ))}
                  </select>
                  <select
                    className="select"
                    value={prefs.ageMax}
                    onChange={(e) => setPrefs((p) => ({ ...p, ageMax: Number(e.target.value) }))}
                  >
                    {Array.from({ length: 43 }, (_, i) => 18 + i).map((a) => (
                      <option key={a} value={a}>Max {a}</option>
                    ))}
                  </select>
                </div>
              </Field>
              <Field label="Preferred height">
                <div className="grid grid-cols-2 gap-2">
                  <select
                    className="select"
                    value={prefs.heightMin}
                    onChange={(e) => setPrefs((p) => ({ ...p, heightMin: Number(e.target.value) }))}
                  >
                    {heights.map((h) => (
                      <option key={h.value} value={h.value}>Min {h.label}</option>
                    ))}
                  </select>
                  <select
                    className="select"
                    value={prefs.heightMax}
                    onChange={(e) => setPrefs((p) => ({ ...p, heightMax: Number(e.target.value) }))}
                  >
                    {heights.map((h) => (
                      <option key={h.value} value={h.value}>Max {h.label}</option>
                    ))}
                  </select>
                </div>
              </Field>
            </div>

            <ChipMulti label="Religion" options={RELIGIONS} selected={prefs.religions} onToggle={(v) => togglePref("religions", v)} />
            <ChipMulti label="Community" options={COMMUNITIES} selected={prefs.communities} onToggle={(v) => togglePref("communities", v)} />
            <ChipMulti label="Preferred cities" options={CITIES} selected={prefs.cities} onToggle={(v) => togglePref("cities", v)} />
            <ChipMulti label="Education" options={EDUCATION_LEVELS} selected={prefs.educationLevels} onToggle={(v) => togglePref("educationLevels", v)} />
            <ChipMulti label="Marital status" options={MARITAL_STATUSES} selected={prefs.maritalStatuses} onToggle={(v) => togglePref("maritalStatuses", v)} />
            <ChipMulti label="Diet" options={DIETS} selected={prefs.diets} onToggle={(v) => togglePref("diets", v)} />
            <p className="text-xs text-ink-soft">Leave everything unchecked for “no preference”.</p>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <SectionTitle title="Review & submit" sub="Give it one last look before it goes to our moderators." />
            <div className="flex items-center gap-4 rounded-xl bg-parchment/60 p-4">
              <Avatar name={form.name || "?"} size={64} premium={existing?.premium} />
              <div>
                <p className="font-display text-lg font-bold">{form.name}</p>
                <p className="text-sm text-ink-soft">
                  {age ? `${age} yrs` : "—"} · {form.height ? fmtHeight(Number(form.height)) : "—"} ·{" "}
                  {form.occupation || "—"} · {form.city || "—"}
                </p>
                <p className="text-xs text-ink-soft">
                  {form.religion} · {form.community} · {form.maritalStatus}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Summary label="About" value={form.about || "—"} />
              <Summary label="Seeking" value={`${prefs.ageMin}–${prefs.ageMax} yrs, ${fmtHeight(prefs.heightMin)}–${fmtHeight(prefs.heightMax)}`} />
              <Summary
                label="Partner preferences"
                value={[
                  prefs.religions.length ? prefs.religions.join(", ") : null,
                  prefs.communities.length ? prefs.communities.join(", ") : null,
                  prefs.cities.length ? prefs.cities.join(", ") : "Any city",
                ]
                  .filter(Boolean)
                  .join(" · ") || "Open to all"}
              />
              <Summary
                label="Contact"
                value={form.phone || "No phone added"}
              />
            </div>

            <div className="rounded-xl border border-gold/40 bg-parchment/50 p-4 text-xs leading-relaxed text-ink-soft">
              On submit, your profile goes to our moderation queue. Approved
              profiles appear in search — usually within a few hours.
            </div>
          </div>
        )}

        {error && (
          <p className="mt-5 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">
            {error}
          </p>
        )}

        {/* nav */}
        <div className="mt-7 flex items-center justify-between gap-3 border-t border-ink/8 pt-5">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={back}
            disabled={step === 0 || busy}
          >
            ← Back
          </button>
          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={next}>
              Continue →
            </button>
          ) : (
            <button type="button" className="btn btn-gold" onClick={submit} disabled={busy || saved}>
              {busy || saved ? "Saving…" : existing ? "Save changes" : "Submit for review"}
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-ink-soft">
        Need help?{" "}
        <Link href="/dashboard" className="link-underline text-maroon">
          Back to dashboard
        </Link>
      </p>
    </div>
  );
}

/* ── small building blocks ─────────────────────────────────────────── */

function SectionTitle({ title, sub }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <p className="mt-0.5 text-sm text-ink-soft">{sub}</p>
      <div className="divider-gold mt-3" />
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

function ChipMulti({ label, options, selected, onToggle }) {
  return (
    <div>
      <p className="label">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              onClick={() => onToggle(o)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                on
                  ? "border-maroon bg-maroon text-cream"
                  : "border-ink/12 bg-white text-ink-soft hover:border-maroon/40"
              }`}
            >
              {on ? "✓ " : ""}
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Summary({ label, value }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-3.5">
      <p className="text-[11px] font-bold uppercase tracking-wider text-gold">{label}</p>
      <p className="mt-1 line-clamp-4 text-sm text-ink-soft">{value}</p>
    </div>
  );
}
