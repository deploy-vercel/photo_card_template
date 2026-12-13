"use client";

import { ControlsPanel } from "./ControlsPanel";
import { LivePreview } from "./LivePreview";
import { TemplateGallery } from "./TemplateGallery";
import { toBn, useStudio } from "./useStudio";

export function Studio() {
  const s = useStudio();
  const allChecked = s.checked.size === s.templates.length;

  return (
    <div className="mx-auto grid w-full max-w-[1600px] gap-5 px-3 pb-16 pt-5 sm:px-5 lg:grid-cols-[400px_minmax(0,1fr)] xl:gap-7">
      <aside className="studio-scroll space-y-4 lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
        <ControlsPanel s={s} />
      </aside>

      <main className="min-w-0 space-y-6">
        {/* ---------- live preview ---------- */}
        <section className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-3 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-emerald-300">লাইভ প্রিভিউ</p>
              <h2 className="text-lg font-bold text-white">{s.activeTemplate.name}</h2>
            </div>
            <button
              type="button"
              onClick={() => s.download([s.activeTemplate.id])}
              disabled={s.busyId !== null}
              className="rounded-xl bg-gradient-to-r from-emerald-400 to-sky-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
            >
              {s.busyId === s.activeTemplate.id ? "তৈরি হচ্ছে…" : "এই ডিজাইন PNG ডাউনলোড"}
            </button>
          </div>
          <LivePreview template={s.activeTemplate} data={s.data} onAdjust={s.setAdjust} />
        </section>

        {/* ---------- all designs ---------- */}
        <section>
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white">সব ডিজাইন</h2>
              <p className="text-xs text-slate-400">
                একই ছবি ও লেখা দিয়ে {toBn(s.templates.length)}টি ডিজাইন – যেকোনোটিতে ক্লিক করে বড় প্রিভিউ দেখুন
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={s.toggleAll}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 ring-1 ring-white/15 hover:bg-white/5"
              >
                {allChecked ? "সব বাদ দিন" : "সব বাছাই"}
              </button>
              <button
                type="button"
                onClick={() => s.download(s.selectedIds)}
                disabled={s.busyId !== null || s.selectedIds.length === 0}
                className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                বাছাইকৃত {toBn(s.selectedIds.length)}টি ডাউনলোড
              </button>
            </div>
          </div>
          {s.status && (
            <p
              role="status"
              className={`mb-3 rounded-lg px-3 py-2 text-sm ${
                s.status.kind === "ok"
                  ? "bg-emerald-500/10 text-emerald-300"
                  : "bg-rose-500/10 text-rose-300"
              }`}
            >
              {s.status.text}
            </p>
          )}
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
        </section>
      </main>
    </div>
  );
}
