// Server-side data access. Falls back to sample data when the DB is not
// configured, so the public site always renders something.
import { connectDB, isDbConfigured } from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { sampleCategories, sampleProducts } from "@/lib/sampleData";

function plain(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export async function getCategories() {
  if (!isDbConfigured()) return sampleCategories;
  try {
    await connectDB();
    const cats = await Category.find({}).sort({ order: 1, name: 1 }).lean();
    return plain(cats);
  } catch (e) {
    console.error("getCategories failed:", e.message);
    return sampleCategories;
  }
}

export async function getProducts() {
  if (!isDbConfigured()) return sampleProducts;
  try {
    await connectDB();
    const products = await Product.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return plain(products);
  } catch (e) {
    console.error("getProducts failed:", e.message);
    return sampleProducts;
  }
}

export function sampleMode() {
  return !isDbConfigured();
}
