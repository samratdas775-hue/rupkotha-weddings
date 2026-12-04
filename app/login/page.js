"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Ornament from "@/components/Ornament";
import { useLang } from "@/components/LangProvider";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLang();
  const a = t?.auth ?? {};
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="card p-7 sm:p-9">
          <div className="text-center">
            <span className="section-kicker">{a.welcomeBack || "Welcome back"}</span>
            <h1 className="mt-2 font-display text-3xl font-bold">
              {a.loginTitle || "Log in to Rupkotha"}
            </h1>
            <Ornament className="mt-4 justify-center" width={120} />
          </div>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div>
              <label className="label" htmlFor="email">{a.email || "Email address"}</label>
              <input
                id="email"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div>
              <label className="label" htmlFor="password">{a.password || "Password"}</label>
              <input
                id="password"
                type="password"
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary w-full btn-lg" disabled={busy}>
              {busy ? a.loggingIn || "Logging in…" : a.loginBtn || "Log in"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-ink-soft">
            {a.noAccount || "New here?"}{" "}
            <Link href="/register" className="link-underline font-semibold text-maroon">
              {a.createAccount || "Create your free profile"}
            </Link>
          </p>
        </div>

        {/* demo credentials */}
        <div className="mt-4 rounded-xl border border-dashed border-gold/60 bg-parchment/60 p-4 text-xs text-ink-soft">
          <p className="mb-1.5 font-bold uppercase tracking-wider text-gold">
            {a.demo || "Demo accounts"}
          </p>
          <ul className="space-y-1">
            <li>
              <b>{a.demoAdmin || "Admin"}:</b> admin@rupkotha.com · admin123
            </li>
            <li>
              <b>{a.demoBride || "Bride demo"}:</b> priyanka@example.com · demo123
            </li>
            <li>
              <b>{a.demoGroom || "Groom demo"}:</b> arjun@example.com · demo123
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
