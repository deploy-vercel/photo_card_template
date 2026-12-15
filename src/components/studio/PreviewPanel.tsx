"use client";

import { Chevron } from "./Icons";
import { LivePreview } from "./LivePreview";
import { toBn, type useStudio } from "./useStudio";

type StudioState = ReturnType<typeof useStudio>;

/** Center column: large live preview with previous / next design buttons. */
export function PreviewPanel({ s }: { s: StudioState }) {
  const index = s.templates.findIndex((t) => t.id === s.activeId);
  const navBtn =
    "flex h-10 w-10 items-center justify-center sm:h-9 sm:w-9 rounded-lg bg-white/5 text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10";
  return (
    <section className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-3 shadow-xl shadow-black/30 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            লাইভ প্রিভিউ · ডিজাইন {toBn(index + 1)}/{toBn(s.templates.length)}
          </p>
          <h2 className="truncate text-lg font-bold text-white">{s.activeTemplate.name}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" onClick={() => s.stepActive(-1)} aria-label="আগের ডিজাইন" className={navBtn}>
            <Chevron dir="left" />
          </button>
          <button type="button" onClick={() => s.stepActive(1)} aria-label="পরের ডিজাইন" className={navBtn}>
            <Chevron dir="right" />
          </button>
        </div>
      </div>
      <LivePreview template={s.activeTemplate} data={s.data} onAdjust={s.setAdjust} />
      <p className="mt-3 hidden text-center text-[11px] text-slate-500 sm:block">
        টিপস: কীবোর্ডের ← → চেপে ডিজাইন বদলান
      </p>
    </section>
  );
}
