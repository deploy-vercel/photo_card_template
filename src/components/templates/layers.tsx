import type { CSSProperties } from "react";
import type { ImageAsset } from "@/lib/types";

/* ------------------------------------------------------------------ */
/* Contextual background photo                                         */
/* ------------------------------------------------------------------ */

interface ContextPhotoProps {
  asset: ImageAsset;
  /** 0 – 100 slider value */
  strength: number;
  minOpacity?: number;
  maxOpacity?: number;
  blur?: number;
  grayscale?: number;
  brightness?: number;
  saturate?: number;
  contrast?: number;
  position?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Atmosphere layer – the contextual photo is always muted (opacity, blur,
 * brightness) so it never competes with the portrait or the text.
 */
export function ContextPhoto({
  asset,
  strength,
  minOpacity = 0.15,
  maxOpacity = 0.8,
  blur = 1.5,
  grayscale = 0,
  brightness = 0.7,
  saturate = 0.9,
  contrast = 1,
  position = "50% 50%",
  className = "absolute inset-0",
  style,
}: ContextPhotoProps) {
  const opacity = minOpacity + ((maxOpacity - minOpacity) * strength) / 100;
  return (
    <div className={`overflow-hidden ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.src}
        alt=""
        draggable={false}
        className="absolute inset-0 block h-full w-full max-w-none"
        style={{
          objectFit: "cover",
          objectPosition: position,
          opacity,
          filter: `blur(${blur}px) grayscale(${grayscale}) brightness(${brightness}) saturate(${saturate}) contrast(${contrast})`,
          // slight overscale hides the soft edge produced by blur()
          transform: blur > 0 ? "scale(1.06)" : undefined,
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Glyphs (SVG so they never depend on font coverage)                  */
/* ------------------------------------------------------------------ */

export function QuoteGlyph({
  color,
  size,
  flip = false,
  style,
}: {
  color: string;
  size: number;
  flip?: boolean;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size * 0.78}
      viewBox="0 0 100 78"
      aria-hidden
      style={{ transform: flip ? "scale(-1, -1)" : undefined, ...style }}
    >
      <path
        fill={color}
        d="M0 78V46C0 20 12 5 38 0l4 10C28 15 22 24 21 36h19v42H0Zm55 0V46c0-26 12-41 38-46l4 10c-14 5-20 14-21 26h19v42H55Z"
      />
    </svg>
  );
}

export function PinGlyph({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        fill={color}
        d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
      />
    </svg>
  );
}

export function StarGlyph({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        fill={color}
        d="M12 1.5 14.6 8.6 22 9.2l-5.7 4.9 1.8 7.4L12 17.6l-6.1 3.9 1.8-7.4L2 9.2l7.4-.6L12 1.5Z"
      />
    </svg>
  );
}
