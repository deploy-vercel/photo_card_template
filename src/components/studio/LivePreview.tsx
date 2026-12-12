"use client";

import { useRef, type PointerEvent } from "react";
import type { CardData, PortraitAdjust, TemplateMeta } from "@/lib/types";
import { ScaledCard } from "./ScaledCard";

interface LivePreviewProps {
  template: TemplateMeta;
  data: CardData;
  onAdjust: (adjust: PortraitAdjust) => void;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Large preview of the selected template. Dragging on it moves the portrait's
 * focal point (the same values as the sliders), so no separate crop tool is needed.
 */
export function LivePreview({ template, data, onAdjust }: LivePreviewProps) {
  const drag = useRef<{ x: number; y: number; start: PortraitAdjust; width: number } | null>(null);
  const { Component } = template;
  const cutoutActive = data.cutout && template.supportsCutout && !!data.portrait;
  const canDrag = !!data.portrait;

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!canDrag) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      start: data.adjust,
      width: event.currentTarget.clientWidth,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    // object-position (cover) moves opposite to the drag; translate (cut-out) follows it
    const direction = cutoutActive ? 1 : -1;
    const sensitivity = (cutoutActive ? 110 : 180) / state.width / state.start.zoom;
    const dx = (event.clientX - state.x) * sensitivity * direction;
    const dy = (event.clientY - state.y) * sensitivity * direction;
    onAdjust({
      ...state.start,
      x: clamp(Math.round(state.start.x + dx), 0, 100),
      y: clamp(Math.round(state.start.y + dy), 0, 100),
    });
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className="mx-auto w-full" style={{ maxWidth: template.height > template.width ? 520 : 600 }}>
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`overflow-hidden rounded-xl shadow-2xl shadow-black/60 ring-1 ring-white/10 ${
          canDrag ? "cursor-grab touch-none active:cursor-grabbing" : ""
        }`}
      >
        <ScaledCard width={template.width} height={template.height}>
          <Component data={data} />
        </ScaledCard>
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">
        {template.width * 2}×{template.height * 2}px PNG · প্রিভিউ ও ডাউনলোড হুবহু একই
      </p>
    </div>
  );
}
