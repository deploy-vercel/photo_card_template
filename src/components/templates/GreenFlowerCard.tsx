"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, QuoteGlyph } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { Flowers } from "./scenes/extra";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline } from "./shared";

export const FLOWER_W = 1170;
export const FLOWER_H = 1440;

const GREEN = "#0a8a3a";
const RED = "#d3101b";

/** Template 14 – inspired by ref_14: white-to-green fade, red/black quote, crowd band, portrait with flowers. */
export function GreenFlowerCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);

  return (
    <CardRoot
      width={FLOWER_W}
      height={FLOWER_H}
      className="font-baloo"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #ffffff 20%, #e7f2ea 50%, #cfe6d6 64%, #0a6b34 64.2%, #0a6b34 100%)",
        color: "#0a0a0a",
      }}
    >
      {/* ---------- crowd band ---------- */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: 926, height: 514 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.35}
              maxOpacity={1}
              blur={0.8}
              grayscale={1}
              brightness={0.95}
              contrast={1.1}
            />
            <div className="absolute inset-0" style={{ background: "#0d8a41", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <div className="absolute inset-0 opacity-85">
            <CrowdScene width={FLOWER_W} height={514} color="#03381a" seed={83} rows={5} />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(10,107,52,0.55), rgba(10,107,52,0.2) 40%, rgba(5,60,28,0.5))" }}
        />
      </div>

      {/* ---------- name panel fade (right) ---------- */}
      <div
        className="absolute"
        style={{
          left: 560,
          top: 678,
          width: 610,
          height: 140,
          background: "linear-gradient(90deg, rgba(10,138,58,0.0), rgba(10,138,58,0.28) 40%, rgba(10,138,58,0.5))",
        }}
      />

      {/* ---------- quote glyph ---------- */}
      <div className="absolute" style={{ left: 530, top: 64 }}>
        <QuoteGlyph color={GREEN} size={106} />
      </div>

      {/* ---------- message ---------- */}
      <FitText
        max={72}
        min={30}
        watch={t.message}
        className="absolute flex items-center justify-center"
        style={{ left: 100, top: 210, width: 970, height: 360 }}
        innerClassName="bn-pre w-full text-center font-extrabold"
        innerStyle={{ lineHeight: 1.22 }}
      >
        {head ? (
          <>
            <span style={{ color: RED }}>
              <RichText text={head} highlightStyle={{ color: "#0a0a0a" }} />
            </span>
            {"\n"}
            <span style={{ color: "#0a0a0a", fontSize: "0.88em" }}>
              <RichText text={body} highlightStyle={{ color: RED }} />
            </span>
          </>
        ) : (
          <RichText text={body} highlightStyle={{ color: RED }} />
        )}
      </FitText>

      {/* ---------- signature ---------- */}
      <div className="absolute flex flex-col items-center" style={{ left: 560, top: 692, width: 590 }}>
        <FitText
          max={36}
          min={20}
          watch={t.name}
          className="flex items-center justify-center"
          style={{ width: 590, height: 52 }}
          innerClassName="whitespace-nowrap font-bold"
          innerStyle={{ lineHeight: 1.35, color: RED }}
        >
          {t.name}
        </FitText>
        <div className="font-hind text-center font-medium" style={{ fontSize: 22, lineHeight: 1.45, color: "#14301f" }}>
          {joinParts([t.designation, t.area])}
        </div>
        {t.extra && (
          <div className="font-hind text-center" style={{ fontSize: 20, lineHeight: 1.4, color: "#14301f", maxWidth: 560 }}>
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- portrait ---------- */}
      {isCutout ? (
        <div className="absolute" style={{ left: -20, top: 600, width: 640, height: 840 }}>
          <Portrait data={data} mode="cutout" style={{ filter: "drop-shadow(0 8px 18px rgba(0,40,20,0.4))" }} />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 0,
            top: 600,
            width: 600,
            height: 840,
            borderRadius: "0 300px 0 0",
            background: "#0a6b34",
            WebkitMaskImage: "linear-gradient(180deg, #000 80%, transparent 100%)",
            maskImage: "linear-gradient(180deg, #000 80%, transparent 100%)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#d7ead9", figure: "#5aa575" }} />
        </div>
      )}

      {/* ---------- flowers (foreground) ---------- */}
      <div className="absolute inset-x-0 bottom-0" style={{ height: 300 }}>
        <div className="absolute" style={{ left: 0, top: 0, width: 760, height: 300 }}>
          <Flowers width={760} height={300} />
        </div>
      </div>
    </CardRoot>
  );
}
