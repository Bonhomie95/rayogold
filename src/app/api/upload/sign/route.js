import { NextResponse } from "next/server";
import cloudinary, {
  CLOUDINARY_FOLDER,
  isCloudinaryConfigured,
} from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/requireAdmin";

// POST /api/upload/sign — returns a signature so the admin can upload a file
// directly to Cloudinary from the browser (keeps large payloads off our API).
export async function POST() {
  const denied = await requireAdmin();
  if (denied) return denied;

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: "Cloudinary not configured. Add your keys to .env.local." },
      { status: 503 }
    );
  }

  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = { timestamp, folder: CLOUDINARY_FOLDER };
  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET
  );

  return NextResponse.json({
    timestamp,
    signature,
    folder: CLOUDINARY_FOLDER,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  });
}
