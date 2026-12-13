"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, StarGlyph } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { CardRoot, Portrait, cardText, joinParts, splitHeadline } from "./shared";

export const BLUECARD_W = 1050;
export const BLUECARD_H = 1200;

/** Template 7 – inspired by ref_7: deep blue stage, yellow headline, orange disc with portrait, green footer. */
export function BlueCardCard({ data }: TemplateProps) {
  const t = cardText(data.content);
  const isCutout = data.cutout && !!data.portrait;
  const { head, body } = splitHeadline(t.message);
  const bodyTop = head ? 308 : 210;
  const bodyH = head ? 160 : 270;

  return (
    <CardRoot
      width={BLUECARD_W}
      height={BLUECARD_H}
      className="font-hind text-white"
      style={{ background: "linear-gradient(180deg, #06406f 0%, #0a63a9 38%, #0a5c9e 62%, #05345c 100%)" }}
    >
      {/* ---------- top atmosphere (card / document photo) ---------- */}
      <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: 520 }}>
        {data.context ? (
          <ContextPhoto
            asset={data.context}
            strength={data.contextStrength}
            minOpacity={0.12}
            maxOpacity={0.5}
            blur={3}
            brightness={0.7}
            saturate={0.8}
            position="50% 20%"
          />
        ) : (
          <svg width={BLUECARD_W} height={520} viewBox={`0 0 ${BLUECARD_W} 520`} className="absolute inset-0" aria-hidden>
            <g transform="rotate(-16 600 160)" opacity="0.22">
              <rect x="250" y="10" width="760" height="420" rx="34" fill="#0b4d86" />
              <rect x="320" y="60" width="130" height="90" rx="12" fill="#0a3866" />
              <rect x="780" y="70" width="110" height="82" rx="12" fill="#f4d56a" />
              <rect x="330" y="200" width="320" height="22" rx="8" fill="#9ed1ff" />
              <rect x="330" y="250" width="240" height="22" rx="8" fill="#9ed1ff" />
              <rect x="330" y="300" width="280" height="22" rx="8" fill="#9ed1ff" />
            </g>
          </svg>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(5,52,92,0.55), rgba(6,64,111,0.2) 60%, rgba(10,99,169,0))" }}
        />
      </div>

      {/* ---------- headline ---------- */}
      {head && (
        <FitText
          max={104}
          min={44}
          watch={head}
          className="absolute flex items-center justify-center"
          style={{ left: 90, top: 170, width: 870, height: 136 }}
          innerClassName="bn-pre w-full text-center font-baloo font-extrabold"
          innerStyle={{ lineHeight: 1.25, color: "#ffe600", textShadow: "0 5px 0 rgba(0,40,90,0.4)" }}
        >
          <RichText text={head} highlightStyle={{ color: "#fff7a8" }} />
        </FitText>
      )}
      <FitText
        max={head ? 56 : 66}
        min={26}
        watch={body}
        className="absolute flex items-center justify-center"
        style={{ left: 90, top: bodyTop, width: 870, height: bodyH }}
        innerClassName="bn-pre w-full text-center font-anek font-semibold"
        innerStyle={{ lineHeight: 1.4, color: "#ffffff", textShadow: "0 3px 0 rgba(0,40,90,0.35)" }}
      >
        <RichText text={body} highlightStyle={{ color: "#2ee6ff", fontWeight: 800 }} />
      </FitText>

      {/* swoosh */}
      <svg width="260" height="70" viewBox="0 0 260 70" className="absolute" style={{ left: 440, top: 470 }} aria-hidden>
        <path d="M2 66 C50 30 130 6 258 2 C150 12 70 34 34 66 Z" fill="#ffffff" opacity="0.92" />
      </svg>

      {/* ---------- name & titles ---------- */}
      <FitText
        max={62}
        min={28}
        watch={t.name}
        className="absolute flex items-center justify-center"
        style={{ left: 150, top: 540, width: 750, height: 92 }}
        innerClassName="whitespace-nowrap font-galada"
        innerStyle={{ lineHeight: 1.35, color: "#a6e22e", textShadow: "0 2px 0 rgba(0,40,20,0.45)" }}
      >
        {t.name}
      </FitText>
      <div
        className="absolute text-center font-semibold"
        style={{ left: 100, top: 634, width: 850, fontSize: 28, lineHeight: 1.5, color: "#ffffff" }}
      >
        {joinParts([t.designation])}
        {t.extra && (
          <div className="font-medium" style={{ fontSize: 24, color: "#cfeaff" }}>
            {t.extra}
          </div>
        )}
      </div>

      {/* ---------- crowd atmosphere ---------- */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: 700, height: 440 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.3}
              maxOpacity={0.9}
              blur={1.2}
              brightness={0.85}
              saturate={0.9}
            />
            <div className="absolute inset-0" style={{ background: "#0a6cc4", mixBlendMode: "multiply" }} />
          </>
        ) : (
          <div className="absolute inset-0 opacity-80">
            <CrowdScene width={BLUECARD_W} height={440} color="#05355f" seed={31} rows={4} />
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #0a5c9e 0%, rgba(10,92,158,0.4) 35%, rgba(5,52,92,0.4) 100%)" }}
        />
      </div>

      {/* ---------- orange disc + portrait ---------- */}
      <div
        className="absolute"
        style={{
          left: 232,
          top: 760,
          width: 586,
          height: 586,
          borderRadius: "50%",
          background: "radial-gradient(circle at 40% 30%, #ffa21a, #ff8a00 60%, #f07400)",
        }}
      />
      {isCutout ? (
        <div className="absolute" style={{ left: 205, top: 640, width: 640, height: 560 }}>
          <Portrait
            data={data}
            mode="cutout"
            style={{
              filter:
                "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 12px 20px rgba(0,30,70,0.5))",
            }}
          />
        </div>
      ) : (
        <div
          className="absolute overflow-hidden"
          style={{
            left: 232,
            top: 760,
            width: 586,
            height: 586,
            borderRadius: "50%",
            border: "8px solid #fff",
            boxShadow: "0 12px 40px rgba(0,30,70,0.5)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#ff9d1a", figure: "#c25e00" }} />
        </div>
      )}

      {/* ---------- footer ---------- */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-4"
        style={{ height: 66, background: "#0b3b2a", borderTop: "3px solid #1f7a4e" }}
      >
        <StarGlyph color="#a6e22e" size={26} />
        <span className="font-baloo font-bold" style={{ fontSize: 30, color: "#ffffff", letterSpacing: 0.3 }}>
          {t.area || t.designation}
        </span>
        <StarGlyph color="#a6e22e" size={26} />
      </div>
    </CardRoot>
  );
}
