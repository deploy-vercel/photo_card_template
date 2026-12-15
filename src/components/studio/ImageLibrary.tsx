"use client";

import { useState } from "react";
import { LIBRARY_IMAGES, libraryImageToFile, type LibraryImage } from "@/lib/library";

interface ImageLibraryProps {
  /** Currently selected file name – used to highlight the chosen thumbnail. */
  selectedName?: string;
  onPick: (file: File) => Promise<void>;
  accent?: "emerald" | "sky";
}

/** Collapsible grid of the images stored in /public/image. */
export function ImageLibrary({ selectedName, onPick, accent = "emerald" }: ImageLibraryProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedRing = accent === "emerald" ? "ring-emerald-400" : "ring-sky-400";

  const pick = async (image: LibraryImage) => {
    if (loading) return;
    setLoading(image.name);
    setError(null);
    try {
      await onPick(await libraryImageToFile(image));
    } catch (e) {
      setError(e instanceof Error ? e.message : "ছবি বাছাই ব্যর্থ হয়েছে");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm font-medium text-slate-200 hover:border-white/30"
      >
        <span>গ্যালারি থেকে ছবি বাছুন ({LIBRARY_IMAGES.length}টি)</span>
        <span className={`text-xs text-slate-400 transition ${open ? "rotate-180" : ""}`}>▼</span>
      </button>
      {open && (
        <div className="mt-2 max-h-64 overflow-y-auto rounded-lg border border-white/10 bg-slate-900/40 p-2">
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5">
            {LIBRARY_IMAGES.map((image) => {
              const selected = selectedName === image.name;
              return (
                <button
                  key={image.name}
                  type="button"
                  onClick={() => void pick(image)}
                  title={image.name}
                  className={`relative aspect-square overflow-hidden rounded-md bg-slate-800 transition hover:opacity-90 ${
                    selected ? `ring-2 ${selectedRing}` : "ring-1 ring-white/10"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.url}
                    alt={image.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {loading === image.name && (
                    <span className="absolute inset-0 flex items-center justify-center bg-slate-950/60 text-[10px] text-white">
                      …
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {error && <p className="mt-1.5 text-xs text-rose-300">{error}</p>}
    </div>
  );
}
