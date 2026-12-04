import path from "node:path";
import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";

const PHOTO_DIR = path.join(
  process.env.RUPKOTHA_DATA_DIR || path.join(process.cwd(), "data"),
  "uploads"
);

const MIME = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

/**
 * GET /api/media/[file] — serves uploaded profile photos.
 * Filenames are strictly validated; stored files are uniquely named.
 */
export async function GET(request, { params }) {
  const { file } = await params;

  if (!/^[a-zA-Z0-9_-]+\.(jpg|png|webp)$/.test(file)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const buffer = await readFile(path.join(PHOTO_DIR, file));
    const ext = path.extname(file).toLowerCase();
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": MIME[ext] ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
