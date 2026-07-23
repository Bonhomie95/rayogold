"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CloseIcon } from "@/components/Icons";

/**
 * Multi-image uploader. Uploads each file straight to Cloudinary using a
 * short-lived signature from /api/upload/sign. value = [{url, publicId}].
 */
export default function ImageUploader({ value = [], onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  // publicIds uploaded during this session — safe to hard-delete on removal.
  const freshRef = useRef(new Set());

  async function uploadOne(file) {
    // 1. Get a signature from our API.
    const signRes = await fetch("/api/upload/sign", { method: "POST" });
    if (!signRes.ok) {
      const d = await signRes.json().catch(() => ({}));
      throw new Error(d.error || "Could not start upload.");
    }
    const { timestamp, signature, apiKey, cloudName, folder } =
      await signRes.json();

    // 2. Upload directly to Cloudinary.
    const form = new FormData();
    form.append("file", file);
    form.append("api_key", apiKey);
    form.append("timestamp", timestamp);
    form.append("signature", signature);
    form.append("folder", folder);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      { method: "POST", body: form }
    );
    if (!res.ok) throw new Error("Upload to Cloudinary failed.");
    const data = await res.json();
    return { url: data.secure_url, publicId: data.public_id };
  }

  async function handleFiles(files) {
    setError("");
    setBusy(true);
    try {
      const list = Array.from(files);
      const uploaded = [];
      for (const file of list) {
        if (!file.type.startsWith("image/")) continue;
        const img = await uploadOne(file);
        freshRef.current.add(img.publicId);
        uploaded.push(img);
      }
      if (uploaded.length) onChange([...value, ...uploaded]);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function remove(i) {
    const img = value[i];
    const next = value.filter((_, idx) => idx !== i);
    onChange(next);
    // Only hard-delete images uploaded this session (avoids losing an existing
    // product image if the admin later cancels the edit).
    if (img.publicId && freshRef.current.has(img.publicId)) {
      freshRef.current.delete(img.publicId);
      fetch("/api/upload/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publicId: img.publicId }),
      }).catch(() => {});
    }
  }

  function move(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {value.map((img, i) => (
          <div
            key={img.publicId || img.url || i}
            className="group relative aspect-square overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--muted)]"
          >
            <Image
              src={img.url}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
            {i === 0 && (
              <span className="absolute left-1.5 top-1.5 rounded-full bg-[#1c1917]/85 px-2 py-0.5 text-[10px] font-medium text-[var(--gold-bright)]">
                Cover
              </span>
            )}
            <button
              type="button"
              onClick={() => remove(i)}
              aria-label="Remove image"
              className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition group-hover:opacity-100"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
            <div className="absolute inset-x-0 bottom-0 flex justify-between p-1 opacity-0 transition group-hover:opacity-100">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                aria-label="Move left"
                className="rounded bg-black/55 px-1.5 text-xs text-white disabled:opacity-30"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === value.length - 1}
                aria-label="Move right"
                className="rounded bg-black/55 px-1.5 text-xs text-white disabled:opacity-30"
              >
                ›
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[var(--border)] text-[var(--muted-foreground)] transition hover:border-[var(--gold)]/50 hover:text-[var(--foreground)] disabled:opacity-60"
        >
          <span className="text-2xl leading-none">＋</span>
          <span className="text-[11px]">{busy ? "Uploading…" : "Add"}</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <p className="mt-2 text-xs text-[var(--muted-foreground)]">
        First image is the cover. Drag order with ‹ ›. You can add several photos
        per piece.
      </p>
    </div>
  );
}
