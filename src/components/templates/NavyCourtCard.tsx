"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { ColumnsScene, DomeBuilding } from "./scenes/extra";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline } from "./shared";

export const COURT_W = 1080;
export const COURT_H = 1350;

/** Template 10 – inspired by ref_10: deep navy, sky-blue quote bubble, large portrait, tilted landmark photo. */
export function NavyCourtCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);

  return (
    <CardRoot
      width={COURT_W}
      height={COURT_H}
      className="font-baloo text-white"
      style={{ background: "linear-gradient(180deg, #03293f 0%, #05324d 50%, #04304a 100%)" }}
    >
      {/* ---------- atmosphere ---------- */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: 560, height: 790 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.12}
              maxOpacity={0.5}
              blur={2.5}
              grayscale={0.3}
              brightness={0.6}
            />
            <div className="absolute inset-0" style={{ background: "#06395a", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <>
            <div className="absolute inset-0 opacity-45">
              <ColumnsScene width={COURT_W} height={790} color="#0a4a70" />
            </div>
            <div className="absolute inset-x-0 bottom-0 opacity-40" style={{ height: 330 }}>
              <CrowdScene width={COURT_W} height={330} color="#021a2a" seed={61} rows={3} />
            </div>
          </>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #04304a 0%, rgba(4,48,74,0.55) 35%, rgba(3,35,56,0.5) 100%)" }}
        />
      </div>

      {/* ---------- quote bubble ---------- */}
      <svg width="104" height="96" viewBox="0 0 104 96" className="absolute" style={{ left: 104, top: 62 }} aria-hidden>
        <path d="M10 8C40-6 96 6 96 44C96 66 76 82 56 84L22 94L30 72C4 62-6 26 10 8Z" fill="#cfeeff" />
        <path d="M58 30C74 22 98 30 98 52C98 70 84 80 66 82L56 94L58 76C48 66 46 42 58 30Z" fill="#1b6fe0" opacity="0.9" />
      </svg>

      {/* ---------- message ---------- */}
      <FitText
        max={head ? 66 : 80}
        min={30}
        watch={t.message}
        className="absolute flex items-center"
        style={{ left: 214, top: 70, width: 790, height: 420 }}
        innerClassName="bn-pre w-full text-center font-bold"
        innerStyle={{ lineHeight: 1.32 }}
      >
        {head ? (
          <>
            <span style={{ color: "#8ee0ff", fontSize: "0.72em", fontWeight: 600 }}>
              <RichText text={head} highlightStyle={{ color: "#ffffff" }} />
            </span>
            {"\n"}
            <RichText text={body} highlightStyle={{ color: "#ffd36b" }} />
          </>
        ) : (
          <RichText text={body} highlightStyle={{ color: "#ffd36b" }} />
        )}
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute inset-x-0 flex flex-col items-center" style={{ top: 500 }}>
        <FitText
          max={44}
          min={22}
          watch={t.name}
          className="flex items-center justify-center"
          style={{ width: 760, height: 64 }}
          innerClassName="flex items-center whitespace-nowrap font-semibold"
          innerStyle={{ lineHeight: 1.35, color: "#ffe9c4" }}
        >
          <span
            className="inline-block"
            style={{ width: "0.9em", height: "0.12em", background: "#ffe9c4", marginRight: "0.25em" }}
          />
          {t.name}
        </FitText>
        <div className="font-hind text-center font-medium" style={{ fontSize: 28, lineHeight: 1.4 }}>
          {joinParts([t.designation, t.area])}
        </div>
        {t.extra && (
          <div className="font-hind text-center" style={{ fontSize: 22, lineHeight: 1.4, color: "#b9d4e6", maxWidth: 780 }}>
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- tilted landmark photo (bottom-right) ---------- */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: 700,
          top: 980,
          width: 520,
          height: 400,
          transform: "rotate(-14deg)",
          boxShadow: "0 10px 40px rgba(0,10,20,0.5)",
          background: "linear-gradient(180deg, #7a8b96, #aebcc5)",
        }}
      >
        <DomeBuilding width={520} height={400} color="#e9eef1" shade="rgba(70,90,105,0.35)" />
        <div className="absolute inset-0" style={{ background: "rgba(3,41,63,0.28)" }} />
      </div>

      {/* ---------- portrait ---------- */}
      {isCutout ? (
        <div className="absolute" style={{ left: -20, top: 700, width: 800, height: 650 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 12px 24px rgba(0,10,20,0.55))" }} />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 0,
            top: 700,
            width: 740,
            height: 650,
            borderRadius: "0 120px 0 0",
            boxShadow: "0 0 50px rgba(0,10,20,0.55)",
            WebkitMaskImage: "linear-gradient(90deg, #000 85%, transparent 100%)",
            maskImage: "linear-gradient(90deg, #000 85%, transparent 100%)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#0b4468", figure: "#2c7da8" }} />
        </div>
      )}
    </CardRoot>
  );
}
