"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, QuoteGlyph } from "./layers";
import { RoadScene } from "./scenes/RoadScene";
import { CardRoot, Portrait, cardText } from "./shared";

export const CRIMSON_W = 1080;
export const CRIMSON_H = 1350;

const BAND_TOP = 830;
const BAND_H = 380;

/** Template 4 – inspired by ref_4: bold red quote poster, halftone texture, cut-out portrait. */
export function CrimsonQuoteCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;

  return (
    <CardRoot
      width={CRIMSON_W}
      height={CRIMSON_H}
      className="font-baloo text-white"
      style={{ background: "linear-gradient(180deg, #d4040f 0%, #c1020b 60%, #a00008 100%)" }}
    >
      {/* halftone dot texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(90,0,4,0.28) 2.2px, transparent 2.4px)",
          backgroundSize: "15px 15px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 22%, rgba(255,70,60,0.35), transparent 70%), radial-gradient(ellipse 90% 40% at 50% 100%, rgba(60,0,3,0.55), transparent 70%)",
        }}
      />

      {/* ---------- context band behind the portrait ---------- */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: BAND_TOP, height: BAND_H }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.4}
              maxOpacity={1}
              blur={1}
              grayscale={0.6}
              brightness={0.9}
            />
            <div className="absolute inset-0" style={{ background: "#e11d2a", mixBlendMode: "multiply" }} />
            <div className="absolute inset-0" style={{ background: "rgba(120,0,6,0.25)" }} />
          </>
        ) : (
          <RoadScene width={CRIMSON_W} height={BAND_H} />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(160,0,8,0.85) 0%, transparent 18%, transparent 82%, rgba(160,0,8,0.85) 100%), linear-gradient(180deg, rgba(193,2,11,0.6), transparent 25%, transparent 80%, rgba(160,0,8,0.9))",
          }}
        />
      </div>

      {/* ---------- big quote glyph ---------- */}
      <div className="absolute" style={{ left: 64, top: 70 }}>
        <QuoteGlyph color="rgba(255,228,220,0.75)" size={120} flip />
      </div>

      {/* ---------- headline message ---------- */}
      <FitText
        max={74}
        min={32}
        watch={t.message}
        className="absolute flex items-center justify-center"
        style={{ left: 70, top: 170, width: 940, height: 400 }}
        innerClassName="bn-pre w-full text-center font-bold"
        innerStyle={{ lineHeight: 1.5, color: "#fff4e0", textShadow: "0 3px 0 rgba(90,0,4,0.35)" }}
      >
        <RichText
          text={t.message}
          highlightClassName="hl-box"
          highlightStyle={{
            background: "#7a0008",
            color: "#ffffff",
            padding: "0 0.28em",
            boxShadow: "0 0.08em 0 rgba(0,0,0,0.25)",
          }}
        />
      </FitText>

      {/* ---------- signature block (right) ---------- */}
      <div className="absolute flex flex-col items-end" style={{ right: 56, top: 600, width: 460 }}>
        <FitText
          max={54}
          min={26}
          watch={t.name}
          className="flex items-center justify-end"
          style={{ width: 460, height: 78 }}
          innerClassName="flex items-center whitespace-nowrap font-bold"
          innerStyle={{ lineHeight: 1.35 }}
        >
          <span
            className="inline-block"
            style={{ width: "0.9em", height: "0.12em", background: "#fff", marginRight: "0.25em" }}
          />
          {t.name}
        </FitText>
        <div className="font-hind font-semibold text-right" style={{ fontSize: 28, lineHeight: 1.45, color: "#ffe4e0" }}>
          {[t.designation, t.area].filter(Boolean).join(", ")}
        </div>
        {t.extra && (
          <div className="font-hind font-medium text-right" style={{ fontSize: 24, lineHeight: 1.45, color: "#fecaca", maxWidth: 460 }}>
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- portrait ---------- */}
      {isCutout ? (
        <div className="absolute" style={{ left: -30, bottom: 0, width: 720, height: 740 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 18px 30px rgba(50,0,3,0.55))" }} />
        </div>
      ) : (
        <div
          className="absolute"
          style={{
            left: 70,
            bottom: 0,
            width: 480,
            height: 590,
            borderRadius: "240px 240px 0 0",
            background: "linear-gradient(180deg, #fff4e0, #fca5a5)",
            padding: "14px 14px 0",
            boxShadow: "0 -10px 50px rgba(50,0,3,0.5)",
          }}
        >
          <div
            className="relative h-full w-full overflow-hidden"
            style={{ borderRadius: "226px 226px 0 0", background: "#7f1d1d" }}
          >
            <Portrait data={data} mode="cover" placeholder={{ bg: "#991b1b", figure: "#dc2626" }} />
            <div
              className="absolute inset-x-0 bottom-0"
              style={{ height: 120, background: "linear-gradient(180deg, transparent, rgba(122,0,8,0.65))" }}
            />
          </div>
        </div>
      )}

      {/* bottom red base */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: 22, background: "linear-gradient(90deg, #7a0008, #fff4e0 50%, #7a0008)" }}
      />
    </CardRoot>
  );
}
