"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, QuoteGlyph } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { CardRoot, Portrait, cardText, splitHeadline } from "./shared";

export const WHITERED_W = 1050;
export const WHITERED_H = 1200;

const RED = "#e0151c";
const MAROON = "#8a0c12";

/** Template 13 – inspired by ref_13: white newspaper-style quote, red highlights, slanted red crowd band, teal footer. */
export function WhiteRedCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);

  return (
    <CardRoot
      width={WHITERED_W}
      height={WHITERED_H}
      className="font-baloo"
      style={{ background: "#ffffff", color: "#0a0a0a" }}
    >
      {/* ---------- top rule ---------- */}
      <div className="absolute flex items-center" style={{ left: 48, top: 40, right: 0, height: 40 }}>
        <span className="font-hind font-medium" style={{ fontSize: 28, color: "#111" }}>
          {t.area}
        </span>
        <div className="ml-3 h-[3px] flex-1" style={{ background: MAROON }} />
      </div>

      {/* ---------- quote glyph ---------- */}
      <div className="absolute" style={{ left: 120, top: 134 }}>
        <QuoteGlyph color="#a9a9a9" size={130} flip />
      </div>

      {/* ---------- message ---------- */}
      <FitText
        max={80}
        min={30}
        watch={t.message}
        className="absolute flex items-start"
        style={{ left: 120, top: 250, width: 880, height: 440 }}
        innerClassName="bn-pre w-full text-left font-bold"
        innerStyle={{ lineHeight: 1.34, color: "#0a0a0a" }}
      >
        {head ? (
          <>
            <RichText text={head} highlightStyle={{ color: RED }} />
            {"\n"}
            <RichText text={body} highlightStyle={{ color: RED }} />
          </>
        ) : (
          <RichText text={body} highlightStyle={{ color: RED }} />
        )}
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute flex flex-col items-start" style={{ left: 130, top: 722 }}>
        <FitText
          max={44}
          min={22}
          watch={t.name}
          className="flex items-center"
          style={{ width: 490, height: 66, background: MAROON }}
          innerClassName="whitespace-nowrap px-3 font-semibold"
          innerStyle={{ lineHeight: 1.35, color: "#ffffff" }}
        >
          {t.name}
        </FitText>
        {t.extra && (
          <div className="font-hind" style={{ fontSize: 24, lineHeight: 1.7, color: "#222", marginTop: 6, maxWidth: 560 }}>
            {t.extra}
          </div>
        )}
        <div className="font-hind font-semibold" style={{ fontSize: 28, lineHeight: 1.6, color: MAROON }}>
          {[t.designation, t.area].filter(Boolean).join(", ")}
        </div>
      </div>

      {/* ---------- slanted red crowd band ---------- */}
      <div
        className="absolute inset-x-0 overflow-hidden"
        style={{ top: 805, height: 395, clipPath: "polygon(0 8%, 100% 0, 100% 100%, 0 100%)", background: RED }}
      >
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.4}
              maxOpacity={1}
              blur={0.6}
              grayscale={1}
              brightness={0.95}
              contrast={1.1}
            />
            <div className="absolute inset-0" style={{ background: "#ff1a1a", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <div className="absolute inset-0 opacity-80">
            <CrowdScene width={WHITERED_W} height={395} color="#4a0006" seed={71} rows={5} />
          </div>
        )}
        <div className="absolute inset-0" style={{ background: "rgba(200,0,10,0.28)" }} />
      </div>

      {/* ---------- portrait ---------- */}
      {isCutout ? (
        <div className="absolute" style={{ left: 480, top: 640, width: 570, height: 510 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 8px 18px rgba(60,0,4,0.45))" }} />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 640,
            top: 690,
            width: 380,
            height: 460,
            borderRadius: "190px 190px 0 0",
            border: "8px solid #ffffff",
            borderBottom: "none",
            background: "#7a0a10",
            boxShadow: "0 -8px 34px rgba(60,0,4,0.4)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#a30d14", figure: "#d9444a" }} />
        </div>
      )}

      {/* ---------- footer ---------- */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-center"
        style={{ height: 58, background: "#0b4a6a" }}
      >
        <span className="font-hind font-medium" style={{ fontSize: 26, color: "#ffffff" }}>
          {t.area}
        </span>
      </div>
    </CardRoot>
  );
}
