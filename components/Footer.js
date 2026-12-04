import Link from "next/link";
import Ornament from "./Ornament";

export default function Footer({ t }) {
  const f = t?.footer ?? {};
  const n = t?.nav ?? {};

  const explore = [
    { href: "/browse", label: f.browse || "Browse profiles" },
    { href: "/matches", label: n.matches || "Your matches" },
    { href: "/interests", label: n.interests || "Interests" },
    { href: "/dashboard", label: n.dashboard || "Dashboard" },
  ];
  const members = [
    { href: "/register", label: f.register || "Register free" },
    { href: "/login", label: f.login || "Log in" },
    { href: "/wizard", label: f.createProfile || "Create profile" },
    { href: "/premium", label: `★ ${f.premium || "Premium"}` },
  ];
  const safety = f.safetyItems ?? [
    "Profiles moderated by humans",
    "Contact details stay private",
    "Report suspicious accounts",
    "We never sell your data",
  ];

  return (
    <footer className="mt-16 bg-maroon-dark text-cream/85">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="26" cy="36" r="14" fill="none" stroke="#e9cf78" strokeWidth="4" />
                <circle cx="38" cy="36" r="14" fill="none" stroke="#fdf9f3" strokeWidth="4" />
              </svg>
              <span className="font-display text-xl font-bold text-cream">Rupkotha</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
              {f.tagline ||
                "A trusted matchmaking home for Bengali & South Asian families — where every love story begins as a রূপকথা."}
            </p>
            <p className="mt-4 text-xs text-cream/50">
              {f.locations || "Kolkata · Dhaka · Siliguri · Everywhere Bengalis bloom"}
            </p>
          </div>

          <FooterCol title={f.explore || "Explore"} links={explore} />
          <FooterCol title={f.members || "Members"} links={members} />
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.18em] text-gold-light">
              {f.safety || "Safety first"}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-cream/70">
              {safety.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <Ornament className="mt-10 w-full" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-cream/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Rupkotha Weddings ·{" "}
            {f.rights || "Made with love, lots of চা & one too many মিষ্টি."}
          </p>
          <p className="flex gap-4">
            <Link href="/browse" className="hover:text-gold-light">
              {f.browse || "Browse"}
            </Link>
            <Link href="/register" className="hover:text-gold-light">
              {f.joinFree || "Join free"}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="text-sm font-bold uppercase tracking-[0.18em] text-gold-light">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-cream/70 transition hover:text-cream">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
