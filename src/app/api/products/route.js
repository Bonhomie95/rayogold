import { NextResponse } from "next/server";
import { connectDB, isDbConfigured } from "@/lib/mongodb";
import Product from "@/models/Product";
import { requireAdmin } from "@/lib/requireAdmin";
import { getProducts } from "@/lib/data";

// GET /api/products — public list (falls back to sample data).
export async function GET() {
  const products = await getProducts();
  return NextResponse.json({ products, sampleMode: !isDbConfigured() });
}

// POST /api/products — create (admin only).
export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Database not configured. Add MONGODB_URI to enable saving." },
      { status: 503 }
    );
  }

  const body = await request.json();
  const { name, category, description, images, featured, order } = body || {};

  if (!name?.trim() || !category?.trim()) {
    return NextResponse.json(
      { error: "Name and category are required." },
      { status: 400 }
    );
  }
  if (!Array.isArray(images) || images.length === 0) {
    return NextResponse.json(
      { error: "At least one image is required." },
      { status: 400 }
    );
  }

  await connectDB();
  const product = await Product.create({
    name: name.trim(),
    category: category.trim(),
    description: description?.trim() || "",
    images: images.map((i) => ({ url: i.url, publicId: i.publicId || "" })),
    featured: Boolean(featured),
    order: Number(order) || 0,
  });

  return NextResponse.json({ product }, { status: 201 });
}
