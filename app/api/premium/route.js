import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireUserApi } from "@/lib/auth";

/**
 * POST /api/premium { action: "upgrade" | "cancel" }
 * Demo checkout — no real payment processor is wired up.
 */
export async function POST(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const myProfile = ctx.user.profileId;
  if (!myProfile) {
    return NextResponse.json({ error: "Create your profile first" }, { status: 400 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {}

  const profile = db.findById("profiles", myProfile);
  if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

  if (body.action === "upgrade") {
    const updated = db.update("profiles", myProfile, {
      premium: true,
      premiumSince: new Date().toISOString(),
      premiumPlan: body.plan === "family" ? "family" : "gold",
    });
    return NextResponse.json({ ok: true, premium: updated.premium, plan: updated.premiumPlan });
  }

  if (body.action === "cancel") {
    const updated = db.update("profiles", myProfile, {
      premium: false,
      premiumSince: null,
      premiumPlan: null,
    });
    return NextResponse.json({ ok: true, premium: updated.premium });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
