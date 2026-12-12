import { useId } from "react";
import { seeded } from "./basic";
import { svgId } from "../shared";

/** Sunset field with silhouettes of children & a glowing sun (navy design). */
export function SunsetScene({
  width,
  height,
  seed = 5,
}: {
  width: number;
  height: number;
  seed?: number;
}) {
  const uid = useId();
  const sky = svgId(uid, "sky");
  const sun = svgId(uid, "sun");
  const rand = seeded(seed);
  const figures = Array.from({ length: 7 }, (_, i) => ({
    x: width * (0.06 + i * 0.145 + (rand() - 0.5) * 0.05),
    s: 0.75 + rand() * 0.5,
    lean: (rand() - 0.5) * 16,
  }));
  const ground = height * 0.86;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b1305" />
          <stop offset="0.45" stopColor="#c2410c" />
          <stop offset="0.75" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#7c2d12" />
        </linearGradient>
        <radialGradient id={sun} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbeb" />
          <stop offset="0.25" stopColor="#fde68a" />
          <stop offset="0.6" stopColor="#fbbf24" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={width} height={height} fill={`url(#${sky})`} />
      <circle
        cx={width * 0.55}
        cy={height * 0.2}
        r={height * 0.32}
        fill={`url(#${sun})`}
      />
      <path
        d={`M0 ${ground} Q${width * 0.3} ${ground - 30} ${width * 0.6} ${ground - 8} T${width} ${ground - 18} V${height} H0 Z`}
        fill="#2a0e04"
      />
      {figures.map((f, i) => {
        const h = height * 0.42 * f.s;
        const top = ground - h;
        return (
          <g
            key={i}
            fill="#1c0802"
            transform={`rotate(${f.lean} ${f.x} ${ground})`}
          >
            <circle cx={f.x} cy={top + h * 0.09} r={h * 0.075} />
            <path
              d={`M${f.x - h * 0.1} ${top + h * 0.18} H${f.x + h * 0.1} L${f.x + h * 0.12} ${top + h * 0.55} H${f.x - h * 0.12} Z`}
            />
            <path
              d={`M${f.x - h * 0.08} ${top + h * 0.52} L${f.x - h * 0.2} ${ground} H${f.x - h * 0.12} L${f.x} ${top + h * 0.62} L${f.x + h * 0.12} ${ground} H${f.x + h * 0.2} L${f.x + h * 0.08} ${top + h * 0.52} Z`}
            />
            <path
              d={`M${f.x - h * 0.09} ${top + h * 0.2} L${f.x - h * 0.3} ${top + h * 0.45} L${f.x - h * 0.26} ${top + h * 0.48} L${f.x - h * 0.06} ${top + h * 0.28} Z M${f.x + h * 0.09} ${top + h * 0.2} L${f.x + h * 0.3} ${top + h * 0.4} L${f.x + h * 0.27} ${top + h * 0.44} L${f.x + h * 0.06} ${top + h * 0.28} Z`}
            />
          </g>
        );
      })}
    </svg>
  );
}
