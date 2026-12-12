"use client";

import { RichText } from "@/lib/richText";
import type { TemplateProps } from "@/lib/types";
import { FitText } from "./FitText";
import { ContextPhoto, PinGlyph, QuoteGlyph } from "./layers";
import { SkylineScene } from "./scenes/basic";
import { CardRoot, Portrait, cardText } from "./shared";

export const TEAL_W = 1080;
export const TEAL_H = 1080;

/** Template 1 – inspired by ref_1: dark teal stage, ringed portrait, quote on the right. */
export function TealStageCard({ data }: TemplateProps) {
  const t = cardText(data.content);

  return (
    <CardRoot
      width={TEAL_W}
      height={TEAL_H}
      className="font-hind text-white"
      style={{
        background:
          "linear-gradient(140deg, #0b4a47 0%, #06302e 28%, #020c0c 58%, #000000 100%)",
      }}
    >
      {/* ---------- lower atmosphere ---------- */}
      <div className="absolute inset-x-0 bottom-0" style={{ height: 600 }}>
        {data.context ? (
          <ContextPhoto
            asset={data.context}
            strength={data.contextStrength}
            minOpacity={0.25}
            maxOpacity={0.85}
            blur={1.2}
            brightness={0.62}
            saturate={0.85}
          />
        ) : (
          <>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 70% at 70% 100%, rgba(20,184,166,0.35), transparent 70%)",
              }}
            />
            <div className="absolute inset-0 opacity-90">
              <SkylineScene width={TEAL_W} height={600} color="#062625" windowColor="#facc15" />
            </div>
          </>
        )}
        {/* fade the atmosphere into the black top */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #000 0%, rgba(0,0,0,0.72) 22%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </div>

      {/* ---------- diagonal teal light beams (ref_1 signature) ---------- */}
      <div
        className="absolute"
        style={{
          left: -140,
          top: 470,
          width: 900,
          height: 150,
          transform: "rotate(-24deg)",
          background:
            "linear-gradient(90deg, rgba(20,184,166,0.0), rgba(20,184,166,0.55) 35%, rgba(13,148,136,0.0))",
        }}
      />
      <div
        className="absolute"
        style={{
          left: -120,
          top: 640,
          width: 760,
          height: 46,
          transform: "rotate(-24deg)",
          background:
            "linear-gradient(90deg, rgba(45,212,191,0), rgba(45,212,191,0.45) 40%, rgba(45,212,191,0))",
        }}
      />
      <div
        className="absolute"
        style={{
          right: -260,
          top: -180,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(13,148,136,0.28), transparent 65%)",
        }}
      />

      {/* ---------- portrait in teal ring ---------- */}
      <div
        className="absolute"
        style={{
          left: 48,
          top: 52,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "linear-gradient(150deg, #2dd4bf, #0f766e 45%, #064e4b)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.65), 0 0 0 6px rgba(45,212,191,0.12)",
        }}
      >
        <div
          className="absolute overflow-hidden"
          style={{
            inset: 26,
            borderRadius: "50%",
            background: "radial-gradient(circle at 50% 35%, #134e4a, #031716)",
            boxShadow: "inset 0 0 0 4px rgba(0,0,0,0.35)",
          }}
        >
          <Portrait data={data} mode="cover" placeholder={{ bg: "#0f2f2d", figure: "#1f5c57" }} />
        </div>
      </div>
      {/* orbit accent */}
      <div
        className="absolute"
        style={{
          left: 28,
          top: 32,
          width: 540,
          height: 540,
          borderRadius: "50%",
          border: "2px dashed rgba(94,234,212,0.35)",
        }}
      />
      {/* ---------- message ---------- */}
      <div
        className="absolute flex items-center gap-3"
        style={{ left: 588, top: 92, width: 448 }}
      >
        <div
          style={{
            height: 5,
            width: 300,
            background: "linear-gradient(90deg,#e7f26b,#a3e635)",
          }}
        />
        <QuoteGlyph color="#e7f26b" size={44} />
      </div>
      <FitText
        max={44}
        min={22}
        watch={t.message}
        className="absolute flex items-center"
        style={{ left: 588, top: 140, width: 448, height: 300 }}
        innerClassName="bn-pre w-full font-medium"
        innerStyle={{ lineHeight: 1.55 }}
      >
        <RichText
          text={t.message}
          highlightClassName="font-bold"
          highlightStyle={{ color: "#e7f26b" }}
        />
      </FitText>

      {/* ---------- name & designation ---------- */}
      <FitText
        max={62}
        min={30}
        watch={t.name}
        className="absolute flex items-end justify-end"
        style={{ left: 588, top: 452, width: 448, height: 92 }}
        innerClassName="whitespace-nowrap font-galada"
        innerStyle={{
          color: "#facc15",
          lineHeight: 1.4,
          textShadow: "0 4px 14px rgba(0,0,0,0.6)",
        }}
      >
        {t.name}
      </FitText>
      <div
        className="absolute flex flex-col items-end text-right"
        style={{ left: 588, top: 548, width: 448 }}
      >
        {t.designation && (
          <div className="font-semibold" style={{ fontSize: 34, lineHeight: 1.3 }}>
            {t.designation}
          </div>
        )}
        {t.area && (
          <div
            className="mt-2 flex items-center gap-2 font-medium"
            style={{ fontSize: 26, lineHeight: 1.3, color: "#99f6e4" }}
          >
            <PinGlyph color="#2dd4bf" size={26} />
            {t.area}
          </div>
        )}
      </div>

      {/* ---------- optional extra line ---------- */}
      {t.extra && (
        <div
          className="absolute inset-x-0 flex justify-center"
          style={{ bottom: 44 }}
        >
          <div
            className="rounded-full px-10 py-3 text-center font-semibold"
            style={{
              maxWidth: 900,
              fontSize: 30,
              lineHeight: 1.45,
              background:
                "linear-gradient(90deg, rgba(15,118,110,0.92), rgba(6,78,75,0.92))",
              border: "2px solid rgba(94,234,212,0.55)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
            }}
          >
            {t.extra}
          </div>
        </div>
      )}
    </CardRoot>
  );
}
