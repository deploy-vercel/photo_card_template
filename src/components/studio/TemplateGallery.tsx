"use client";

import { useEffect, useRef } from "react";
import type { CardData, TemplateMeta } from "@/lib/types";
import { ScaledCard } from "./ScaledCard";
import { toBn } from "./useStudio";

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

/** All designs rendered with the same content – each independently selectable and downloadable. */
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
  const activeRef = useRef<HTMLElement | null>(null);

  // keep the selected card visible inside the scrollable panel
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeId]);

  return (
    <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-2">
      {templates.map((tpl, index) => {
        const active = tpl.id === activeId;
        const isChecked = checked.has(tpl.id);
        const busy = busyId === tpl.id;
        const { Component } = tpl;
        return (
          <article
            key={tpl.id}
            ref={active ? activeRef : undefined}
            className={`group relative flex flex-col overflow-hidden rounded-xl border bg-slate-900/60 transition ${
              active
                ? "border-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.25)]"
                : "border-white/10 hover:-translate-y-0.5 hover:border-white/30"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(tpl.id)}
              className="relative block w-full text-left"
              aria-label={`${tpl.name} নির্বাচন করুন`}
              aria-pressed={active}
            >
              <ScaledCard width={tpl.width} height={tpl.height}>
                <div ref={(node) => registerNode(tpl.id, node)}>
                  <Component data={data} />
                </div>
              </ScaledCard>
              <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
                {toBn(index + 1)} · {tpl.ratioLabel}
              </span>
              {active && (
                <span className="absolute bottom-2 left-2 rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-bold text-slate-950">
                  চলমান
                </span>
              )}
            </button>
            <label
              className="absolute right-2 top-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-black/60 backdrop-blur"
              title="ডাউনলোডের জন্য বাছাই করুন"
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggleCheck(tpl.id)}
                className="h-4 w-4 cursor-pointer accent-emerald-500"
                aria-label={`${tpl.name} বাছাই করুন`}
              />
            </label>
            <div className="flex flex-col gap-2 p-2.5">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-white">{tpl.name}</h3>
                <p className="line-clamp-2 text-[11px] leading-snug text-slate-400">{tpl.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onDownload(tpl.id)}
                disabled={busyId !== null}
                className="rounded-lg bg-white/10 px-2 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 hover:text-slate-950 disabled:cursor-wait disabled:opacity-50"
              >
                {busy ? "তৈরি হচ্ছে…" : "PNG ডাউনলোড"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

