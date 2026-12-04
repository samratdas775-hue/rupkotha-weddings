import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import * as db from "@/lib/db";
import { ageFromDob, fmtDate, fmtHeight } from "@/lib/format";
import Avatar from "@/components/Avatar";
import ModerateButtons from "@/components/ModerateButtons";
import ReportActions from "@/components/ReportActions";
import Ornament from "@/components/Ornament";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminPage({ searchParams }) {
  const { user: admin } = await requireAdmin();
  const sp = (await searchParams) ?? {};
  const filter = ["pending", "approved", "rejected"].includes(sp.status)
    ? sp.status
    : null;

  const profiles = db.all("profiles");
  const users = db.all("users");
  const interests = db.all("interests");
  const openReports = db
    .filter("reports", (r) => r.status === "open")
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  const counts = {
    total: profiles.length,
    pending: profiles.filter((p) => p.status === "pending").length,
    approved: profiles.filter((p) => p.status === "approved").length,
    rejected: profiles.filter((p) => p.status === "rejected").length,
    premium: profiles.filter((p) => p.premium).length,
    users: users.length,
    interests: interests.length,
    accepted: interests.filter((i) => i.status === "accepted").length,
  };

  const pending = profiles
    .filter((p) => p.status === "pending")
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  const listed = (filter ? profiles.filter((p) => p.status === filter) : profiles)
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  const stats = [
    { label: "Pending review", value: counts.pending, tone: "text-maroon" },
    { label: "Live profiles", value: counts.approved, tone: "text-sage" },
    { label: "Rejected", value: counts.rejected, tone: "text-red-600" },
    { label: "Total members", value: counts.users, tone: "text-ink" },
    { label: "Interests", value: counts.interests, tone: "text-gold" },
    { label: "Accepted", value: counts.accepted, tone: "text-sage" },
  ];

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-kicker">Moderation console</span>
          <h1 className="mt-2 font-display text-3xl font-bold">Admin dashboard</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Signed in as {admin.email}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/browse" className="btn btn-ghost btn-sm">
            View site
          </Link>
          <Link href="/wizard" className="btn btn-outline btn-sm">
            New profile
          </Link>
        </div>
      </div>

      {/* stats */}
      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="card p-4 text-center">
            <p className={`font-display text-3xl font-bold ${s.tone}`}>{s.value}</p>
            <p className="mt-0.5 text-xs font-semibold text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>

      {/* pending queue */}
      <section className="mt-10">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-2xl font-bold">Awaiting approval</h2>
          <span className="badge badge-pending">{counts.pending}</span>
          <Ornament className="flex-1" />
        </div>

        {pending.length === 0 ? (
          <div className="card mt-4 grid place-items-center px-6 py-10 text-center">
            <span className="text-3xl">🎉</span>
            <p className="mt-2 font-display text-lg font-bold">Queue is clear</p>
            <p className="text-sm text-ink-soft">Every submitted profile has been reviewed.</p>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {pending.map((p) => (
              <div key={p.id} className="card p-5">
                <div className="flex items-start gap-4">
                  <Avatar name={p.name} hue={p.avatarHue} photo={p.photo} size={54} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/profile/${p.id}`} className="font-display text-lg font-bold hover:text-maroon">
                        {p.name}
                      </Link>
                      <span className="badge badge-pending">pending</span>
                    </div>
                    <p className="text-xs text-ink-soft">
                      {p.gender === "female" ? "Bride" : "Groom"} · {ageFromDob(p.dob)} yrs ·{" "}
                      {fmtHeight(p.height)} · {p.city || "—"} · {p.community}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-soft">
                      {p.occupation} · {p.education} · submitted {fmtDate(p.createdAt)}
                    </p>
                    <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{p.about}</p>
                    <p className="mt-1 text-xs text-ink-soft">📧 {p.email}</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end border-t border-ink/8 pt-3">
                  <ModerateButtons profileId={p.id} status={p.status} premium={!!p.premium} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* open reports */}
      {openReports.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-bold">Open reports</h2>
            <span className="badge badge-rejected">{openReports.length}</span>
            <Ornament className="flex-1" />
          </div>
          <div className="mt-4 space-y-3">
            {openReports.map((r) => {
              const target = db.findById("profiles", r.profileId);
              const reporter = db.findById("profiles", r.reporterProfileId);
              if (!target) return null;
              return (
                <div key={r.id} className="card flex flex-wrap items-start gap-4 p-4">
                  <Avatar name={target.name} hue={target.avatarHue} photo={target.photo} size={44} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/profile/${target.id}`} className="font-semibold hover:text-maroon">
                        {target.name}
                      </Link>
                      <span className="badge badge-rejected">{r.reason}</span>
                      <span
                        className={`badge ${
                          target.status === "approved"
                            ? "badge-verified"
                            : target.status === "pending"
                              ? "badge-pending"
                              : "badge-rejected"
                        }`}
                      >
                        profile: {target.status}
                      </span>
                    </div>
                    {r.details && (
                      <p className="mt-1.5 text-sm italic text-ink-soft">“{r.details}”</p>
                    )}
                    <p className="mt-1 text-xs text-ink-soft">
                      Reported by {reporter?.name ?? "unknown"} · {fmtDate(r.createdAt)}
                    </p>
                  </div>
                  <ReportActions reportId={r.id} />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* all profiles */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-2xl font-bold">All profiles</h2>
          <div className="flex gap-1.5">
            <Link href="/admin" className={`tab !px-3 !py-1.5 ${!filter ? "tab-active" : ""}`}>
              All
            </Link>
            {["pending", "approved", "rejected"].map((s) => (
              <Link
                key={s}
                href={`/admin?status=${s}`}
                className={`tab !px-3 !py-1.5 ${filter === s ? "tab-active" : ""}`}
              >
                {s}
              </Link>
            ))}
          </div>
          <span className="text-sm text-ink-soft">{listed.length} shown</span>
        </div>

        <div className="card mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-ink/10 bg-parchment/50 text-left text-xs uppercase tracking-wider text-ink-soft">
                <th className="px-4 py-3">Profile</th>
                <th className="px-4 py-3">Details</th>
                <th className="px-4 py-3">Community</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listed.map((p) => (
                <tr key={p.id} className="border-b border-ink/6 last:border-0 hover:bg-parchment/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={p.name} hue={p.avatarHue} photo={p.photo} size={36} premium={p.premium} />
                      <div>
                        <Link href={`/profile/${p.id}`} className="font-semibold hover:text-maroon">
                          {p.name}
                        </Link>
                        <p className="text-xs text-ink-soft">{p.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-soft">
                    {ageFromDob(p.dob)} yrs · {fmtHeight(p.height)}
                    <br />
                    {p.occupation} · {p.city || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-soft">
                    {p.religion}
                    <br />
                    {p.community}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`badge ${
                        p.status === "approved"
                          ? "badge-verified"
                          : p.status === "pending"
                            ? "badge-pending"
                            : "badge-rejected"
                      }`}
                    >
                      {p.status}
                    </span>
                    {p.premium && <span className="badge badge-premium ml-1">★</span>}
                  </td>
                  <td className="px-4 py-3">
                    <ModerateButtons
                      profileId={p.id}
                      status={p.status}
                      premium={!!p.premium}
                      compact
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
