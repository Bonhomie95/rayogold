import { NextResponse } from "next/server";
import cloudinary, { isCloudinaryConfigured } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/requireAdmin";

// POST /api/upload/delete — remove an image from Cloudinary by public_id.
export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { publicId } = (await request.json()) || {};
  if (!publicId) {
    return NextResponse.json({ error: "Missing publicId." }, { status: 400 });
  }
  if (!isCloudinaryConfigured()) {
    // Nothing to delete if not configured; treat as success.
    return NextResponse.json({ ok: true });
  }

  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
