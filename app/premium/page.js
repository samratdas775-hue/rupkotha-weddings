import Link from "next/link";
import { getCurrentContext } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import PremiumButton from "@/components/PremiumButton";
import Ornament from "@/components/Ornament";

export const metadata = {
  title: "Premium Membership",
  description: "Upgrade your Rupkotha Weddings profile for priority visibility and premium badges.",
};

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    blurb: "Everything you need to start.",
    features: [
      "Create a full matrimonial profile",
      "Browse & search all profiles",
      "Send and receive interests",
      "Compatibility scores",
      "Shortlists & partner preferences",
    ],
    cta: null,
  },
  {
    id: "gold",
    name: "Premium Gold",
    price: "₹499",
    period: "per 3 months",
    blurb: "Be seen first by the right families.",
    popular: true,
    features: [
      "Everything in Free",
      "★ Premium badge on your profile",
      "Priority placement in search results",
      "Highlighted profile card",
      "Stand out in match suggestions",
      "Priority moderation queue",
    ],
    cta: "Upgrade to Gold",
  },
  {
    id: "family",
    name: "Family Plan",
    price: "₹999",
    period: "per 6 months",
    blurb: "For families searching together.",
    features: [
      "Everything in Premium Gold",
      "Up to 3 family member logins",
      "Shared shortlist & notes",
      "Dedicated matchmaker assistance",
      "Phone support in বাংলা & English",
    ],
    cta: "Choose Family Plan",
  },
];

export default async function PremiumPage() {
  const { user, profile } = await getCurrentContext();
  const isPremium = !!profile?.premium;

  return (
    <div className="container-page py-12">
      <div className="text-center">
        <span className="section-kicker">Stand out from the crowd</span>
        <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
          Rupkotha Premium
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          Free will always work — premium simply puts your profile in front of
          more of the right people, faster.
        </p>
        <Ornament className="mt-5 justify-center" />
      </div>

      {/* active membership */}
      {isPremium && (
        <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-gold/50 bg-parchment/60 p-6 text-center">
          <p className="text-3xl">★</p>
          <p className="mt-1 font-display text-xl font-bold">
            Your profile is Premium{profile.premiumPlan === "family" ? " (Family Plan)" : " Gold"}
          </p>
          {profile.premiumSince && (
            <p className="mt-1 text-sm text-ink-soft">
              Active since {fmtDate(profile.premiumSince)}
            </p>
          )}
        </div>
      )}

      {/* plans */}
      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const highlighted = plan.popular;
          return (
            <div
              key={plan.id}
              className={`card relative flex flex-col p-7 ${
                highlighted ? "border-2 border-maroon shadow-pop lg:-mt-4 lg:mb-4" : ""
              }`}
            >
              {highlighted && (
                <span className="badge badge-premium absolute -top-3 left-1/2 -translate-x-1/2">
                  Most popular
                </span>
              )}
              <h2 className="font-display text-xl font-bold">{plan.name}</h2>
              <p className="mt-1 text-sm text-ink-soft">{plan.blurb}</p>
              <p className="mt-4">
                <span className="font-display text-4xl font-bold text-maroon">
                  {plan.price}
                </span>
                <span className="ml-1.5 text-sm text-ink-soft">{plan.period}</span>
              </p>
              <div className="divider-gold my-5" />
              <ul className="flex-1 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 text-sage">✓</span>
                    <span className="text-ink-soft">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                {plan.id === "free" ? (
                  user ? (
                    <Link href="/dashboard" className="btn btn-outline w-full">
                      Your current plan
                    </Link>
                  ) : (
                    <Link href="/register" className="btn btn-outline w-full">
                      Start free
                    </Link>
                  )
                ) : user && profile ? (
                  isPremium ? (
                    <div className="text-center text-sm text-ink-soft">
                      Included in your membership ✓
                    </div>
                  ) : (
                    <PremiumButton plan={plan.id} className="w-full" />
                  )
                ) : (
                  <Link
                    href={user ? "/wizard" : "/register"}
                    className={`btn w-full ${highlighted ? "btn-primary" : "btn-outline"}`}
                  >
                    {user ? "Create a profile first" : `${plan.cta} — register first`}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* demo note + manage */}
      <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-ink/20 bg-parchment/40 p-5 text-center">
        <p className="text-sm font-semibold">🧪 Demo checkout</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-soft">
          No real payment is processed. Upgrading instantly marks your profile
          as premium — exactly the state a paid member would land in. Admins can
          also toggle premium from the moderation console.
        </p>
        {user && profile && isPremium && (
          <div className="mt-4 flex justify-center">
            <PremiumButton premium plan={profile.premiumPlan ?? "gold"} />
          </div>
        )}
      </div>
    </div>
  );
}
