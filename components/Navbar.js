"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar({ user, isAdmin, t, lang }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const n = t?.nav ?? {};
  const other = lang === "bn" ? "en" : "bn";
  const langLabel = lang === "bn" ? "EN" : "বাং";
  const langHref = `/api/lang?lang=${other}&back=${encodeURIComponent(pathname || "/")}`;

  async function signOut() {
    setBusy(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
      router.refresh();
    } finally {
      setBusy(false);
      setOpen(false);
    }
  }

  const LINKS = [
    { href: "/browse", label: n.browse || "Browse" },
    { href: "/matches", label: n.matches || "Matches", auth: true },
    { href: "/interests", label: n.interests || "Interests", auth: true },
    { href: "/dashboard", label: n.dashboard || "Dashboard", auth: true },
  ];
  const visible = LINKS.filter((l) => !l.auth || user);

  const langToggle = (
    <a
      href={langHref}
      className="grid h-8 min-w-8 place-items-center rounded-full border border-ink/15 px-2 text-xs font-bold text-ink-soft transition hover:border-maroon hover:text-maroon"
      title={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
    >
      {langLabel}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/92 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="26" cy="36" r="14" fill="none" stroke="#c9a227" strokeWidth="4" />
            <circle cx="38" cy="36" r="14" fill="none" stroke="#7b1e3c" strokeWidth="4" />
            <path
              d="M32 8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L32 21.8l-5.4 3.1 1-6.1-4.4-4.3 6.1-.9z"
              fill="#c9a227"
            />
          </svg>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.35rem] font-bold tracking-tight text-maroon">
              Rupkotha
            </span>
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gold">
              Weddings
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {visible.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            if (l.href === "/browse") {
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`ml-1 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[0.95rem] font-bold shadow-card transition ${
                    active
                      ? "bg-maroon-dark text-cream ring-2 ring-gold/60 ring-offset-2 ring-offset-cream"
                      : "bg-maroon text-cream hover:-translate-y-0.5 hover:bg-maroon-dark hover:shadow-pop"
                  }`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.8-3.8" />
                  </svg>
                  {l.label}
                </Link>
              );
            }
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-maroon text-cream"
                    : "text-ink-soft hover:bg-ink/6 hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/premium"
            className={`ml-1 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[0.95rem] font-bold text-ink shadow-card transition ${
              pathname.startsWith("/premium")
                ? "bg-gradient-to-br from-[#d4ad2e] to-[#a87c13] ring-2 ring-maroon/40 ring-offset-2 ring-offset-cream"
                : "bg-gradient-to-br from-[#e3bd48] to-[#c9a227] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-pop"
            }`}
          >
            <span className="text-[1.05rem] leading-none">★</span>
            {t?.footer?.premium || "Premium"}
          </Link>
          {isAdmin && (
            <Link
              href="/admin"
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                pathname.startsWith("/admin")
                  ? "bg-maroon text-cream"
                  : "text-ink-soft hover:bg-ink/6 hover:text-ink"
              }`}
            >
              {n.admin || "Admin"}
            </Link>
          )}
        </nav>

        {/* Desktop auth */}
        <div className="hidden items-center gap-2 lg:flex">
          {langToggle}
          {user ? (
            <>
              <Link href="/wizard" className="btn btn-gold btn-sm">
                {user.role === "admin" ? n.newProfile || "New Profile" : n.editProfile || "Edit Profile"}
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={signOut} disabled={busy}>
                {n.signOut || "Sign out"}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">
                {n.login || "Log in"}
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                {n.register || "Register Free"}
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-ink/10 bg-cream px-5 pb-5 pt-3 lg:hidden">
          <div className="mb-2 flex justify-end">{langToggle}</div>
          <nav className="flex flex-col gap-1">
            {visible.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={
                  l.href === "/browse"
                    ? `inline-flex items-center gap-2 rounded-xl px-4 py-3 text-base font-bold shadow-card ${
                        pathname === l.href ? "bg-maroon-dark text-cream" : "bg-maroon text-cream"
                      }`
                    : `rounded-lg px-3 py-2.5 text-sm font-medium ${
                        pathname === l.href ? "bg-maroon text-cream" : "text-ink-soft hover:bg-ink/6"
                      }`
                }
              >
                {l.href === "/browse" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.8-3.8" />
                  </svg>
                )}
                {l.label}
              </Link>
            ))}
            <Link
              href="/premium"
              onClick={() => setOpen(false)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-base font-bold text-ink shadow-card ${
                pathname.startsWith("/premium")
                  ? "bg-gradient-to-br from-[#d4ad2e] to-[#a87c13]"
                  : "bg-gradient-to-br from-[#e3bd48] to-[#c9a227]"
              }`}
            >
              <span className="text-lg leading-none">★</span>
              {t?.footer?.premium || "Premium"}
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-soft hover:bg-ink/6"
              >
                {n.admin || "Admin"}
              </Link>
            )}
          </nav>
          <div className="mt-3 flex gap-2 border-t border-ink/10 pt-3">
            {user ? (
              <>
                <Link href="/wizard" onClick={() => setOpen(false)} className="btn btn-gold btn-sm flex-1">
                  {n.editProfile || "Edit Profile"}
                </Link>
                <button className="btn btn-outline btn-sm flex-1" onClick={signOut} disabled={busy}>
                  {n.signOut || "Sign out"}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="btn btn-outline btn-sm flex-1">
                  {n.login || "Log in"}
                </Link>
                <Link href="/register" onClick={() => setOpen(false)} className="btn btn-primary btn-sm flex-1">
                  {n.register || "Register"}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
