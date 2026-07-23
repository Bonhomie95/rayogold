import { NextResponse } from "next/server";
import { connectDB, isDbConfigured } from "@/lib/mongodb";
import Category from "@/models/Category";
import { requireAdmin } from "@/lib/requireAdmin";
import { getCategories } from "@/lib/data";

// GET /api/categories — public.
export async function GET() {
  const categories = await getCategories();
  return NextResponse.json({ categories });
}

// POST /api/categories — create (admin only).
export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Database not configured." },
      { status: 503 }
    );
  }

  const { name, order } = (await request.json()) || {};
  if (!name?.trim()) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  await connectDB();
  const exists = await Category.findOne({
    name: new RegExp(`^${name.trim()}$`, "i"),
  });
  if (exists) {
    return NextResponse.json(
      { error: "That category already exists." },
      { status: 409 }
    );
  }

  const category = await Category.create({
    name: name.trim(),
    order: Number(order) || 0,
  });
  return NextResponse.json({ category }, { status: 201 });
}
