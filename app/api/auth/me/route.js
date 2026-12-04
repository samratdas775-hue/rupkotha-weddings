import { NextResponse } from "next/server";
import { getCurrentContext } from "@/lib/auth";

export async function GET() {
  const { user, profile, isAdmin } = await getCurrentContext();
  if (!user) return NextResponse.json({ user: null });
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name ?? null,
      role: user.role,
      profileId: user.profileId ?? null,
    },
    profile: profile
      ? { id: profile.id, name: profile.name, status: profile.status }
      : null,
    isAdmin,
  });
}
