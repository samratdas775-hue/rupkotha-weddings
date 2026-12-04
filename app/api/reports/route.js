import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireUserApi } from "@/lib/auth";

const REASONS = [
  "Fake or duplicate profile",
  "Inappropriate content",
  "Suspicious / scam behaviour",
  "Already married",
  "Harassment",
  "Other",
];

/**
 * POST /api/reports { profileId, reason, details? } — flag a profile.
 * GET  — list reports about my profile (nice for transparency).
 */
export async function POST(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const reporterId = ctx.user.profileId;
  if (!reporterId) {
    return NextResponse.json({ error: "Create your profile first" }, { status: 400 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const target = db.findById("profiles", String(body.profileId ?? ""));
  if (!target || target.status === undefined) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }
  if (target.id === reporterId) {
    return NextResponse.json({ error: "You cannot report your own profile" }, { status: 400 });
  }

  const reason = String(body.reason ?? "").trim();
  if (!REASONS.includes(reason)) {
    return NextResponse.json({ error: "Please choose a reason" }, { status: 400 });
  }

  const duplicate = db.findOne(
    "reports",
    (r) =>
      r.reporterProfileId === reporterId &&
      r.profileId === target.id &&
      r.status === "open"
  );
  if (duplicate) {
    return NextResponse.json(
      { error: "You already have an open report for this profile" },
      { status: 409 }
    );
  }

  const report = db.insert(
    "reports",
    {
      reporterProfileId: reporterId,
      profileId: target.id,
      reason,
      details: String(body.details ?? "").trim().slice(0, 600),
      status: "open",
      createdAt: new Date().toISOString(),
      resolvedAt: null,
    },
    "r"
  );

  return NextResponse.json({ ok: true, report });
}

export async function GET() {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });
  const items = db.filter("reports", (r) => r.profileId === ctx.user.profileId);
  return NextResponse.json({ items });
}
