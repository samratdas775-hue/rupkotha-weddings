import Link from "next/link";
import { getCurrentContext } from "@/lib/auth";
import { queryProfiles } from "@/lib/query";
import { socialState } from "@/lib/social";
import { getT } from "@/lib/i18n";
import { getViewerGender, oppositeGender } from "@/lib/viewer";
import ProfileCard from "@/components/ProfileCard";
import BrowseFilters from "@/components/BrowseFilters";
import GenderChooser from "@/components/GenderChooser";

export const metadata = {
  title: "Browse Profiles",
  description:
    "Search verified Bengali matrimonial profiles by age, community, city, education and more.",
};

export default async function BrowsePage({ searchParams }) {
  const sp = (await searchParams) ?? {};
  const { user, profile: myProfile } = await getCurrentContext();
  const t = await getT();
  const b = t.browse;

  // Who's browsing: URL (from the landing CTAs) → saved cookie → own profile.
  const urlViewer = sp.viewer === "female" || sp.viewer === "male" ? sp.viewer : null;
  const viewerGender = urlViewer ?? (await getViewerGender()) ?? myProfile?.gender ?? null;

  // Show only the opposite gender unless an explicit filter was chosen.
  const effective = { ...sp };
  if (!effective.gender) {
    const opposite = oppositeGender(viewerGender);
    if (opposite) effective.gender = opposite;
  }

  const { items, total, page, pages } = queryProfiles(effective);
  const { interests, shortlisted } = socialState(myProfile?.id, items.map((p) => p.id));

  const hasFilters = ["q", "ageMin", "ageMax", "city", "community", "religion", "education", "maritalStatus", "diet"]
    .some((k) => sp[k]) || !!effective.gender;

  return (
    <div className="container-page py-10">
      {/* header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-kicker">{b.kicker}</span>
          <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            {b.title}
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            {total} {total === 1 ? b.countOne : b.countMany}
            {hasFilters ? b.filtered : ""}
          </p>
        </div>
        {!user && (
          <Link href="/register" className="btn btn-gold">
            {b.joinCta}
          </Link>
        )}
      </div>

      {/* gender-first chooser */}
      <div className="mt-8">
        <GenderChooser viewerGender={viewerGender} currentGender={effective.gender ?? null} />
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[270px_1fr]">
        {/* filters */}
        <aside>
          <BrowseFilters values={sp} resultCount={total} />
        </aside>

        {/* results */}
        <section>
          {items.length === 0 ? (
            <div className="card grid place-items-center px-6 py-16 text-center">
              <span className="text-4xl">🪷</span>
              <h2 className="mt-3 font-display text-xl font-bold">
                {b.emptyTitle}
              </h2>
              <p className="mt-1 max-w-sm text-sm text-ink-soft">
                {b.emptyBody}
              </p>
              <Link
                href="/browse"
                className="btn btn-outline mt-5"
              >
                {b.clear}
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((p) => {
                const it = interests[p.id];
                return (
                  <ProfileCard
                    key={p.id}
                    profile={p}
                    myProfileId={myProfile?.id ?? null}
                    loggedIn={!!user}
                    interestState={it?.status ?? "none"}
                    interestSent={it?.sent ?? false}
                    shortlisted={!!shortlisted[p.id]}
                  />
                );
              })}
            </div>
          )}

          {/* pagination */}
          {pages > 1 && (
            <nav className="mt-8 flex items-center justify-center gap-2">
              <PageLink sp={sp} page={page - 1} label="← Prev" disabled={page <= 1} />
              {Array.from({ length: pages }, (_, i) => i + 1)
                .filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 2)
                .map((n, idx, arr) => (
                  <span key={n} className="flex items-center gap-2">
                    {idx > 0 && arr[idx - 1] !== n - 1 && (
                      <span className="text-ink-soft">…</span>
                    )}
                    <PageLink sp={sp} page={n} active={n === page} />
                  </span>
                ))}
              <PageLink sp={sp} page={page + 1} label="Next →" disabled={page >= pages} />
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}

function PageLink({ sp, page, label, active = false, disabled = false }) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (v != null && v !== "" && k !== "page") params.set(k, String(v));
  }
  if (page > 1) params.set("page", String(page));
  const href = `/browse${params.toString() ? "?" + params.toString() : ""}`;

  if (disabled) {
    return (
      <span className="grid h-9 min-w-9 place-items-center rounded-full px-3 text-sm font-semibold text-ink-soft/40">
        {label ?? page}
      </span>
    );
  }
  return (
    <Link
      href={href}
      className={`grid h-9 min-w-9 place-items-center rounded-full px-3 text-sm font-semibold transition ${
        active
          ? "bg-maroon text-cream"
          : "border border-ink/12 bg-white text-ink-soft hover:border-maroon hover:text-maroon"
      }`}
    >
      {label ?? page}
    </Link>
  );
}
