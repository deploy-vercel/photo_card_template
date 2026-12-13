"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { StarPattern } from "./scenes/extra";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline } from "./shared";

export const IVORY_W = 1080;
export const IVORY_H = 1350;

const BLUE = "#0b3fb8";

/** Template 8 – inspired by ref_8: ivory geometric paper, bold blue quote, centred portrait over a faded crowd. */
export function IvoryQuoteCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);

  return (
    <CardRoot
      width={IVORY_W}
      height={IVORY_H}
      className="font-baloo"
      style={{ background: "linear-gradient(180deg, #fbf6ee 0%, #fffdfa 45%, #ffffff 100%)", color: "#0a0a0a" }}
    >
      <StarPattern width={IVORY_W} height={IVORY_H} color="rgba(80,100,150,0.11)" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 45% 30% at 0% 8%, rgba(246,206,160,0.55), transparent 70%), radial-gradient(ellipse 45% 35% at 100% 18%, rgba(175,200,245,0.6), transparent 70%)",
        }}
      />

      {/* ---------- quote mark ---------- */}
      <svg width="90" height="70" viewBox="0 0 90 70" className="absolute" style={{ left: 170, top: 108 }} aria-hidden>
        <path d="M0 0H36V30L18 70H0L14 36H0Z M50 0H86V30L68 70H50L64 36H50Z" fill="#0b57ff" />
      </svg>

      {/* ---------- message ---------- */}
      {head && (
        <FitText
          max={84}
          min={36}
          watch={head}
          className="absolute flex items-center justify-center"
          style={{ left: 272, top: 106, width: 760, height: 118 }}
          innerClassName="bn-pre w-full text-left font-extrabold"
          innerStyle={{ lineHeight: 1.3, color: "#0a0a0a" }}
        >
          <RichText text={head} highlightStyle={{ color: BLUE }} />
        </FitText>
      )}
      <FitText
        max={head ? 88 : 80}
        min={30}
        watch={body}
        className="absolute flex items-center justify-center"
        style={{ left: 60, top: head ? 226 : 150, width: 960, height: head ? 290 : 380 }}
        innerClassName="bn-pre w-full text-center font-extrabold"
        innerStyle={{ lineHeight: 1.32, color: BLUE }}
      >
        <RichText text={body} highlightStyle={{ color: "#0a0a0a" }} />
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute inset-x-0 flex flex-col items-center" style={{ top: 548 }}>
        <FitText
          max={42}
          min={22}
          watch={t.name}
          className="flex items-center justify-center"
          style={{ width: 760, height: 62 }}
          innerClassName="flex items-center whitespace-nowrap font-semibold"
          innerStyle={{ lineHeight: 1.35, color: "#0a0a0a" }}
        >
          <span
            className="inline-block"
            style={{ width: "0.9em", height: "0.12em", background: BLUE, marginRight: "0.25em" }}
          />
          {t.name}
        </FitText>
        <div
          className="font-hind text-center font-medium"
          style={{ fontSize: 30, lineHeight: 1.4, color: BLUE }}
        >
          {joinParts([t.designation, t.area])}
        </div>
        {t.extra && (
          <div className="font-hind text-center" style={{ fontSize: 22, lineHeight: 1.4, color: "#334155", maxWidth: 800 }}>
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- bottom atmosphere ---------- */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: 1060, height: 290 }}>
        {data.context ? (
          <ContextPhoto
            asset={data.context}
            strength={data.contextStrength}
            minOpacity={0.3}
            maxOpacity={0.9}
            blur={2}
            grayscale={0.2}
            brightness={0.8}
          />
        ) : (
          <div className="absolute inset-0 opacity-60">
            <CrowdScene width={IVORY_W} height={290} color="#4b5d83" seed={43} rows={3} />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.65) 40%, rgba(220,228,245,0.25) 100%)" }}
        />
      </div>

      {/* ---------- portrait ---------- */}
      {isCutout ? (
        <div className="absolute" style={{ left: 190, top: 640, width: 700, height: 710 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 10px 20px rgba(20,30,70,0.3))" }} />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 190,
            top: 660,
            width: 700,
            height: 690,
            borderRadius: "40px 40px 0 0",
            boxShadow: "0 0 60px rgba(20,30,70,0.12)",
            WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)",
            maskImage: "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#e6ebf7", figure: "#9fb0d6" }} />
        </div>
      )}
    </CardRoot>
  );
}
