"use client";

import { ADJUST_FOR_CUTOUT, ADJUST_FOR_PHOTO } from "@/lib/defaults";
import type { PortraitAdjust } from "@/lib/types";
import { Slider, Toggle } from "./Fields";

interface PortraitControlsProps {
  adjust: PortraitAdjust;
  cutout: boolean;
  disabled: boolean;
  onAdjust: (adjust: PortraitAdjust) => void;
  onCutout: (value: boolean) => void;
}

export function PortraitControls({ adjust, cutout, disabled, onAdjust, onCutout }: PortraitControlsProps) {
  return (
    <div className={`space-y-3 rounded-xl bg-slate-900/40 p-3 ${disabled ? "pointer-events-none opacity-40" : ""}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">ছবির অবস্থান</span>
        <button
          type="button"
          onClick={() => onAdjust(cutout ? ADJUST_FOR_CUTOUT : ADJUST_FOR_PHOTO)}
          className="rounded-md px-2 py-0.5 text-xs text-emerald-300 hover:bg-emerald-400/10"
        >
          রিসেট
        </button>
      </div>
      <Slider
        label="জুম"
        value={adjust.zoom}
        min={1}
        max={2.5}
        step={0.01}
        display={`${Math.round(adjust.zoom * 100)}%`}
        onChange={(zoom) => onAdjust({ ...adjust, zoom })}
      />
      <Slider
        label="বাম ↔ ডান"
        value={adjust.x}
        min={0}
        max={100}
        onChange={(x) => onAdjust({ ...adjust, x })}
      />
      <Slider
        label="উপর ↕ নিচ"
        value={adjust.y}
        min={0}
        max={100}
        onChange={(y) => onAdjust({ ...adjust, y })}
      />
      <p className="text-xs text-slate-500">টিপস: বড় প্রিভিউতে ছবির উপর টেনে (drag) সরাতে পারবেন।</p>
      <Toggle
        checked={cutout}
        onChange={onCutout}
        label="কাট-আউট মোড (স্বচ্ছ PNG)"
        hint="ব্যাকগ্রাউন্ড ছাড়া ছবি হলে চালু রাখুন – টেমপ্লেট ৪ থেকে ১৪-তে পূর্ণ অবয়ব দেখাবে"
      />
    </div>
  );
}
