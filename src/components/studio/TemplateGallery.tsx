"use client";

import type { CardData, TemplateMeta } from "@/lib/types";
import { ScaledCard } from "./ScaledCard";

interface TemplateGalleryProps {
  templates: TemplateMeta[];
  data: CardData;
  activeId: string;
  checked: Set<string>;
  busyId: string | null;
  registerNode: (id: string, node: HTMLDivElement | null) => void;
  onSelect: (id: string) => void;
  onToggleCheck: (id: string) => void;
  onDownload: (id: string) => void;
}

/** All five designs rendered with the same content – each independently downloadable. */
export function TemplateGallery({
  templates,
  data,
  activeId,
  checked,
  busyId,
  registerNode,
  onSelect,
  onToggleCheck,
  onDownload,
}: TemplateGalleryProps) {
  return (
    <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-5">
      {templates.map((tpl, index) => {
        const active = tpl.id === activeId;
        const isChecked = checked.has(tpl.id);
        const { Component } = tpl;
        return (
          <article
            key={tpl.id}
            className={`group flex flex-col overflow-hidden rounded-xl border bg-slate-900/60 transition ${
              active ? "border-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.25)]" : "border-white/10 hover:border-white/25"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(tpl.id)}
              className="relative block w-full text-left"
              aria-label={`${tpl.name} নির্বাচন করুন`}
            >
              <ScaledCard width={tpl.width} height={tpl.height}>
                <div ref={(node) => registerNode(tpl.id, node)}>
                  <Component data={data} />
                </div>
              </ScaledCard>
              <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
                {index + 1} · {tpl.ratioLabel}
              </span>
            </button>
            <div className="flex flex-col gap-2 p-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white">{tpl.name}</h3>
                  <p className="line-clamp-2 text-[11px] leading-snug text-slate-400">{tpl.description}</p>
                </div>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleCheck(tpl.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-500"
                  aria-label={`${tpl.name} বাছাই করুন`}
                />
              </div>
              <button
                type="button"
                onClick={() => onDownload(tpl.id)}
                disabled={busyId !== null}
                className="mt-auto rounded-lg bg-white/10 px-2 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 hover:text-slate-950 disabled:cursor-wait disabled:opacity-50"
              >
                {busyId === tpl.id ? "তৈরি হচ্ছে…" : "PNG ডাউনলোড"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
