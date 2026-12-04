"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Upload / remove the caller's profile photo.
 * variant: "full" (wizard) | "compact" (dashboard button)
 */
export default function PhotoUploader({ photo, variant = "full", name = "" }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [localPhoto, setLocalPhoto] = useState(photo ?? null);
  const [justUploaded, setJustUploaded] = useState(false);

  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    setJustUploaded(false);
    try {
      const fd = new FormData();
      fd.append("photo", file);
      const res = await fetch("/api/profiles/photo", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Upload failed");
        return;
      }
      setLocalPhoto(data.photo);
      setJustUploaded(true);
      router.refresh();
    } catch {
      setError("Upload failed — please try again");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/profiles/photo", { method: "DELETE" });
      if (res.ok) {
        setLocalPhoto(null);
        setJustUploaded(false);
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  const input = (
    <input
      ref={inputRef}
      type="file"
      accept="image/jpeg,image/png,image/webp"
      className="hidden"
      onChange={pick}
    />
  );

  if (variant === "compact") {
    return (
      <span className="inline-flex flex-col gap-1">
        <span className="flex gap-2">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
          >
            {busy ? "…" : localPhoto ? "📷 Change photo" : "📷 Add photo"}
          </button>
          {localPhoto && (
            <button
              type="button"
              className="btn btn-ghost btn-sm !text-red-600"
              disabled={busy}
              onClick={remove}
            >
              Remove
            </button>
          )}
        </span>
        {input}
        {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
      </span>
    );
  }

  return (
    <div className="rounded-2xl border border-dashed border-maroon/35 bg-parchment/40 p-5">
      <p className="label !mb-3">Profile photo</p>
      <div className="flex items-center gap-5">
        <div
          className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white shadow-card"
          style={{ background: "linear-gradient(140deg,#7b1e3c,#a13a5c)" }}
        >
          {localPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/api/media/${localPhoto}`} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-3xl text-white/80">📷</span>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {localPhoto ? "Looking good!" : "Add a clear, recent photo"}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">
            JPG, PNG or WebP · max 2.5 MB. Photos are visible to logged-in
            members only — never to search engines.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
            >
              {busy ? "Uploading…" : localPhoto ? "Replace photo" : "Upload photo"}
            </button>
            {localPhoto && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={busy}
                onClick={remove}
              >
                Remove
              </button>
            )}
          </div>
          {justUploaded && (
            <p className="mt-2 text-xs font-semibold text-sage">✓ Photo uploaded</p>
          )}
          {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
        </div>
      </div>
      {input}
    </div>
  );
}
