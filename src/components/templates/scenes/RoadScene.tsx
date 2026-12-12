import { useId } from "react";
import { seeded } from "./basic";
import { svgId } from "../shared";

/** Perspective town road with street lights and buildings (red quote design). */
export function RoadScene({
  width,
  height,
  seed = 3,
}: {
  width: number;
  height: number;
  seed?: number;
}) {
  const uid = useId();
  const glow = svgId(uid, "glow");
  const rand = seeded(seed);
  const vx = width * 0.5;
  const vy = height * 0.42;
  const blocks = Array.from({ length: 14 }, (_, i) => {
    const left = i < 7;
    const k = left ? i : i - 7;
    const w = 70 + rand() * 60;
    const x = left ? k * (vx / 7) - 10 : vx + k * (vx / 7) + 10;
    const distance = Math.abs(x + w / 2 - vx) / width;
    const h = height * (0.28 + rand() * 0.42) * (1.35 - distance);
    return { x, w, h };
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      <defs>
        <radialGradient id={glow} cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#ffd2b0" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#ff6a4a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#4a0004" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={width} height={height} fill="#5c0008" />
      <rect width={width} height={height} fill={`url(#${glow})`} />
      {blocks.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={vy + height * 0.08 - b.h}
          width={b.w}
          height={b.h + height}
          fill="#3a0005"
          opacity={0.85}
        />
      ))}
      <path
        d={`M${vx - 6} ${vy} L${vx + 6} ${vy} L${width * 0.95} ${height} L${width * 0.05} ${height} Z`}
        fill="#2a0003"
      />
      {Array.from({ length: 6 }, (_, i) => {
        const t1 = (i + 0.2) / 6;
        const t2 = (i + 0.6) / 6;
        const y1 = vy + (height - vy) * t1 * t1;
        const y2 = vy + (height - vy) * t2 * t2;
        const w1 = 2 + 10 * t1 * t1;
        const w2 = 2 + 10 * t2 * t2;
        return (
          <path
            key={i}
            d={`M${vx - w1} ${y1} L${vx + w1} ${y1} L${vx + w2} ${y2} L${vx - w2} ${y2} Z`}
            fill="#ffb199"
            opacity={0.6}
          />
        );
      })}
      {[0.18, 0.32, 0.68, 0.82].map((p, i) => {
        const x = width * p;
        const top = vy - Math.abs(p - 0.5) * height * 0.9;
        return (
          <g key={i}>
            <rect x={x - 3} y={top} width={6} height={height - top} fill="#2a0003" />
            <circle cx={x} cy={top} r={14} fill="#ffe2c4" opacity={0.85} />
            <circle cx={x} cy={top} r={42} fill="#ffb07a" opacity={0.18} />
          </g>
        );
      })}
    </svg>
  );
}
