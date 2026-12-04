"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Ornament from "@/components/Ornament";
import { useLang } from "@/components/LangProvider";

export default function RegisterPage() {
  const router = useRouter();
  const { t } = useLang();
  const a = t?.auth ?? {};
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }
      router.push("/wizard?welcome=1");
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
            <span className="section-kicker">{a.regKicker || "Free forever"}</span>
            <h1 className="mt-2 font-display text-3xl font-bold">
              {a.regTitle || "Start your রূপকথা"}
            </h1>
            <p className="mt-2 text-sm text-ink-soft">
              {a.regSub || "Create an account, then build your matrimonial profile in a few guided steps."}
            </p>
            <Ornament className="mt-4 justify-center" width={120} />
          </div>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div>
              <label className="label" htmlFor="name">{a.fullName || "Full name"}</label>
              <input
                id="name"
                className="input"
                placeholder="e.g. Ananya Sen"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                autoComplete="name"
              />
            </div>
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
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  className="input"
                  placeholder="min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
              </div>
              <div>
                <label className="label" htmlFor="confirm">{a.confirmPassword || "Confirm"}</label>
                <input
                  id="confirm"
                  type="password"
                  className="input"
                  placeholder="Repeat password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary w-full btn-lg" disabled={busy}>
              {busy ? a.registering || "Creating account…" : a.registerBtn || "Register & build my profile"}
            </button>
            <p className="text-center text-[11px] leading-relaxed text-ink-soft">
              {a.terms || "By registering you agree to keep conversations respectful. Profiles are reviewed before going live."}
            </p>
          </form>

          <p className="mt-5 text-center text-sm text-ink-soft">
            {a.haveAccount || "Already a member?"}{" "}
            <Link href="/login" className="link-underline font-semibold text-maroon">
              {a.loginLink || "Log in"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
