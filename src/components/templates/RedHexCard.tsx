"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, QuoteGlyph } from "./layers";
import { DomeBuilding, NetworkLines, roundedPolygonPath } from "./scenes/extra";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline } from "./shared";

export const HEX_W = 1080;
export const HEX_H = 1350;

const NAVY = "#14246b";

const HEX_POINTS: [number, number][] = [
  [520, -8],
  [1090, -8],
  [1090, 668],
  [650, 668],
  [372, 345],
  [372, 292],
];
const HEX_PATH = roundedPolygonPath(HEX_POINTS, 64);

/** Template 11 – inspired by ref_11: red gradient, hexagon photo frame, big quote, white highlight blocks. */
export function RedHexCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);

  return (
    <CardRoot
      width={HEX_W}
      height={HEX_H}
      className="font-baloo text-white"
      style={{ background: "linear-gradient(160deg, #9b1204 0%, #c20d0d 30%, #c4000f 70%, #a8000c 100%)" }}
    >
      {/* ---------- atmosphere (bottom-right) ---------- */}
      <div className="absolute overflow-hidden" style={{ left: 480, top: 840, width: 600, height: 510 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.3}
              maxOpacity={0.85}
              blur={1.5}
              grayscale={0.5}
              brightness={0.85}
            />
            <div className="absolute inset-0" style={{ background: "#d0143c", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <>
            <div className="absolute inset-0 opacity-60">
              <DomeBuilding width={600} height={510} color="#ff5a78" shade="rgba(120,0,30,0.35)" />
            </div>
            <div
              className="absolute"
              style={{ left: 330, top: 190, width: 190, height: 230, background: "#e8274f", opacity: 0.8, transform: "rotate(8deg)" }}
            />
          </>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, #c4000f 0%, rgba(196,0,15,0.5) 40%, rgba(160,0,12,0.35) 100%), linear-gradient(180deg, #c4000f 0%, transparent 30%)" }}
        />
      </div>
      <NetworkLines width={HEX_W} height={HEX_H} />

      {/* ---------- hexagon frame + portrait ---------- */}
      <svg width={HEX_W} height={700} viewBox={`0 0 ${HEX_W} 700`} className="absolute left-0 top-0" aria-hidden>
        <path d={HEX_PATH} fill="#ffffff" transform="translate(0 0)" />
      </svg>
      <div
        className="absolute left-0 top-0"
        style={{
          width: HEX_W,
          height: 700,
          clipPath: `path('${roundedPolygonPath(
            HEX_POINTS.map(([x, y]) => [
              x + (x < 700 ? 12 : 0) - (x > 1000 ? 12 : 0),
              y + (y < 0 ? 12 : 0) - (y > 600 ? 12 : 0),
            ]) as [number, number][],
            54,
          )}')`,
        }}
      >
        <div className="absolute inset-0 overflow-hidden" style={{ background: "#4b1a1f" }}>
          {isCutout ? (
            <div className="absolute" style={{ left: 330, top: 40, width: 700, height: 640 }}>
              <Portrait data={data} mode="cutout" />
            </div>
          ) : (
            <div className="absolute" style={{ left: 372, top: 0, width: 708, height: 680 }}>
              <Portrait data={data} mode="cover" placeholder={{ bg: "#6b2a2f", figure: "#a45a5f" }} />
            </div>
          )}
          <div className="absolute inset-0" style={{ background: "rgba(150,10,20,0.18)", mixBlendMode: "multiply" }} />
        </div>
      </div>

      {/* ---------- big quote ---------- */}
      <div className="absolute" style={{ left: 108, top: 440 }}>
        <QuoteGlyph color="#ffffff" size={130} flip />
      </div>

      {/* ---------- message ---------- */}
      <FitText
        max={60}
        min={26}
        watch={t.message}
        className="absolute flex items-start"
        style={{ left: 108, top: 700, width: 520, height: 440 }}
        innerClassName="bn-pre w-full text-left font-semibold"
        innerStyle={{ lineHeight: 1.5 }}
      >
        {head ? (
          <>
            <RichText text={head} />
            {"\n"}
            <RichText
              text={body}
              highlightClassName="hl-box"
              highlightStyle={{ background: "#ffffff", color: NAVY, padding: "0 0.18em", fontWeight: 700 }}
            />
          </>
        ) : (
          <RichText
            text={body}
            highlightClassName="hl-box"
            highlightStyle={{ background: "#ffffff", color: NAVY, padding: "0 0.18em", fontWeight: 700 }}
          />
        )}
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute flex flex-col items-start" style={{ left: 108, top: 1166 }}>
        <FitText
          max={42}
          min={22}
          watch={t.name}
          className="flex items-center"
          style={{ width: 490, height: 58, background: "#ffffff" }}
          innerClassName="whitespace-nowrap px-4 font-bold"
          innerStyle={{ lineHeight: 1.35, color: "#8f0710" }}
        >
          {t.name}
        </FitText>
        <div
          className="font-hind font-semibold"
          style={{ fontSize: 26, lineHeight: 1.5, color: "#ffd21a", marginTop: 10 }}
        >
          {joinParts([t.designation, t.area])}
        </div>
        {t.extra && (
          <div className="font-hind" style={{ fontSize: 22, lineHeight: 1.4, color: "#ffe3e3", maxWidth: 520 }}>
            {t.extra}
          </div>
        )}
      </div>
    </CardRoot>
  );
}
