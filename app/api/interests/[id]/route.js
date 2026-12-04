import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireUserApi } from "@/lib/auth";

/**
 * POST /api/interests/[id] { action: "accept" | "decline" } — receiver responds.
 * DELETE /api/interests/[id] — sender cancels a pending interest.
 */
export async function POST(request, { params }) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const { id } = await params;
  const interest = db.findById("interests", id);
  if (!interest) return NextResponse.json({ error: "Interest not found" }, { status: 404 });

  const myProfile = ctx.user.profileId;
  if (!myProfile || interest.toProfileId !== myProfile) {
    return NextResponse.json({ error: "Only the receiver can respond" }, { status: 403 });
  }
  if (interest.status !== "pending") {
    return NextResponse.json({ error: "This interest was already responded to" }, { status: 409 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {}
  const action = body.action;
  if (!["accept", "decline"].includes(action)) {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  const updated = db.update("interests", id, {
    status: action === "accept" ? "accepted" : "declined",
    respondedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, interest: updated });
}

export async function DELETE(request, { params }) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const { id } = await params;
  const interest = db.findById("interests", id);
  if (!interest) return NextResponse.json({ error: "Interest not found" }, { status: 404 });

  const myProfile = ctx.user.profileId;
  if (!myProfile || interest.fromProfileId !== myProfile) {
    return NextResponse.json({ error: "Only the sender can cancel" }, { status: 403 });
  }
  if (interest.status !== "pending") {
    return NextResponse.json({ error: "Only pending interests can be cancelled" }, { status: 409 });
  }

  db.remove("interests", (i) => i.id === id);
  return NextResponse.json({ ok: true });
}
