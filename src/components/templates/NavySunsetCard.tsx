"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, QuoteGlyph } from "./layers";
import { SunsetScene } from "./scenes/SunsetScene";
import { CardRoot, Portrait, cardText, joinParts } from "./shared";

export const NAVY_W = 1080;
export const NAVY_H = 1350;

const ARC_Y = 470; // where the curved divider sits

/** Template 3 – inspired by ref_3: photo banner on top, curved periwinkle arc, navy quote panel. */
export function NavySunsetCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const subtitle = joinParts([t.designation, t.area]);
  const curve = `M0 ${ARC_Y - 120} Q${NAVY_W / 2} ${ARC_Y + 230} ${NAVY_W} ${ARC_Y - 120}`;

  return (
    <CardRoot
      width={NAVY_W}
      height={NAVY_H}
      className="font-hind text-white"
      style={{ background: "linear-gradient(180deg, #0c2457 0%, #0a1f4d 55%, #071638 100%)" }}
    >
      {/* ---------- top banner (context photo or sunset scene) ---------- */}
      <div className="absolute inset-x-0 top-0" style={{ height: ARC_Y + 140 }}>
        {data.context ? (
          <>
            <div className="absolute inset-0" style={{ background: "#1e1b4b" }} />
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.4}
              maxOpacity={1}
              blur={0.8}
              brightness={0.8}
              saturate={1.05}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(12,36,87,0.15) 0%, rgba(12,36,87,0.25) 50%, rgba(12,36,87,0.7) 100%)",
              }}
            />
          </>
        ) : (
          <SunsetScene width={NAVY_W} height={ARC_Y + 140} />
        )}
      </div>

      {/* ---------- navy body with curved top ---------- */}
      <svg
        width={NAVY_W}
        height={NAVY_H}
        viewBox={`0 0 ${NAVY_W} ${NAVY_H}`}
        className="absolute inset-0"
        aria-hidden
      >
        <path d={`${curve} V${NAVY_H} H0 Z`} fill="#0b2152" />
        <path d={curve} fill="none" stroke="#8b93f5" strokeWidth={16} />
        <path
          d={`M0 ${ARC_Y - 92} Q${NAVY_W / 2} ${ARC_Y + 258} ${NAVY_W} ${ARC_Y - 92}`}
          fill="none"
          stroke="rgba(139,147,245,0.25)"
          strokeWidth={3}
        />
      </svg>

      {/* subtle pattern on the body */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top: ARC_Y + 120,
          backgroundImage:
            "radial-gradient(rgba(139,147,245,0.09) 1.6px, transparent 1.6px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* ---------- circular portrait ---------- */}
      <div
        className="absolute"
        style={{
          left: NAVY_W / 2 - 205,
          top: 200,
          width: 410,
          height: 410,
          borderRadius: "50%",
          background: "linear-gradient(160deg, #c7cbff, #8b93f5 55%, #6c74e8)",
          boxShadow: "0 26px 60px rgba(4,10,30,0.6)",
        }}
      >
        <div
          className="absolute overflow-hidden"
          style={{
            inset: 14,
            borderRadius: "50%",
            background: "#1e293b",
            boxShadow: "0 0 0 8px #e5e7ff",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#1e2a5a", figure: "#3b4a8a" }} />
        </div>
      </div>

      {/* ---------- message ---------- */}
      <FitText
        max={62}
        min={28}
        watch={t.message}
        className="absolute flex items-center justify-center"
        style={{ left: 80, top: 650, width: 920, height: 330 }}
        innerClassName="bn-pre bn-balance w-full text-center font-semibold"
        innerStyle={{ lineHeight: 1.45 }}
      >
        <RichText text={t.message} highlightStyle={{ color: "#fde047" }} />
      </FitText>

      {/* ---------- quote divider ---------- */}
      <div
        className="absolute flex items-center justify-center gap-6"
        style={{ left: 0, right: 0, top: 1000 }}
      >
        <div style={{ height: 3, width: 260, background: "linear-gradient(90deg, transparent, #fde047)" }} />
        <QuoteGlyph color="#ffffff" size={52} flip />
        <div style={{ height: 3, width: 260, background: "linear-gradient(90deg, #fde047, transparent)" }} />
      </div>

      {/* ---------- signature ---------- */}
      <FitText
        max={60}
        min={30}
        watch={t.name}
        className="absolute flex items-center justify-center"
        style={{ left: 80, top: 1056, width: 920, height: 86 }}
        innerClassName="whitespace-nowrap font-anek font-bold"
        innerStyle={{ color: "#38bdf8", lineHeight: 1.35 }}
      >
        {t.name}
      </FitText>
      {subtitle && (
        <div
          className="absolute text-center font-medium"
          style={{ left: 80, top: 1144, width: 920, fontSize: 32, lineHeight: 1.35, color: "#e2e8f0" }}
        >
          {subtitle}
        </div>
      )}

      {/* ---------- footer strip ---------- */}
      <div
        className="absolute inset-x-0 flex items-center justify-center"
        style={{
          bottom: 40,
          height: 64,
          background: "linear-gradient(90deg, #4c0519, #7f1d1d 50%, #4c0519)",
        }}
      >
        <FitText
          max={28}
          min={16}
          watch={t.extra || t.area}
          className="flex items-center justify-center"
          style={{ width: 960, height: 60 }}
          innerClassName="whitespace-nowrap font-medium"
          innerStyle={{ lineHeight: 1.4, color: "#fde68a" }}
        >
          {t.extra || "★ ভোট দিন, উন্নয়নের সাথে থাকুন ★"}
        </FitText>
      </div>
    </CardRoot>
  );
}
