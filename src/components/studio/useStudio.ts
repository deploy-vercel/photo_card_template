"use client";

import { useCallback, useRef, useState } from "react";
import { TEMPLATES } from "@/components/templates/registry";
import { ADJUST_FOR_CUTOUT, ADJUST_FOR_PHOTO, DEFAULT_DATA } from "@/lib/defaults";
import { downloadBlob, renderCardToBlob } from "@/lib/exportPng";
import { processImageFile } from "@/lib/image";
import type { CardContent, CardData, PortraitAdjust } from "@/lib/types";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export function toBn(n: number) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export type Status = { kind: "ok" | "error"; text: string } | null;

/** All studio state + actions (upload, edit, select, export). */
export function useStudio() {
  const [data, setData] = useState<CardData>(DEFAULT_DATA);
  const [activeId, setActiveId] = useState(TEMPLATES[0].id);
  const [checked, setChecked] = useState<Set<string>>(
    () => new Set(TEMPLATES.map((t) => t.id)),
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const nodes = useRef(new Map<string, HTMLDivElement>());

  const activeTemplate = TEMPLATES.find((t) => t.id === activeId) ?? TEMPLATES[0];
  const selectedIds = TEMPLATES.filter((t) => checked.has(t.id)).map((t) => t.id);

  const setContent = (key: keyof CardContent) => (value: string) =>
    setData((d) => ({ ...d, content: { ...d.content, [key]: value } }));

  const setAdjust = useCallback(
    (adjust: PortraitAdjust) => setData((d) => ({ ...d, adjust })),
    [],
  );

  const setCutout = (cutout: boolean) =>
    setData((d) => ({
      ...d,
      cutout,
      adjust: cutout ? ADJUST_FOR_CUTOUT : ADJUST_FOR_PHOTO,
    }));

  const setContextStrength = (contextStrength: number) =>
    setData((d) => ({ ...d, contextStrength }));

  const registerNode = useCallback((id: string, node: HTMLDivElement | null) => {
    if (node) nodes.current.set(id, node);
    else nodes.current.delete(id);
  }, []);

  const uploadPortrait = async (file: File) => {
    const asset = await processImageFile(file);
    setData((d) => ({
      ...d,
      portrait: asset,
      cutout: asset.hasAlpha,
      adjust: asset.hasAlpha ? ADJUST_FOR_CUTOUT : ADJUST_FOR_PHOTO,
    }));
  };

  const clearPortrait = () =>
    setData((d) => ({ ...d, portrait: null, cutout: false, adjust: ADJUST_FOR_PHOTO }));

  const uploadContext = async (file: File) => {
    const asset = await processImageFile(file);
    setData((d) => ({ ...d, context: asset }));
  };

  const clearContext = () => setData((d) => ({ ...d, context: null }));

  const exportOne = async (id: string) => {
    const tpl = TEMPLATES.find((t) => t.id === id);
    // the gallery renders every template at native size – export from there
    const card = nodes.current.get(id)?.firstElementChild as HTMLElement | null;
    if (!tpl || !card) throw new Error("টেমপ্লেট পাওয়া যায়নি");
    const blob = await renderCardToBlob(card, tpl.width, tpl.height);
    downloadBlob(blob, `photocard-${TEMPLATES.indexOf(tpl) + 1}-${tpl.id}.png`);
  };

  const download = async (ids: string[]) => {
    if (!ids.length || busyId) return;
    setStatus(null);
    try {
      for (const id of ids) {
        setBusyId(id);
        await exportOne(id);
        // small gap so browsers accept multiple consecutive downloads
        await new Promise((r) => setTimeout(r, 350));
      }
      setStatus({ kind: "ok", text: `${toBn(ids.length)}টি ডিজাইন ডাউনলোড হয়েছে` });
    } catch (error) {
      console.error(error);
      setStatus({ kind: "error", text: "PNG তৈরি করতে সমস্যা হয়েছে, আবার চেষ্টা করুন" });
    } finally {
      setBusyId(null);
    }
  };

  const clearStatus = useCallback(() => setStatus(null), []);

  const stepActive = (delta: number) => {
    const index = TEMPLATES.findIndex((t) => t.id === activeId);
    const next = (index + delta + TEMPLATES.length) % TEMPLATES.length;
    setActiveId(TEMPLATES[next].id);
  };

  const toggleCheck = (id: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAll = () =>
    setChecked((prev) =>
      prev.size === TEMPLATES.length ? new Set() : new Set(TEMPLATES.map((t) => t.id)),
    );

  return {
    templates: TEMPLATES,
    data,
    activeId,
    activeTemplate,
    checked,
    selectedIds,
    busyId,
    status,
    clearStatus,
    stepActive,
    setActiveId,
    setContent,
    setAdjust,
    setCutout,
    setContextStrength,
    registerNode,
    uploadPortrait,
    clearPortrait,
    uploadContext,
    clearContext,
    download,
    toggleCheck,
    toggleAll,
  };
}
