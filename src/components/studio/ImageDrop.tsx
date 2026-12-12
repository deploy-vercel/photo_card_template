"use client";

import { useRef, useState, type DragEvent } from "react";
import type { ImageAsset } from "@/lib/types";

interface ImageDropProps {
  label: string;
  hint: string;
  value: ImageAsset | null;
  onFile: (file: File) => Promise<void>;
  onClear: () => void;
  accent?: "emerald" | "sky";
}

export function ImageDrop({ label, hint, value, onFile, onClear, accent = "emerald" }: ImageDropProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const handle = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      await onFile(file);
    } catch (e) {
      setError(e instanceof Error ? e.message : "ছবি আপলোড ব্যর্থ হয়েছে");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void handle(event.dataTransfer.files?.[0]);
  };

  const ring = accent === "emerald" ? "border-emerald-400/70 bg-emerald-400/10" : "border-sky-400/70 bg-sky-400/10";

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-200">{label}</span>
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-md px-2 py-0.5 text-xs text-rose-300 hover:bg-rose-500/10"
          >
            মুছে ফেলুন
          </button>
        )}
      </div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed p-3 transition ${
          dragging ? ring : "border-white/15 bg-white/[0.03] hover:border-white/30"
        }`}
      >
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-800"
          style={
            value?.hasAlpha
              ? {
                  backgroundImage:
                    "linear-gradient(45deg,#334155 25%,transparent 25%,transparent 75%,#334155 75%),linear-gradient(45deg,#334155 25%,transparent 25%,transparent 75%,#334155 75%)",
                  backgroundSize: "12px 12px",
                  backgroundPosition: "0 0, 6px 6px",
                }
              : undefined
          }
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value.src} alt="" className="h-full w-full object-cover" />
          ) : (
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-slate-500" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M12 16V4m0 0-4 4m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <div className="min-w-0 text-sm">
          {busy ? (
            <p className="text-slate-300">প্রসেস হচ্ছে…</p>
          ) : value ? (
            <>
              <p className="truncate font-medium text-slate-100">{value.fileName}</p>
              <p className="text-xs text-slate-400">
                {value.width}×{value.height}px{value.hasAlpha ? " · স্বচ্ছ PNG" : ""} · পরিবর্তন করতে ক্লিক করুন
              </p>
            </>
          ) : (
            <>
              <p className="font-medium text-slate-200">ক্লিক করুন অথবা ছবি টেনে আনুন</p>
              <p className="text-xs text-slate-400">{hint}</p>
            </>
          )}
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-300">{error}</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => void handle(e.target.files?.[0])}
      />
    </div>
  );
}
