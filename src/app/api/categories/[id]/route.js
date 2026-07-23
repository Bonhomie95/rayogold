import { NextResponse } from "next/server";
import { connectDB, isDbConfigured } from "@/lib/mongodb";
import Category from "@/models/Category";
import Product from "@/models/Product";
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

// PUT /api/categories/:id — rename / reorder (admin). Renaming cascades to
// products so nothing is orphaned.
export async function PUT(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const guard = dbGuard();
  if (guard) return guard;

  const { id } = await params;
  const { name, order } = (await request.json()) || {};
  if (!name?.trim()) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  await connectDB();
  const current = await Category.findById(id);
  if (!current) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const oldName = current.name;
  current.name = name.trim();
  if (order !== undefined) current.order = Number(order) || 0;
  await current.save();

  if (oldName !== current.name) {
    await Product.updateMany(
      { category: oldName },
      { $set: { category: current.name } }
    );
  }

  return NextResponse.json({ category: current });
}

// DELETE /api/categories/:id — blocked while products still use it (admin).
export async function DELETE(request, { params }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const guard = dbGuard();
  if (guard) return guard;

  const { id } = await params;
  await connectDB();
  const category = await Category.findById(id);
  if (!category) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const inUse = await Product.countDocuments({ category: category.name });
  if (inUse > 0) {
    return NextResponse.json(
      {
        error: `Can't delete — ${inUse} product(s) use this category. Move or delete them first.`,
      },
      { status: 409 }
    );
  }

  await category.deleteOne();
  return NextResponse.json({ ok: true });
}
