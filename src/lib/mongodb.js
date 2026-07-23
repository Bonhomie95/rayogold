import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || "rayogold";

/**
 * Returns true only when a real MongoDB connection string is configured.
 * When false, the app runs in SAMPLE MODE (demo data, no writes).
 */
export function isDbConfigured() {
  return Boolean(MONGODB_URI && MONGODB_URI.startsWith("mongodb"));
}

// Cache the connection across hot reloads / serverless invocations.
let cached = global._mongoose;
if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (!isDbConfigured()) {
    throw new Error("MONGODB_URI is not configured. Running in sample mode.");
  }
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: MONGODB_DB,
        bufferCommands: false,
      })
      .then((m) => m);
  }
  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
  return cached.conn;
}
