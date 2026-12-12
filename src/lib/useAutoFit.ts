"use client";

import { useLayoutEffect, useRef } from "react";

interface AutoFitOptions {
  /** Largest font-size (px, in native card coordinates) */
  max: number;
  /** Smallest allowed font-size */
  min: number;
  /** Any string that changes when the content changes */
  watch: string;
}

/**
 * Shrinks the font-size of `boxRef` until `contentRef` fits inside the box
 * (both vertically and horizontally). Children should size themselves with
 * `em` units so the whole block scales together.
 *
 * Works on layout sizes (offsetHeight / scrollWidth) which are not affected by
 * CSS transforms – so the scaled preview and the full-size export compute the
 * exact same result.
 */
export function useAutoFit<
  B extends HTMLElement = HTMLDivElement,
  C extends HTMLElement = HTMLDivElement,
>({ max, min, watch }: AutoFitOptions) {
  const boxRef = useRef<B>(null);
  const contentRef = useRef<C>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const content = contentRef.current;
    if (!box || !content) return;
    let cancelled = false;

    const fits = () => {
      // highlight boxes (padding + box-decoration-break) may poke a few px past
      // the line end – allow a small tolerance relative to the font size
      const size = parseFloat(box.style.fontSize) || max;
      const tolerance = Math.max(2, size * 0.35);
      return (
        content.offsetHeight <= box.clientHeight + 0.5 &&
        content.scrollWidth <= content.clientWidth + tolerance &&
        content.offsetWidth <= box.clientWidth + 1
      );
    };

    const fit = () => {
      if (cancelled) return;
      box.style.fontSize = `${max}px`;
      if (fits()) return;
      let lo = min;
      let hi = max;
      for (let i = 0; i < 14; i += 1) {
        const mid = (lo + hi) / 2;
        box.style.fontSize = `${mid}px`;
        if (fits()) lo = mid;
        else hi = mid;
      }
      box.style.fontSize = `${Math.floor(lo * 10) / 10}px`;
    };

    fit();
    const fonts = typeof document !== "undefined" ? document.fonts : undefined;
    fonts?.ready.then(fit).catch(() => undefined);
    fonts?.addEventListener("loadingdone", fit);
    return () => {
      cancelled = true;
      fonts?.removeEventListener("loadingdone", fit);
    };
  }, [max, min, watch]);

  return { boxRef, contentRef };
}
