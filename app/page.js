import Link from "next/link";
import Ornament from "@/components/Ornament";
import Avatar from "@/components/Avatar";
import { getLang, getT } from "@/lib/i18n";

const STORIES = [
  {
    names: "Ananya & Arjun",
    hue: 348,
    text: "We matched at 92% and met over adda at a Kolkata café. Our wedding was exactly the raat jhora rong we dreamed of.",
    meta: "Married in Dec 2025 · Kolkata → Bengaluru",
  },
  {
    names: "Rupsha & Tanmoy",
    hue: 145,
    text: "My mother shortlisted him first, but we spoke for six hours on the first call. Rupkotha made the introduction easy.",
    meta: "Married in Mar 2026 · Siliguri",
  },
  {
    names: "Nabila & Farhan",
    hue: 210,
    text: "As a lawyer I was skeptical of matrimony sites. The verified badge and real messages changed my mind entirely.",
    meta: "Engaged Jun 2026 · Kolkata",
  },
];

export default async function HomePage() {
  const t = await getT();
  const lang = await getLang();
  const hero = t.hero;
  const how = t.how;
  const features = t.features;
  const stories = t.stories;
  const cta = t.cta;

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-maroon-dark text-cream">
        <div className="bg-motif-dark absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #c9a227, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div>
            <span className="section-kicker text-gold-light">{hero.kicker}</span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-cream sm:text-5xl md:text-6xl">
              {hero.titleLead}{" "}
              <em className="bengali not-italic text-gold-light">{hero.titleWord}</em>
              {hero.titleTail ? ` ${hero.titleTail}` : ""}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg">
              {hero.sub}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/register" className="btn btn-gold btn-lg">
                {hero.cta1}
              </Link>
              <Link
                href={`/api/viewer?gender=female&back=${encodeURIComponent("/browse")}`}
                className="btn btn-lg border border-cream/35 text-cream hover:bg-cream/10"
              >
                👰 {hero.asBride}
              </Link>
              <Link
                href={`/api/viewer?gender=male&back=${encodeURIComponent("/browse")}`}
                className="btn btn-lg border border-cream/35 text-cream hover:bg-cream/10"
              >
                🤵 {hero.asGroom}
              </Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-cream/15 pt-6">
              {hero.stats.map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl font-bold text-gold-light">{v}</p>
                  <p className="text-xs uppercase tracking-wider text-cream/55">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* decorative profile previews */}
          <div className="relative hidden md:block" aria-hidden="true">
            <div className="absolute left-6 top-4 w-64 rotate-[-5deg] rounded-2xl bg-cream p-4 shadow-pop">
              <div className="flex items-center gap-3">
                <Avatar name="Ananya Sen" hue={348} size={46} premium />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Ananya, 28</p>
                  <p className="text-[11px] text-ink-soft">Software Engineer · Kolkata</p>
                </div>
              </div>
              <div className="mt-3 flex gap-1.5">
                <span className="chip !text-[10px]">Brahmin</span>
                <span className="chip !text-[10px]">M.Tech</span>
                <span className="chip !text-[10px]">Vegetarian</span>
              </div>
            </div>
            <div className="absolute right-2 top-40 w-64 rotate-[4deg] rounded-2xl bg-cream p-4 shadow-pop">
              <div className="flex items-center gap-3">
                <Avatar name="Arjun Banerjee" hue={225} size={46} premium />
                <div>
                  <p className="font-display text-sm font-bold text-ink">Arjun, 30</p>
                  <p className="text-[11px] text-ink-soft">Google · Bengaluru</p>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between rounded-lg bg-sage-light px-2.5 py-1.5">
                <span className="text-[11px] font-bold text-sage">{hero.matchLabel}</span>
                <span className="text-[10px] text-sage/80">IIT Kharagpur</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-16 w-60 rotate-[-2deg] rounded-2xl bg-gold p-4 shadow-pop">
              <p className="font-display text-sm font-bold text-ink">💌 {hero.card1}</p>
              <p className="mt-1 text-[11px] text-ink/70">{hero.card1sub}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ────────────────────────────────────────────── */}
      <section className="container-page py-16 md:py-24">
        <div className="text-center">
          <span className="section-kicker">{how.kicker}</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">{how.title}</h2>
          <Ornament className="mt-5 justify-center" />
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {how.steps.map((s, i) => (
            <div key={s.title} className="card p-7">
              <span className="font-display text-4xl font-bold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────── */}
      <section className="bg-parchment/70 py-16 md:py-24">
        <div className="container-page">
          <div className="text-center">
            <span className="section-kicker">{features.kicker}</span>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              {features.title}
            </h2>
            <Ornament className="mt-5 justify-center" />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.items.map(([icon, title, body]) => (
              <div key={title} className="card card-hover p-6">
                <span className="text-2xl">{icon}</span>
                <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stories ─────────────────────────────────────────────────── */}
      <section className="container-page py-16 md:py-24">
        <div className="text-center">
          <span className="section-kicker">{stories.kicker}</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">{stories.title}</h2>
          <Ornament className="mt-5 justify-center" />
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STORIES.map((s) => (
            <figure key={s.names} className="card flex flex-col p-6">
              <div className="flex items-center gap-3">
                <Avatar name={s.names} hue={s.hue} size={48} />
                <figcaption>
                  <p className="font-display font-bold">{s.names}</p>
                  <p className="text-xs text-ink-soft">{s.meta}</p>
                </figcaption>
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft italic">
                “{s.text}”
              </blockquote>
              <div className="mt-4 text-gold" aria-label="5 stars">
                ★★★★★
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-maroon text-cream">
        <div className="bg-motif-dark absolute inset-0" aria-hidden="true" />
        <div className="container-page relative py-16 text-center md:py-20">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-cream/80">{cta.sub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="btn btn-gold btn-lg">
              {cta.primary}
            </Link>
            <Link
              href="/login"
              className="btn btn-lg border border-cream/40 text-cream hover:bg-cream/10"
            >
              {cta.secondary}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
