import path from "node:path";
import { writeFile, mkdir, unlink } from "node:fs/promises";
import { NextResponse } from "next/server";
import * as db from "@/lib/db";
import { requireUserApi } from "@/lib/auth";

const UPLOAD_DIR =
  process.env.RUPKOTHA_DATA_DIR || path.join(process.cwd(), "data");
const PHOTO_DIR = path.join(UPLOAD_DIR, "uploads");
const MAX_BYTES = 2.5 * 1024 * 1024;

const TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

/**
 * POST /api/profiles/photo (multipart form: "photo") — upload a profile photo.
 * DELETE — remove the current photo.
 */
export async function POST(request) {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const myProfile = ctx.user.profileId;
  if (!myProfile) {
    return NextResponse.json({ error: "Create your profile first" }, { status: 400 });
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = form.get("photo");
  if (!file || typeof file !== "object" || !("arrayBuffer" in file)) {
    return NextResponse.json({ error: "Please choose an image file" }, { status: 400 });
  }
  const ext = TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: "Only JPG, PNG or WebP images are allowed" },
      { status: 415 }
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image must be under 2.5 MB" }, { status: 413 });
  }

  const profile = db.findById("profiles", myProfile);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const filename = `${myProfile}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 7)}${ext}`;

  await mkdir(PHOTO_DIR, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(PHOTO_DIR, filename), buffer);

  // best-effort cleanup of the previous photo
  if (profile.photo) {
    unlink(path.join(PHOTO_DIR, profile.photo)).catch(() => {});
  }

  db.update("profiles", myProfile, { photo: filename });

  return NextResponse.json({ ok: true, photo: filename, url: `/api/media/${filename}` });
}

export async function DELETE() {
  const ctx = await requireUserApi();
  if ("error" in ctx) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const myProfile = ctx.user.profileId;
  const profile = myProfile ? db.findById("profiles", myProfile) : null;
  if (!profile?.photo) {
    return NextResponse.json({ ok: true });
  }

  unlink(path.join(PHOTO_DIR, profile.photo)).catch(() => {});
  db.update("profiles", myProfile, { photo: null });

  return NextResponse.json({ ok: true });
}
