// Seed the database with starter categories + sample products.
// Run: npm run seed   (loads .env.local automatically)
import mongoose from "mongoose";
import { sampleCategories, sampleProducts } from "../src/lib/sampleData.js";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "rayogold";

if (!uri || !uri.startsWith("mongodb")) {
  console.error("✗ MONGODB_URI is not set. Add it to .env.local first.");
  process.exit(1);
}

const CategorySchema = new mongoose.Schema(
  { name: { type: String, unique: true }, order: Number },
  { timestamps: true }
);
const ProductSchema = new mongoose.Schema(
  {
    name: String,
    category: String,
    description: String,
    images: [{ url: String, publicId: String }],
    featured: Boolean,
    order: Number,
  },
  { timestamps: true }
);

const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);
const Product =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);

async function run() {
  await mongoose.connect(uri, { dbName });
  console.log("→ connected to", dbName);

  for (const c of sampleCategories) {
    await Category.updateOne(
      { name: c.name },
      { $setOnInsert: { name: c.name, order: c.order } },
      { upsert: true }
    );
  }
  console.log(`✓ ${sampleCategories.length} categories ready`);

  const existing = await Product.countDocuments();
  if (existing === 0) {
    await Product.insertMany(
      sampleProducts.map(({ _id, ...p }) => p)
    );
    console.log(`✓ ${sampleProducts.length} sample products added`);
  } else {
    console.log(`• ${existing} products already present — skipped samples`);
  }

  await mongoose.disconnect();
  console.log("Done.");
  process.exit(0);
}

run().catch((e) => {
  console.error("✗ seed failed:", e.message);
  process.exit(1);
});
