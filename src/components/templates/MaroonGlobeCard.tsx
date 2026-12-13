"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, QuoteGlyph } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { PerspectiveGrid } from "./scenes/extra";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline } from "./shared";

export const MAROON_W = 1080;
export const MAROON_H = 1350;

const BAND = "#7c0d19";

/** Template 6 – inspired by ref_6: maroon globe grid, white quote badge, headline band, waving portrait. */
export function MaroonGlobeCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);
  const bodyTop = head ? 340 : 250;
  const bodyHeight = head ? 300 : 400;

  return (
    <CardRoot
      width={MAROON_W}
      height={MAROON_H}
      className="font-baloo text-white"
      style={{ background: "linear-gradient(180deg, #680b17 0%, #5f0914 55%, #4a0710 100%)" }}
    >
      <PerspectiveGrid width={MAROON_W} height={MAROON_H} color="rgba(255,255,255,0.085)" cols={10} rows={13} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 35% at 50% 20%, rgba(255,80,90,0.18), transparent 70%), radial-gradient(ellipse 100% 40% at 50% 100%, rgba(20,0,4,0.65), transparent 70%)",
        }}
      />

      {/* ---------- atmosphere band (bottom) ---------- */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: 1030, height: 320 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.35}
              maxOpacity={0.95}
              blur={1.2}
              grayscale={0.5}
              brightness={0.85}
            />
            <div className="absolute inset-0" style={{ background: "#a3121f", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <div className="absolute inset-0 opacity-70">
            <CrowdScene width={MAROON_W} height={320} color="#2e050b" seed={19} rows={3} />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #5f0914 0%, rgba(95,9,20,0.55) 40%, rgba(74,7,16,0.35) 100%), linear-gradient(90deg, transparent 30%, rgba(74,7,16,0.55) 50%, transparent 70%)",
          }}
        />
      </div>

      {/* ---------- quote badge ---------- */}
      <div
        className="absolute flex items-center justify-center"
        style={{ left: 488, top: 76, width: 104, height: 104, borderRadius: "50%", background: "#ffffff" }}
      >
        <QuoteGlyph color="#680b17" size={58} flip style={{ marginTop: -2 }} />
      </div>

      {/* ---------- headline band ---------- */}
      {head && (
        <FitText
          max={60}
          min={26}
          watch={head}
          className="absolute flex items-center justify-center"
          style={{ left: 38, top: 226, width: 1004, height: 88, background: BAND }}
          innerClassName="bn-pre w-full px-6 text-center font-bold"
          innerStyle={{ lineHeight: 1.35 }}
        >
          <RichText text={head} highlightStyle={{ color: "#ffd36b" }} />
        </FitText>
      )}

      {/* ---------- message ---------- */}
      <FitText
        max={64}
        min={28}
        watch={body}
        className="absolute flex items-center justify-center"
        style={{ left: 70, top: bodyTop, width: 940, height: bodyHeight }}
        innerClassName="bn-pre w-full text-center font-bold"
        innerStyle={{ lineHeight: 1.45 }}
      >
        <RichText
          text={body}
          highlightClassName="hl-box"
          highlightStyle={{ background: BAND, padding: "0 0.25em", color: "#ffd36b" }}
        />
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute inset-x-0 flex flex-col items-center" style={{ top: 664 }}>
        <FitText
          max={44}
          min={22}
          watch={t.name}
          className="flex items-center justify-center"
          style={{ width: 760, height: 64 }}
          innerClassName="flex items-center whitespace-nowrap font-semibold"
          innerStyle={{ lineHeight: 1.35 }}
        >
          <span
            className="inline-block"
            style={{ width: "1.1em", height: "0.12em", background: "#fff", marginRight: "0.3em" }}
          />
          {t.name}
        </FitText>
        <div className="font-hind font-medium text-center" style={{ fontSize: 28, lineHeight: 1.4, color: "#ffe9e9" }}>
          {joinParts([t.designation, t.area])}
        </div>
        {t.extra && (
          <div
            className="font-hind text-center"
            style={{ fontSize: 22, lineHeight: 1.4, color: "#f5c6c9", maxWidth: 760 }}
          >
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- portrait ---------- */}
      {isCutout ? (
        <div className="absolute" style={{ left: 190, top: 720, width: 700, height: 630 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 14px 26px rgba(20,0,4,0.55))" }} />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 270,
            top: 790,
            width: 540,
            height: 560,
            borderRadius: "270px 270px 0 0",
            border: "8px solid rgba(255,235,235,0.9)",
            borderBottom: "none",
            background: "#4a0710",
            boxShadow: "0 -10px 50px rgba(20,0,4,0.55)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#7c0d19", figure: "#a3121f" }} />
        </div>
      )}
    </CardRoot>
  );
}
