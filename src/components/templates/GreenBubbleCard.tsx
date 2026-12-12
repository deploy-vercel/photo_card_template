"use client";

import { useId } from "react";
import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, QuoteGlyph } from "./layers";
import { TownSketch } from "./scenes/TownSketch";
import { CardRoot, Portrait, cardText, svgId } from "./shared";

export const BUBBLE_W = 1080;
export const BUBBLE_H = 1350;

const GREEN = "#138a4a";
const DEEP = "#0f6b3a";

/** Bubble path: a large ellipse with a tail pointing down-right (as in ref_5). */
const BUBBLE_PATH =
  "M560 56 C846 56 1000 230 1000 460 C1000 600 940 720 840 790 L888 906 L740 845 C684 858 624 864 560 864 C274 864 120 690 120 460 C120 230 274 56 560 56 Z";

/** Template 5 – inspired by ref_5: cream grid paper, green speech bubble, cut-out portrait. */
export function GreenBubbleCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const uid = useId();
  const gridId = svgId(uid, "grid");
  const clipId = svgId(uid, "clip");

  return (
    <CardRoot
      width={BUBBLE_W}
      height={BUBBLE_H}
      className="font-hind"
      style={{
        background: "linear-gradient(180deg, #f8f7df 0%, #f1f3d6 60%, #e7eecb 100%)",
        color: "#1f2a24",
      }}
    >
      {/* soft paper glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 80% 90%, rgba(19,138,74,0.12), transparent 70%), radial-gradient(ellipse 50% 30% at 10% 10%, rgba(163,201,74,0.18), transparent 70%)",
        }}
      />

      {/* ---------- context / sketch, bottom-right ---------- */}
      <div className="absolute" style={{ right: 0, bottom: 0, width: 640, height: 560 }}>
        {data.context ? (
          <ContextPhoto
            asset={data.context}
            strength={data.contextStrength}
            minOpacity={0.2}
            maxOpacity={0.65}
            blur={1}
            grayscale={0.85}
            brightness={1.1}
            saturate={0.6}
            contrast={0.9}
          />
        ) : (
          <div className="absolute inset-0 opacity-45">
            <TownSketch width={640} height={560} color="#5f7a6a" />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #f1f3d6 0%, rgba(241,243,214,0.35) 35%, rgba(231,238,203,0.1) 100%), linear-gradient(90deg, #eef1d2 0%, rgba(238,241,210,0) 40%)",
          }}
        />
      </div>

      {/* ---------- speech bubble ---------- */}
      <svg
        width={BUBBLE_W}
        height={BUBBLE_H}
        viewBox={`0 0 ${BUBBLE_W} ${BUBBLE_H}`}
        className="absolute inset-0"
        aria-hidden
      >
        <defs>
          <pattern id={gridId} width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M44 0H0V44" fill="none" stroke="rgba(31,42,36,0.08)" strokeWidth="1.5" />
          </pattern>
          <clipPath id={clipId}>
            <path d={BUBBLE_PATH} />
          </clipPath>
        </defs>
        {/* offset shadow (ref_5 "paper cut" look) */}
        <path d={BUBBLE_PATH} fill="#7d8478" opacity="0.55" transform="translate(16 18)" />
        <path d={BUBBLE_PATH} fill="#fbfbea" />
        <rect
          width={BUBBLE_W}
          height={BUBBLE_H}
          fill={`url(#${gridId})`}
          clipPath={`url(#${clipId})`}
        />
        <path d={BUBBLE_PATH} fill="none" stroke={GREEN} strokeWidth="10" strokeLinejoin="round" />
      </svg>

      {/* quote badge */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: 150,
          top: 92,
          width: 108,
          height: 108,
          borderRadius: "50%",
          background: "#a3c94a",
          boxShadow: "0 8px 18px rgba(15,107,58,0.25)",
        }}
      >
        <QuoteGlyph color="#ffffff" size={56} flip />
      </div>
      {/* ---------- message ---------- */}
      <FitText
        max={76}
        min={30}
        watch={t.message}
        className="absolute flex items-center justify-center"
        style={{ left: 250, top: 196, width: 620, height: 400 }}
        innerClassName="bn-pre w-full text-center font-anek font-semibold"
        innerStyle={{ lineHeight: 1.4, color: "#232a26" }}
      >
        <RichText
          text={t.message}
          highlightClassName="font-baloo font-extrabold"
          highlightStyle={{ color: GREEN }}
        />
      </FitText>

      {/* ---------- signature inside bubble ---------- */}
      <FitText
        max={46}
        min={24}
        watch={t.name}
        className="absolute flex items-center justify-center"
        style={{ left: 260, top: 606, width: 620, height: 70 }}
        innerClassName="flex items-center whitespace-nowrap font-bold"
        innerStyle={{ lineHeight: 1.35, color: "#1f2a24" }}
      >
        <span
          className="inline-block"
          style={{
            width: "0.8em",
            height: "0.1em",
            background: "#1f2a24",
            marginRight: "0.3em",
          }}
        />
        {t.name}
      </FitText>
      <div
        className="absolute text-center font-semibold"
        style={{ left: 260, top: 678, width: 620, fontSize: 30, lineHeight: 1.35, color: DEEP }}
      >
        {[t.designation, t.area].filter(Boolean).join(", ")}
      </div>
      {t.extra && (
        <div
          className="absolute text-center font-medium"
          style={{
            left: 330,
            top: 724,
            width: 480,
            fontSize: 22,
            lineHeight: 1.4,
            color: "#3f4a43",
          }}
        >
          {t.extra}
        </div>
      )}

      {/* ---------- lime disc + portrait (bottom-left) ---------- */}
      <div
        className="absolute"
        style={{
          left: -60,
          top: 940,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: "radial-gradient(circle at 40% 35%, #b7d867, #9cc244 60%, #86ad34)",
        }}
      />
      {isCutout ? (
        <div className="absolute" style={{ left: 10, bottom: 0, width: 640, height: 600 }}>
          <Portrait
            data={data}
            mode="cutout"
            style={{ filter: "drop-shadow(0 12px 24px rgba(15,60,30,0.3))" }}
          />
        </div>
      ) : (
        <div
          className="absolute"
          style={{
            left: 60,
            bottom: 0,
            width: 500,
            height: 500,
            borderRadius: "28px 28px 0 0",
            padding: "12px 12px 0",
            background: "#ffffff",
            boxShadow: "0 -8px 30px rgba(15,60,30,0.25)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden"
            style={{ borderRadius: "18px 18px 0 0" }}
          >
            <Portrait data={data} mode="cover" placeholder={{ bg: "#d9e8b8", figure: "#8fb64a" }} />
          </div>
        </div>
      )}

      {/* bottom accent bar */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: 14, background: `linear-gradient(90deg, ${DEEP}, #a3c94a)` }}
      />
    </CardRoot>
  );
}
