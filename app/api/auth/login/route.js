import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { verifyPassword, createSession } from "@/lib/auth";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");

  const user = db.findOne("users", (u) => u.email === email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "Email or password is incorrect" }, { status: 401 });
  }
  if (user.active === false) {
    return NextResponse.json({ error: "This account has been deactivated" }, { status: 403 });
  }

  await createSession(user.id);

  return NextResponse.json({
    ok: true,
    user: { id: user.id, email: user.email, name: user.name ?? null, role: user.role },
  });
}
