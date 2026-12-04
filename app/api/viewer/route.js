import { NextResponse } from "next/server";
import { VIEWER_COOKIE } from "@/lib/viewer";

const setCookie = (res, gender) =>
  res.cookies.set(VIEWER_COOKIE, gender, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

/**
 * GET  /api/viewer?gender=female&back=/browse  — choose + redirect (landing CTAs)
 * POST /api/viewer { gender }                   — choose (JSON)
 */
export async function GET(request) {
  const url = new URL(request.url);
  const gender = url.searchParams.get("gender");
  const back = url.searchParams.get("back") ?? "/browse";
  const target = back.startsWith("/") && !back.startsWith("//") ? back : "/browse";

  if (gender !== "female" && gender !== "male") {
    return NextResponse.redirect(new URL("/browse", request.url), 303);
  }

  const res = NextResponse.redirect(new URL(target, request.url), 303);
  setCookie(res, gender);
  return res;
}

export async function POST(request) {
  let body = {};
  try {
    body = await request.json();
  } catch {}
  if (body.gender !== "female" && body.gender !== "male") {
    return NextResponse.json({ error: "Choose bride or groom" }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true, gender: body.gender });
  setCookie(res, body.gender);
  return res;
}
