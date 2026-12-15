"use client";

import { useEffect } from "react";
import { ControlsPanel } from "./ControlsPanel";
import { PreviewPanel } from "./PreviewPanel";
import { StudioHeader } from "./StudioHeader";
import { TemplatesPanel } from "./TemplatesPanel";
import { useStudio } from "./useStudio";

export function Studio() {
  const s = useStudio();
  const { status, clearStatus, stepActive } = s;

  // ← / → switch the active design (ignored while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.key === "ArrowRight") stepActive(1);
      if (e.key === "ArrowLeft") stepActive(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // auto-hide the toast
  useEffect(() => {
    if (!status) return;
    const t = setTimeout(clearStatus, 4500);
    return () => clearTimeout(t);
  }, [status, clearStatus]);

  return (
    <div className="flex min-h-dvh flex-col">
      <StudioHeader s={s} />

      {/* mobile: stacked · tablet: 2-col controls · laptop: controls | preview · desktop: controls | preview | templates */}
      <div className="mx-auto grid w-full max-w-[1800px] flex-1 gap-4 px-3 pb-16 pt-4 sm:px-5 lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)_400px] xl:gap-5 2xl:grid-cols-[360px_minmax(0,1fr)_440px]">
        <aside className="studio-scroll order-2 flex min-w-0 flex-col gap-4 md:grid md:grid-cols-2 md:items-start lg:order-none lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-[76px] lg:flex lg:max-h-[calc(100dvh-92px)] lg:self-start lg:overflow-y-auto lg:pr-1 xl:row-span-1">
          <ControlsPanel s={s} />
        </aside>

        <main className="order-1 min-w-0 lg:order-none lg:col-start-2 lg:row-start-1 xl:sticky xl:top-[76px] xl:self-start">
          <PreviewPanel s={s} />
        </main>

        <section className="order-3 min-w-0 lg:order-none lg:col-start-2 lg:row-start-2 xl:col-start-3 xl:row-start-1 xl:sticky xl:top-[76px] xl:self-start">
          <TemplatesPanel s={s} />
        </section>
      </div>

      <footer className="border-t border-white/10 bg-white/[0.02]">
        <div className="mx-auto flex w-full max-w-[1800px] flex-col items-center justify-between gap-2 px-3 py-5 text-center sm:flex-row sm:px-5 sm:text-left">
          <p className="text-xs text-slate-500">
            © নির্বাচনী ফটোকার্ড স্টুডিও · সর্বস্বত্ব সংরক্ষিত
          </p>
          <p className="flex items-center gap-1.5 text-sm text-slate-400">
            <span>Designed &amp; Developed by</span>
            <a
              href="https://sazzadadib.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sazzad Hossain – developer portfolio (opens in a new tab)"
              className="group inline-flex items-center gap-1 font-semibold text-emerald-300 transition hover:text-sky-300"
            >
              <span className="bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent transition group-hover:brightness-125">
                Sazzad Hossain
              </span>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </p>
        </div>
      </footer>

      {s.status && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-4">
          <p
            role="status"
            className={`pointer-events-auto rounded-xl px-4 py-3 text-sm font-semibold shadow-2xl backdrop-blur ${
              s.status.kind === "ok" ? "bg-emerald-500/90 text-slate-950" : "bg-rose-500/90 text-white"
            }`}
          >
            {s.status.kind === "ok" ? "✓ " : "⚠ "}
            {s.status.text}
          </p>
        </div>
      )}
    </div>
  );
}
