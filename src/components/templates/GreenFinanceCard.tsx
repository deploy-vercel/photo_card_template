"use client";

import { useId } from "react";
import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto } from "./layers";
import { MoneyBag, WaveBoatScene } from "./scenes/extra";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline, svgId } from "./shared";

export const FINANCE_W = 1080;
export const FINANCE_H = 1350;

const GOLD = "#ffe08a";

/** Template 12 – inspired by ref_12: emerald grid paper, dark head label, gold highlight, pointing portrait at bottom-right. */
export function GreenFinanceCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);
  const uid = useId();
  const gridId = svgId(uid, "grid");

  return (
    <CardRoot
      width={FINANCE_W}
      height={FINANCE_H}
      className="font-baloo text-white"
      style={{ background: "linear-gradient(160deg, #0f8a58 0%, #12966a 45%, #0b6a45 100%)" }}
    >
      {/* grid paper */}
      <svg width={FINANCE_W} height={FINANCE_H} className="absolute inset-0" aria-hidden>
        <defs>
          <pattern id={gridId} width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width={FINANCE_W} height={FINANCE_H} fill={`url(#${gridId})`} />
        {/* big translucent quote-mark slabs */}
        <g fill="rgba(255,255,255,0.28)">
          <polygon points="36,150 190,92 262,360 108,420" />
          <polygon points="222,82 402,22 476,300 296,362" />
        </g>
      </svg>
      <div className="absolute" style={{ left: 886, top: 20, opacity: 0.55 }}>
        <MoneyBag size={190} fill="#0a5c3b" line="#10a56b" />
      </div>

      {/* ---------- bottom-left atmosphere ---------- */}
      <div className="absolute overflow-hidden" style={{ left: 0, top: 1010, width: 640, height: 340 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.25}
              maxOpacity={0.8}
              blur={1.5}
              grayscale={0.3}
              brightness={0.75}
            />
            <div className="absolute inset-0" style={{ background: "#0b6a45", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <div className="absolute inset-0 opacity-70">
            <WaveBoatScene width={640} height={340} color="#0a5b3b" />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #0f9060 0%, rgba(15,144,96,0.45) 35%, rgba(8,90,58,0.35) 100%), linear-gradient(90deg, transparent 70%, #0d7a52 100%)" }}
        />
      </div>

      {/* ---------- message ---------- */}
      <FitText
        max={86}
        min={34}
        watch={t.message}
        className="absolute flex items-start"
        style={{ left: 70, top: 292, width: 940, height: 620 }}
        innerClassName="bn-pre w-full text-left font-extrabold"
        innerStyle={{ lineHeight: 1.35 }}
      >
        {head ? (
          <>
            <span
              className="hl-box"
              style={{ background: "#084a33", color: "#ffffff", padding: "0 0.22em", borderRadius: "0.18em" }}
            >
              <RichText text={head} highlightStyle={{ color: GOLD }} />
            </span>
            {"\n"}
            <span style={{ color: GOLD }}>
              <RichText text={body} highlightStyle={{ color: "#ffffff" }} />
            </span>
          </>
        ) : (
          <RichText text={body} highlightStyle={{ color: GOLD }} />
        )}
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute" style={{ left: 94, top: 1190, width: 646, height: 4, background: "#ffffff" }} />
      <div className="absolute flex flex-col items-start" style={{ left: 94, top: 1246 }}>
        <FitText
          max={46}
          min={22}
          watch={t.name}
          className="flex items-center"
          style={{ width: 660, height: 66 }}
          innerClassName="inline-block whitespace-nowrap px-3 font-bold"
          innerStyle={{ lineHeight: 1.35, background: "#fff1a8", color: "#0b3d28" }}
        >
          {t.name}
        </FitText>
        <div className="font-hind font-medium" style={{ fontSize: 28, lineHeight: 1.55, marginTop: 6 }}>
          {joinParts([t.designation, t.area])}
        </div>
        {t.extra && (
          <div className="font-hind" style={{ fontSize: 24, lineHeight: 1.45, color: "#d3f5e3", maxWidth: 660 }}>
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- portrait ---------- */}
      {isCutout ? (
        <div className="absolute" style={{ left: 600, top: 900, width: 520, height: 450 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 10px 22px rgba(0,40,25,0.5))" }} />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 730,
            top: 930,
            width: 370,
            height: 420,
            borderRadius: "200px 200px 0 0",
            border: "8px solid #ffe08a",
            borderBottom: "none",
            background: "#0b6a45",
            boxShadow: "0 -10px 40px rgba(0,40,25,0.45)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#0e7d52", figure: "#35b27f" }} />
        </div>
      )}
    </CardRoot>
  );
}
