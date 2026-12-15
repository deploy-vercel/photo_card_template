"use client";

import { DownloadIcon, ShieldIcon, Spinner } from "./Icons";
import { toBn, type useStudio } from "./useStudio";

type StudioState = ReturnType<typeof useStudio>;

/** Sticky top bar: brand, privacy note and the primary download actions. */
export function StudioHeader({ s }: { s: StudioState }) {
  const busy = s.busyId !== null;
  const activeBusy = s.busyId === s.activeTemplate.id;
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080b10]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 text-lg font-bold text-slate-950 shadow-lg shadow-emerald-500/30 sm:h-10 sm:w-10 sm:text-xl">
            ফ
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold leading-tight text-white sm:text-lg">
              নির্বাচনী ফটোকার্ড স্টুডিও
            </h1>
            <p className="hidden truncate text-xs text-slate-400 sm:block">
              ছবি দিন → বার্তা লিখুন → ডিজাইন বাছুন → ডাউনলোড করুন
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200 xl:inline-flex">
            <ShieldIcon />
            ব্রাউজারেই প্রসেস · ছবি সার্ভারে যায় না
          </span>
          <button
            type="button"
            onClick={() => s.download(s.selectedIds)}
            disabled={busy || s.selectedIds.length === 0}
            className="hidden items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-50 md:inline-flex"
          >
            <DownloadIcon />
            বাছাইকৃত {toBn(s.selectedIds.length)}টি
          </button>
          <button
            type="button"
            onClick={() => s.download([s.activeTemplate.id])}
            disabled={busy}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-sky-400 px-3 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:gap-2 sm:px-4"
          >
            {activeBusy ? <Spinner /> : <DownloadIcon />}
            <span>
              {activeBusy ? "তৈরি হচ্ছে…" : (
                <>
                  <span className="sm:hidden">PNG</span>
                  <span className="hidden sm:inline">ডাউনলোড PNG</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
