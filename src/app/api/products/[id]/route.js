import { NextResponse } from "next/server";
import { connectDB, isDbConfigured } from "@/lib/mongodb";
import Product from "@/models/Product";
import cloudinary from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/requireAdmin";

function dbGuard() {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Database not configured." },
      { status: 503 }
    );
  }
  return null;
}

// PUT /api/products/:id — update (admin only).
export async function PUT(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const guard = dbGuard();
  if (guard) return guard;

  const { id } = await params;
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

  // Delete any Cloudinary images that were removed during editing.
  const existing = await Product.findById(id).lean();
  if (existing) {
    const keptIds = new Set(images.map((i) => i.publicId).filter(Boolean));
    const removed = (existing.images || []).filter(
      (i) => i.publicId && !keptIds.has(i.publicId)
    );
    await Promise.allSettled(
      removed.map((i) => cloudinary.uploader.destroy(i.publicId))
    );
  }

  const product = await Product.findByIdAndUpdate(
    id,
    {
      name: name.trim(),
      category: category.trim(),
      description: description?.trim() || "",
      images: images.map((i) => ({ url: i.url, publicId: i.publicId || "" })),
      featured: Boolean(featured),
      order: Number(order) || 0,
    },
    { new: true }
  );

  if (!product) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ product });
}

// DELETE /api/products/:id — delete product + its Cloudinary images (admin).
export async function DELETE(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const guard = dbGuard();
  if (guard) return guard;

  const { id } = await params;
  await connectDB();
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  await Promise.allSettled(
    (product.images || [])
      .filter((i) => i.publicId)
      .map((i) => cloudinary.uploader.destroy(i.publicId))
  );

  return NextResponse.json({ ok: true });
}
