import Link from "next/link";
import { requireUser } from "@/lib/auth";
import * as db from "@/lib/db";
import { ageFromDob, fmtDate } from "@/lib/format";
import Avatar from "@/components/Avatar";
import InterestRow from "@/components/InterestRow";
import Ornament from "@/components/Ornament";

export const metadata = {
  title: "Interests",
  description: "Send, receive and respond to interests on Rupkotha Weddings.",
};

export default async function InterestsPage({ searchParams }) {
  const { profile } = await requireUser();
  const sp = (await searchParams) ?? {};
  const tab = ["received", "sent", "accepted"].includes(sp.tab) ? sp.tab : "received";

  if (!profile) {
    return (
      <div className="container-page py-14">
        <div className="card mx-auto max-w-xl p-9 text-center">
          <span className="text-5xl">💌</span>
          <h1 className="mt-4 font-display text-2xl font-bold">Interests start with a profile</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Create your profile to send and receive interests.
          </p>
          <Link href="/wizard?welcome=1" className="btn btn-gold mt-6">
            Create your profile
          </Link>
        </div>
      </div>
    );
  }

  const myId = profile.id;
  const all = db
    .filter("interests", (i) => i.fromProfileId === myId || i.toProfileId === myId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  const received = all.filter((i) => i.toProfileId === myId);
  const sent = all.filter((i) => i.fromProfileId === myId);
  const accepted = all.filter((i) => i.status === "accepted");

  const counts = { received: received.length, sent: sent.length, accepted: accepted.length };
  const list = tab === "received" ? received : tab === "sent" ? sent : accepted;

  return (
    <div className="container-page max-w-3xl py-10">
      <div className="text-center">
        <span className="section-kicker">Connections</span>
        <h1 className="mt-2 font-display text-3xl font-bold">Your interests</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Respectful introductions, one message at a time. Contact details
          unlock the moment interest is mutual.
        </p>
        <Ornament className="mt-4 justify-center" width={140} />
      </div>

      {/* tabs */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Link href="/interests?tab=received" className={`tab ${tab === "received" ? "tab-active" : ""}`}>
          ✉ Received ({counts.received})
        </Link>
        <Link href="/interests?tab=sent" className={`tab ${tab === "sent" ? "tab-active" : ""}`}>
          🚀 Sent ({counts.sent})
        </Link>
        <Link href="/interests?tab=accepted" className={`tab ${tab === "accepted" ? "tab-active" : ""}`}>
          ✓ Accepted ({counts.accepted})
        </Link>
      </div>

      {/* list */}
      {list.length === 0 ? (
        <div className="card mt-8 px-6 py-12 text-center">
          <p className="font-display text-lg font-bold">
            {tab === "received"
              ? "No interests yet"
              : tab === "sent"
                ? "You haven't sent any interests"
                : "No accepted connections yet"}
          </p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-ink-soft">
            {tab === "received"
              ? "Freshen up your introduction and browse others — visibility brings interests."
              : tab === "sent"
                ? "Browse profiles and send your first interest. A kind message goes a long way."
                : "When someone accepts your interest (or you accept theirs), they'll appear here with contact details."}
          </p>
          <Link href="/browse" className="btn btn-primary mt-5">
            Browse profiles
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {list.map((interest) => {
            const counterId =
              interest.fromProfileId === myId ? interest.toProfileId : interest.fromProfileId;
            const counter = db.findById("profiles", counterId);
            if (!counter) return null;
            return (
              <InterestRow
                key={interest.id}
                interest={interest}
                counter={counter}
                iAmSender={interest.fromProfileId === myId}
                showContact={interest.status === "accepted"}
              />
            );
          })}
        </ul>
      )}
    </div>
  );
}
