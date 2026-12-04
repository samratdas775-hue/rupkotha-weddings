import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

/** POST /api/admin/reports { reportId, action: "resolve" | "dismiss" } */
export async function POST(request) {
  const ctx = await requireAdminApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const report = db.findById("reports", String(body.reportId ?? ""));
  if (!report) return NextResponse.json({ error: "Report not found" }, { status: 404 });

  const action = body.action;
  if (!["resolve", "dismiss"].includes(action)) {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  const updated = db.update("reports", report.id, {
    status: action === "resolve" ? "resolved" : "dismissed",
    resolvedAt: new Date().toISOString(),
    resolvedBy: ctx.user.email,
  });

  return NextResponse.json({ ok: true, report: updated });
}
