import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireUserApi } from "@/lib/auth";
import { queryProfiles } from "@/lib/query";
import { sanitizeProfile } from "@/lib/profileView";
import { ageFromDob } from "@/lib/format";

/**
 * GET  /api/profiles — public search with filters (see lib/query.js).
 * POST /api/profiles — create or update the caller's matrimonial profile.
 */
export async function GET(request) {
  const url = new URL(request.url);
  const params = Object.fromEntries(url.searchParams.entries());
  const { items, total, page, pages } = queryProfiles(params);
  return NextResponse.json({
    total,
    page,
    pages,
    items: items.map(sanitizeProfile),
  });
}

export async function POST(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) {
    return NextResponse.json({ error: ctx.error }, { status: ctx.status });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const gender = body.gender;
  const dob = body.dob;

  if (name.length < 2) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }
  if (!["male", "female"].includes(gender)) {
    return NextResponse.json({ error: "Please select a gender" }, { status: 400 });
  }
  const age = ageFromDob(dob);
  if (!dob || age == null || age < 18 || age > 80) {
    return NextResponse.json(
      { error: "A valid date of birth (18+ years) is required" },
      { status: 400 }
    );
  }

  const existing = ctx.user.profileId ? db.findById("profiles", ctx.user.profileId) : null;

  const record = {
    name,
    gender,
    dob,
    seeking: body.seeking || (gender === "female" ? "male" : "female"),
    height: body.height ? Number(body.height) : null,
    maritalStatus: body.maritalStatus ?? "Never married",
    religion: body.religion ?? "",
    community: body.community ?? "",
    motherTongue: body.motherTongue ?? "Bengali",
    rashi: body.rashi ?? "",
    nakshatra: body.nakshatra ?? "",
    city: body.city ?? "",
    state: body.state ?? "",
    country: body.country ?? "India",
    education: body.education ?? "",
    educationDetail: String(body.educationDetail ?? "").trim(),
    occupation: body.occupation ?? "",
    income: body.income ?? "",
    company: String(body.company ?? "").trim(),
    diet: body.diet ?? "",
    familyType: body.familyType ?? "",
    familyValues: body.familyValues ?? "",
    familyStatus: body.familyStatus ?? "",
    about: String(body.about ?? "").trim(),
    expectations: String(body.expectations ?? "").trim(),
    phone: String(body.phone ?? "").trim(),
    avatarHue: body.avatarHue ?? null,
    partnerPrefs: body.partnerPrefs ?? null,
    email: ctx.user.email,
  };

  let profile;
  if (existing) {
    // Approved profiles stay approved on edit; rejected ones go back to review
    const keepStatus =
      existing.status === "rejected" ? "pending" : existing.status;
    profile = db.update("profiles", existing.id, {
      ...record,
      status: keepStatus,
      verified: keepStatus === "approved" ? !!existing.verified : false,
    });
  } else {
    profile = db.insert(
      "profiles",
      {
        ...record,
        userId: ctx.user.id,
        status: "pending",
        verified: false,
        premium: false,
        createdAt: new Date().toISOString(),
      },
      "p"
    );
    db.update("users", ctx.user.id, { profileId: profile.id, name });
  }

  return NextResponse.json({
    ok: true,
    profile: { id: profile.id, status: profile.status },
  });
}
