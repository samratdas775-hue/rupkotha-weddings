import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireUserApi } from "@/lib/auth";

/** POST { targetId } — add to shortlist. DELETE { targetId } — remove. */
export async function POST(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const myProfile = ctx.user.profileId;
  if (!myProfile) {
    return NextResponse.json({ error: "Create your profile first" }, { status: 400 });
  }

  const { targetId } = await request.json().catch(() => ({}));
  const target = db.findById("profiles", String(targetId ?? ""));
  if (!target || target.status !== "approved") {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }
  if (target.id === myProfile) {
    return NextResponse.json({ error: "You cannot shortlist yourself" }, { status: 400 });
  }

  const existing = db.findOne(
    "shortlists",
    (s) => s.profileId === myProfile && s.targetProfileId === targetId
  );
  if (existing) {
    return NextResponse.json({ shortlisted: true });
  }

  db.insert(
    "shortlists",
    { profileId: myProfile, targetProfileId: targetId, createdAt: new Date().toISOString() },
    "s"
  );
  return NextResponse.json({ shortlisted: true });
}

export async function DELETE(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const myProfile = ctx.user.profileId;
  const { targetId } = await request.json().catch(() => ({}));
  db.remove(
    "shortlists",
    (s) => s.profileId === myProfile && s.targetProfileId === String(targetId ?? "")
  );
  return NextResponse.json({ shortlisted: false });
}
