"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, StarGlyph } from "./layers";
import { CrowdScene } from "./scenes/basic";
import { CardRoot, Portrait, cardText } from "./shared";

export const RALLY_W = 1080;
export const RALLY_H = 1080;

/** Template 2 – inspired by ref_2: crimson rally poster, crowd atmosphere, yellow signature. */
export function RedRallyCard({ data }: TemplateProps) {
  const t = cardText(data.content);

  return (
    <CardRoot
      width={RALLY_W}
      height={RALLY_H}
      className="font-anek text-white"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 70% 30%, #f21d24 0%, #c80d14 45%, #7a0309 100%)",
      }}
    >
      {/* ---------- crowd atmosphere (bottom half) ---------- */}
      <div className="absolute inset-x-0 bottom-0" style={{ height: 600 }}>
        {data.context ? (
          <>
            <ContextPhoto
              asset={data.context}
              strength={data.contextStrength}
              minOpacity={0.35}
              maxOpacity={1}
              blur={0.6}
              grayscale={1}
              brightness={0.85}
              contrast={1.15}
            />
            <div
              className="absolute inset-0"
              style={{ background: "#d4111a", mixBlendMode: "multiply" }}
            />
          </>
        ) : (
          <>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 50% 60% at 50% 30%, rgba(255,180,120,0.35), transparent 70%)",
              }}
            />
            <CrowdScene width={RALLY_W} height={600} color="#4a0207" rows={5} />
          </>
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #d0121a 0%, rgba(200,13,20,0.55) 28%, rgba(120,4,10,0.15) 60%, rgba(60,0,4,0.55) 100%)",
          }}
        />
      </div>

      {/* light rays */}
      <div
        className="absolute"
        style={{
          left: 380,
          top: -200,
          width: 900,
          height: 900,
          background:
            "repeating-conic-gradient(from 200deg at 50% 50%, rgba(255,255,255,0.05) 0deg 6deg, transparent 6deg 18deg)",
          borderRadius: "50%",
        }}
      />

      {/* ---------- circular portrait with silver ring ---------- */}
      <div
        className="absolute"
        style={{
          left: 54,
          top: 52,
          width: 390,
          height: 390,
          borderRadius: "50%",
          background: "linear-gradient(160deg, #f3f4f6, #9ca3af 50%, #6b7280)",
          boxShadow: "0 24px 60px rgba(60,0,4,0.55)",
        }}
      >
        <div
          className="absolute overflow-hidden"
          style={{ inset: 16, borderRadius: "50%", background: "#7f1d1d" }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#991b1b", figure: "#dc2626" }} />
        </div>
      </div>

      {/* ---------- message ---------- */}
      <FitText
        max={66}
        min={28}
        watch={t.message}
        className="absolute flex items-center"
        style={{ left: 470, top: 70, width: 566, height: 370 }}
        innerClassName="bn-pre w-full text-right font-bold"
        innerStyle={{ lineHeight: 1.32, textShadow: "0 3px 10px rgba(80,0,4,0.45)" }}
      >
        <RichText text={t.message} highlightStyle={{ color: "#fde047" }} />
      </FitText>

      {/* ---------- yellow rule + name ---------- */}
      <FitText
        max={70}
        min={32}
        watch={t.name}
        className="absolute flex items-center"
        style={{ left: 48, top: 456, width: 988, height: 104 }}
        innerClassName="flex w-full items-center whitespace-nowrap"
      >
        <span
          className="block flex-1"
          style={{
            minWidth: 80,
            height: 6,
            marginRight: "0.3em",
            background: "linear-gradient(90deg, rgba(253,224,71,0.2), #fde047)",
          }}
        />
        <span
          className="font-galada"
          style={{
            color: "#fde047",
            lineHeight: 1.4,
            textShadow: "0 4px 14px rgba(80,0,4,0.5)",
          }}
        >
          {t.name}
        </span>
      </FitText>

      <div
        className="absolute flex flex-col items-end text-right"
        style={{ right: 44, top: 560, width: 700 }}
      >
        {t.designation && (
          <div
            className="font-galada"
            style={{ fontSize: 46, lineHeight: 1.35, color: "#fde047" }}
          >
            {t.designation}
          </div>
        )}
        {t.area && (
          <div
            className="mt-2 rounded-md px-5 font-semibold"
            style={{
              fontSize: 28,
              lineHeight: 1.6,
              color: "#b91c1c",
              background: "#fde047",
              boxShadow: "0 8px 20px rgba(60,0,4,0.4)",
            }}
          >
            {t.area}
          </div>
        )}
      </div>

      {/* ---------- optional extra slogan ribbon ---------- */}
      {t.extra && (
        <div
          className="absolute inset-x-0 flex items-center justify-center gap-4"
          style={{
            bottom: 0,
            height: 92,
            background: "linear-gradient(90deg, #7a0309, #b10a12 50%, #7a0309)",
            borderTop: "4px solid #fde047",
          }}
        >
          <StarGlyph color="#fde047" size={28} />
          <FitText
            max={36}
            min={18}
            watch={t.extra}
            className="flex items-center justify-center"
            style={{ width: 860, height: 80 }}
            innerClassName="whitespace-nowrap font-bold"
            innerStyle={{ lineHeight: 1.5 }}
          >
            {t.extra}
          </FitText>
          <StarGlyph color="#fde047" size={28} />
        </div>
      )}
    </CardRoot>
  );
}
