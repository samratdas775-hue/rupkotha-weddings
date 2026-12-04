import { NextResponse } from "next/server";
import { LOCALE_COOKIE, isSupported } from "@/lib/i18n";

/**
 * GET /api/lang?lang=bn&back=/browse — switch UI language and return.
 */
export async function GET(request) {
  const url = new URL(request.url);
  const lang = url.searchParams.get("lang");
  const back = url.searchParams.get("back") ?? "/";

  const cookie = isSupported(lang) ? lang : "en";
  const target = back.startsWith("/") && !back.startsWith("//") ? back : "/";

  const res = NextResponse.redirect(new URL(target, request.url), 303);
  res.cookies.set(LOCALE_COOKIE, cookie, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return res;
}
