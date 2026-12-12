"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

interface ScaledCardProps {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
}

/**
 * Displays a fixed-size card (e.g. 1080×1350) scaled down to fit the
 * available width. The card itself is always laid out at native size, so the
 * preview is pixel-identical to the exported PNG.
 */
export function ScaledCard({ width, height, children, className = "" }: ScaledCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    // ResizeObserver fires once immediately after observe(), then on resize
    const observer = new ResizeObserver(() => setScale(el.clientWidth / width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={wrapRef}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        className="absolute left-0 top-0"
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
          visibility: scale ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
