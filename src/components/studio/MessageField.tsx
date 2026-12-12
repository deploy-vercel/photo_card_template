"use client";

import { useRef } from "react";

interface MessageFieldProps {
  value: string;
  onChange: (value: string) => void;
  max: number;
}

/**
 * Message editor. Text is stored exactly as typed. The only optional markup
 * is *asterisks* around words the user wants to highlight – added only when
 * the user clicks the highlight button.
 */
export function MessageField({ value, onChange, max }: MessageFieldProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const highlightSelection = () => {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: start, selectionEnd: end } = el;
    if (start === end) {
      el.focus();
      return;
    }
    const selected = value.slice(start, end);
    // toggle: remove markers if the selection is already highlighted
    const already = /^\*[^*]+\*$/.test(selected);
    const replacement = already ? selected.slice(1, -1) : `*${selected}*`;
    const next = value.slice(0, start) + replacement + value.slice(end);
    if (next.length > max + 2) return;
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start, start + replacement.length);
    });
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-200">
        <span>জনগণের প্রতি বার্তা</span>
        <span className="text-xs font-normal text-slate-500">
          {value.length}/{max}
        </span>
      </div>
      <textarea
        ref={ref}
        lang="bn"
        value={value}
        maxLength={max + 20}
        rows={5}
        onChange={(e) => onChange(e.target.value)}
        placeholder="আপনার বার্তা, স্লোগান বা উক্তি এখানে লিখুন…"
        className="studio-scroll w-full resize-y rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2.5 text-[15px] leading-[1.8] text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-400/20"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={highlightSelection}
          className="rounded-md bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30 hover:bg-amber-400/25"
        >
          ✦ নির্বাচিত শব্দ হাইলাইট
        </button>
        <span className="text-xs leading-relaxed text-slate-500">
          শব্দ সিলেক্ট করে বাটনে চাপুন, অথবা <code className="text-slate-300">*শব্দ*</code> লিখুন। আপনার লেখা হুবহু থাকবে।
        </span>
      </div>
    </div>
  );
}
