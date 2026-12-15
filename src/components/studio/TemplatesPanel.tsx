"use client";

import { DownloadIcon } from "./Icons";
import { TemplateGallery } from "./TemplateGallery";
import { toBn, type useStudio } from "./useStudio";

type StudioState = ReturnType<typeof useStudio>;

/** Right column: all design cards in a scrollable panel with bulk download. */
export function TemplatesPanel({ s }: { s: StudioState }) {
  const allChecked = s.checked.size === s.templates.length;
  const busy = s.busyId !== null;
  return (
    <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] xl:max-h-[calc(100dvh-92px)]">
      <div className="space-y-3 border-b border-white/10 p-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-white">ডিজাইন টেমপ্লেট</h2>
            <p className="text-xs text-slate-400">
              {toBn(s.templates.length)}টি ডিজাইন · ক্লিক করে প্রিভিউ দেখুন
            </p>
          </div>
          <button
            type="button"
            onClick={s.toggleAll}
            className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30 transition hover:bg-emerald-400/10"
          >
            {allChecked ? "সব বাদ দিন" : "সব বাছাই"}
          </button>
        </div>
        <button
          type="button"
          onClick={() => s.download(s.selectedIds)}
          disabled={busy || s.selectedIds.length === 0}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <DownloadIcon />
          বাছাইকৃত {toBn(s.selectedIds.length)}টি ডাউনলোড করুন
        </button>
      </div>
      <div className="studio-scroll p-3 xl:flex-1 xl:overflow-y-auto">
        <TemplateGallery
          templates={s.templates}
          data={s.data}
          activeId={s.activeId}
          checked={s.checked}
          busyId={s.busyId}
          registerNode={s.registerNode}
          onSelect={s.setActiveId}
          onToggleCheck={s.toggleCheck}
          onDownload={(id) => s.download([id])}
        />
      </div>
    </div>
  );
}
