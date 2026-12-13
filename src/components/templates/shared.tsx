import type { CSSProperties, ReactNode } from "react";
import { FALLBACK_MESSAGE, FALLBACK_NAME } from "@/lib/defaults";
import type { CardContent, CardData } from "@/lib/types";

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

/** Returns the user's text untouched; only empty fields get a fallback. */
export function cardText(content: CardContent) {
  return {
    name: content.name.trim() ? content.name : FALLBACK_NAME,
    message: content.message.trim() ? content.message : FALLBACK_MESSAGE,
    designation: content.designation.trim(),
    area: content.area.trim(),
    extra: content.extra.trim(),
  };
}

/** Joins non-empty parts with the given separator (used for "পদবি, এলাকা"). */
export function joinParts(parts: string[], separator = ", ") {
  return parts.filter(Boolean).join(separator);
}

/* ------------------------------------------------------------------ */
/* Card root                                                           */
/* ------------------------------------------------------------------ */

export function CardRoot({
  width,
  height,
  className = "",
  style,
  children,
}: {
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={`card-root relative overflow-hidden ${className}`}
      style={{ width, height, ...style }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portrait                                                            */
/* ------------------------------------------------------------------ */

interface PortraitProps {
  data: CardData;
  /**
   * cover   – fills the frame (circle / arch / rectangle)
   * cutout  – whole figure standing on the bottom edge of the box
   */
  mode: "cover" | "cutout";
  className?: string;
  style?: CSSProperties;
  /** Colours for the silhouette placeholder (shown before upload) */
  placeholder?: { bg: string; figure: string };
}

/**
 * Renders the uploaded portrait. Never alters the face – it only positions,
 * crops and scales the original pixels (zoom / focal point controls).
 */
export function Portrait({
  data,
  mode,
  className = "",
  style,
  placeholder = { bg: "#1f2937", figure: "#4b5563" },
}: PortraitProps) {
  const { portrait, adjust } = data;

  if (!portrait) {
    return (
      <div
        className={`absolute inset-0 overflow-hidden ${className}`}
        style={{
          background: mode === "cover" ? placeholder.bg : "transparent",
          ...style,
        }}
      >
        <PersonSilhouette color={placeholder.figure} />
      </div>
    );
  }

  if (mode === "cover") {
    const origin = `${adjust.x}% ${adjust.y}%`;
    return (
      <div className={`absolute inset-0 overflow-hidden ${className}`} style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portrait.src}
          alt=""
          draggable={false}
          className="absolute inset-0 block h-full w-full max-w-none select-none"
          style={{
            objectFit: "cover",
            objectPosition: origin,
            transform: `scale(${adjust.zoom})`,
            transformOrigin: origin,
          }}
        />
      </div>
    );
  }

  // cut-out: keep the whole figure, anchored to the bottom edge
  const tx = (adjust.x - 50) * 0.8;
  const ty = (adjust.y - 50) * 0.8;
  return (
    <div className={`absolute inset-0 ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={portrait.src}
        alt=""
        draggable={false}
        className="absolute inset-0 block h-full w-full max-w-none select-none"
        style={{
          objectFit: "contain",
          objectPosition: "50% 100%",
          transform: `translate(${tx}%, ${ty}%) scale(${adjust.zoom})`,
          transformOrigin: "50% 100%",
        }}
      />
    </div>
  );
}

/** Generic bust silhouette used as placeholder before a photo is uploaded. */
export function PersonSilhouette({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMax meet"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <circle cx="200" cy="150" r="78" fill={color} />
      <path
        d="M60 400 C60 300 120 250 200 250 C280 250 340 300 340 400 Z"
        fill={color}
      />
    </svg>
  );
}

/** Small sanitised id for SVG defs (useId output may contain «» or colons). */
export function svgId(raw: string, suffix: string) {
  return `${raw.replace(/[^a-zA-Z0-9_-]/g, "")}-${suffix}`;
}

/**
 * Splits a message into an optional headline (first line) and the rest – only
 * when the user typed more than one line. The text itself is never modified.
 */
export function splitHeadline(message: string): { head: string | null; body: string } {
  const lines = message.split("\n");
  if (lines.length > 1 && lines[0].trim()) {
    const body = lines.slice(1).join("\n").replace(/^\s*\n/, "");
    if (body.trim()) return { head: lines[0], body };
  }
  return { head: null, body: message };
}
