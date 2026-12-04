import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

/**
 * POST /api/admin/moderate { profileId, action }
 * actions: approve | reject | premium-on | premium-off | verify
 */
export async function POST(request) {
  const ctx = await requireAdminApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const profile = db.findById("profiles", String(body.profileId ?? ""));
  if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

  const action = body.action;
  let patch = {};

  switch (action) {
    case "approve":
      patch = { status: "approved", verified: true };
      break;
    case "reject":
      patch = { status: "rejected", verified: false };
      break;
    case "premium-on":
      patch = { premium: true };
      break;
    case "premium-off":
      patch = { premium: false };
      break;
    case "verify":
      patch = { verified: true };
      break;
    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  const updated = db.update("profiles", profile.id, patch);
  return NextResponse.json({ ok: true, profile: updated });
}
