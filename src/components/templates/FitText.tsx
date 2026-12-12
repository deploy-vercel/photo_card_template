"use client";

import type { CSSProperties, ReactNode } from "react";
import { useAutoFit } from "@/lib/useAutoFit";

interface FitTextProps {
  /** Largest font size in px (native card coordinates) */
  max: number;
  /** Smallest font size in px */
  min: number;
  /** Changes whenever the content changes (usually the text itself) */
  watch: string;
  /** Classes for the fixed-size box (must define width & height) */
  className?: string;
  style?: CSSProperties;
  innerClassName?: string;
  innerStyle?: CSSProperties;
  children: ReactNode;
}

/**
 * A fixed-size text box whose font-size automatically shrinks so long Bangla
 * text never overflows or gets clipped. Children should use `em` sizes.
 */
export function FitText({
  max,
  min,
  watch,
  className = "",
  style,
  innerClassName = "",
  innerStyle,
  children,
}: FitTextProps) {
  const { boxRef, contentRef } = useAutoFit({ max, min, watch });
  return (
    <div ref={boxRef} className={className} style={{ fontSize: max, ...style }}>
      <div ref={contentRef} className={innerClassName} style={innerStyle}>
        {children}
      </div>
    </div>
  );
}
