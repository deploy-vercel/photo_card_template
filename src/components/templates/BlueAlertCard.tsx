"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline } from "./shared";

export const ALERT_W = 1080;
export const ALERT_H = 1350;

const YELLOW = "#ffd84d";
const UNDERLINE = {
  textDecoration: "underline",
  textDecorationColor: "#27c8ff",
  textDecorationThickness: "0.06em",
  textUnderlineOffset: "0.22em",
} as const;

/** Template 9 – inspired by ref_9: royal blue poster, yellow quote tab, underlined key phrase, cyan portrait disc. */
export function BlueAlertCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);

  return (
    <CardRoot
      width={ALERT_W}
      height={ALERT_H}
      className="font-baloo text-white"
      style={{ background: "linear-gradient(180deg, #0a58c4 0%, #0b64d0 50%, #0950b4 100%)" }}
    >
      {/* ---------- atmosphere ---------- */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: 480, height: 800 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.15}
              maxOpacity={0.6}
              blur={2.5}
              grayscale={0.5}
              brightness={0.8}
            />
            <div className="absolute inset-0" style={{ background: "#0b5ccc", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <div className="absolute inset-0 opacity-30">
            <CrowdScene width={ALERT_W} height={800} color="#063b8a" seed={57} rows={4} />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0b64d0 0%, rgba(11,100,208,0.55) 25%, rgba(9,80,180,0.4) 100%), linear-gradient(90deg, rgba(8,70,160,0.5), transparent 30%, transparent 70%, rgba(8,70,160,0.5))",
          }}
        />
      </div>

      {/* ---------- quote tab ---------- */}
      <svg width="50" height="74" viewBox="0 0 50 74" className="absolute" style={{ left: 156, top: 94 }} aria-hidden>
        <path d="M0 0H50V30L26 74H0Z" fill={YELLOW} />
      </svg>

      {/* ---------- message ---------- */}
      <FitText
        max={86}
        min={32}
        watch={t.message}
        className="absolute flex items-center justify-center"
        style={{ left: 60, top: 150, width: 960, height: 430 }}
        innerClassName="bn-pre w-full text-center font-extrabold"
        innerStyle={{ lineHeight: 1.3, color: head ? "#ffffff" : YELLOW }}
      >
        {head ? (
          <>
            <RichText text={head} highlightStyle={{ color: YELLOW }} />
            {"\n"}
            <span style={{ color: YELLOW }}>
              <RichText text={body} highlightStyle={UNDERLINE} />
            </span>
          </>
        ) : (
          <RichText text={body} highlightStyle={{ color: "#ffffff", ...UNDERLINE }} />
        )}
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute inset-x-0 flex flex-col items-center" style={{ top: 612 }}>
        <FitText
          max={40}
          min={22}
          watch={t.name}
          className="flex items-center justify-center"
          style={{ width: 760, height: 58 }}
          innerClassName="flex items-center whitespace-nowrap font-semibold"
          innerStyle={{ lineHeight: 1.35, color: YELLOW }}
        >
          <span
            className="inline-block"
            style={{ width: "0.7em", height: "0.12em", background: YELLOW, marginRight: "0.25em" }}
          />
          {t.name}
        </FitText>
        <div className="font-hind text-center font-medium" style={{ fontSize: 28, lineHeight: 1.4 }}>
          {joinParts([t.designation, t.area])}
        </div>
        {t.extra && (
          <div className="font-hind text-center" style={{ fontSize: 22, lineHeight: 1.4, color: "#cfe3ff", maxWidth: 760 }}>
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- cyan disc + portrait ---------- */}
      <div
        className="absolute"
        style={{ left: 290, top: 730, width: 500, height: 500, borderRadius: "50%", background: "#0fc7ff" }}
      />
      {isCutout ? (
        <div className="absolute" style={{ left: 120, top: 660, width: 840, height: 600 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 12px 24px rgba(0,30,90,0.45))" }} />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 290,
            top: 730,
            width: 500,
            height: 500,
            borderRadius: "50%",
            border: "8px solid #0fc7ff",
            boxShadow: "0 14px 40px rgba(0,30,90,0.45)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#3dd6ff", figure: "#0b64d0" }} />
        </div>
      )}

      {/* ---------- yellow bottom tab ---------- */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-center"
        style={{
          height: 110,
          background: YELLOW,
          borderRadius: "48px 48px 0 0",
          boxShadow: "0 -10px 40px rgba(0,30,90,0.3)",
        }}
      >
        <span className="font-baloo font-extrabold" style={{ fontSize: 40, color: "#0a3d8f" }}>
          {t.area || t.designation}
        </span>
      </div>
    </CardRoot>
  );
}
