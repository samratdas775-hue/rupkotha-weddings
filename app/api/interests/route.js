import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireUserApi } from "@/lib/auth";

/**
 * POST /api/interests { targetId, message? } — send an interest.
 * GET  /api/interests?box=sent|received — list the caller's interests.
 */
export async function GET(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const myProfile = ctx.user.profileId;
  if (!myProfile) return NextResponse.json({ items: [] });

  const url = new URL(request.url);
  const box = url.searchParams.get("box") ?? "received";

  const items = db
    .filter(
      "interests",
      (i) =>
        (box === "sent" ? i.fromProfileId === myProfile : i.toProfileId === myProfile)
    )
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .map((i) => {
      const from = db.findById("profiles", i.fromProfileId);
      const to = db.findById("profiles", i.toProfileId);
      return {
        ...i,
        from: from ? { id: from.id, name: from.name, gender: from.gender, dob: from.dob, city: from.city, avatarHue: from.avatarHue, premium: from.premium } : null,
        to: to ? { id: to.id, name: to.name, gender: to.gender, dob: to.dob, city: to.city, avatarHue: to.avatarHue, premium: to.premium } : null,
      };
    });

  return NextResponse.json({ items });
}

export async function POST(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const myProfile = ctx.user.profileId;
  if (!myProfile) {
    return NextResponse.json(
      { error: "Create your profile before sending interests" },
      { status: 400 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const targetId = String(body.targetId ?? "");
  const target = db.findById("profiles", targetId);

  if (!target || target.status !== "approved") {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }
  if (target.id === myProfile) {
    return NextResponse.json({ error: "You cannot send an interest to yourself" }, { status: 400 });
  }

  const already = db.findOne(
    "interests",
    (i) =>
      (i.fromProfileId === myProfile && i.toProfileId === targetId) ||
      (i.fromProfileId === targetId && i.toProfileId === myProfile)
  );
  if (already) {
    return NextResponse.json(
      { error: "An interest already exists between these profiles" },
      { status: 409 }
    );
  }

  const interest = db.insert(
    "interests",
    {
      fromProfileId: myProfile,
      toProfileId: targetId,
      message: String(body.message ?? "").trim().slice(0, 500),
      status: "pending",
      createdAt: new Date().toISOString(),
      respondedAt: null,
    },
    "i"
  );

  return NextResponse.json({ ok: true, interest });
}
