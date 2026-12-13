import { useId } from "react";
import { svgId } from "../shared";
import { seeded } from "./basic";

/**
 * Extra built-in vector scenes / helpers used by the second batch of
 * templates (6 – 14). Everything is deterministic so the preview and the
 * exported PNG are identical.
 */

/** Rounded polygon path (used for the hexagon photo frame). */
export function roundedPolygonPath(pts: [number, number][], radius: number) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i += 1) {
    const p0 = pts[(i + n - 1) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const v1 = [p0[0] - p1[0], p0[1] - p1[1]];
    const v2 = [p2[0] - p1[0], p2[1] - p1[1]];
    const l1 = Math.hypot(v1[0], v1[1]);
    const l2 = Math.hypot(v2[0], v2[1]);
    const r = Math.min(radius, l1 / 2, l2 / 2);
    const a = [p1[0] + (v1[0] / l1) * r, p1[1] + (v1[1] / l1) * r];
    const b = [p1[0] + (v2[0] / l2) * r, p1[1] + (v2[1] / l2) * r];
    d += `${i === 0 ? "M" : "L"}${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${p1[0]} ${p1[1]} ${b[0].toFixed(1)} ${b[1].toFixed(1)} `;
  }
  return `${d}Z`;
}

/** Curved "globe" grid lines (maroon quote design). */
export function PerspectiveGrid({
  width,
  height,
  color = "rgba(255,255,255,0.1)",
  cols = 10,
  rows = 12,
}: {
  width: number;
  height: number;
  color?: string;
  cols?: number;
  rows?: number;
}) {
  const cx = width / 2;
  const cy = height / 2;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      {Array.from({ length: cols + 1 }, (_, i) => {
        const x = (width * i) / cols;
        const bow = (x - cx) * 0.07;
        return (
          <path
            key={`v${i}`}
            d={`M${x - bow} 0 Q${x + bow} ${cy} ${x - bow} ${height}`}
            fill="none"
            stroke={color}
            strokeWidth={2}
          />
        );
      })}
      {Array.from({ length: rows + 1 }, (_, i) => {
        const y = (height * i) / rows;
        const bow = (y - cy) * 0.05;
        return (
          <path
            key={`h${i}`}
            d={`M0 ${y - bow} Q${cx} ${y + bow} ${width} ${y - bow}`}
            fill="none"
            stroke={color}
            strokeWidth={2}
          />
        );
      })}
    </svg>
  );
}

/** Soft geometric tile pattern (ivory design). */
export function StarPattern({
  width,
  height,
  color = "rgba(90,110,150,0.13)",
}: {
  width: number;
  height: number;
  color?: string;
}) {
  const uid = useId();
  const id = svgId(uid, "star");
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      <defs>
        <pattern id={id} width="150" height="150" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="2">
            <rect x="25" y="25" width="100" height="100" />
            <polygon points="75,8 142,75 75,142 8,75" />
            <circle cx="75" cy="75" r="26" />
            <path d="M0 0L25 25M150 0L125 25M0 150L25 125M150 150L125 125" />
            <path d="M75 8V0M75 142V150M8 75H0M142 75H150" />
          </g>
        </pattern>
      </defs>
      <rect width={width} height={height} fill={`url(#${id})`} />
    </svg>
  );
}

/** Classical building with columns and a dome (court / parliament look). */
export function DomeBuilding({
  width,
  height,
  color = "#ffffff",
  shade = "rgba(0,0,0,0.18)",
}: {
  width: number;
  height: number;
  color?: string;
  shade?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMax meet"
      className="absolute inset-0"
      aria-hidden
    >
      <rect x="198" y="26" width="4" height="26" fill={color} />
      <circle cx="200" cy="24" r="6" fill={color} />
      <path d="M140 128A60 60 0 0 1 260 128Z" fill={color} />
      <rect x="150" y="104" width="100" height="26" fill={color} />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={`d${i}`} x={157 + i * 14} y="108" width="5" height="18" fill={shade} />
      ))}
      <rect x="40" y="126" width="320" height="22" fill={color} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={`c${i}`}>
          <rect x={58 + i * 34} y="148" width="16" height="92" fill={color} />
          <rect x={72 + i * 34} y="148" width="4" height="92" fill={shade} />
        </g>
      ))}
      <rect x="30" y="240" width="340" height="16" fill={color} />
      <rect x="14" y="256" width="372" height="16" fill={color} />
      <rect x="0" y="272" width="400" height="28" fill={color} />
    </svg>
  );
}

/** Tall columns – "institution" backdrop (navy design). */
export function ColumnsScene({
  width,
  height,
  color = "#0b4468",
  seed = 5,
}: {
  width: number;
  height: number;
  color?: string;
  seed?: number;
}) {
  const rand = seeded(seed);
  const count = 7;
  const gap = width / count;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      {Array.from({ length: count }, (_, i) => (
        <g key={i} opacity={0.55 + rand() * 0.35}>
          <rect x={i * gap + gap * 0.22} y={0} width={gap * 0.56} height={height} fill={color} />
          <rect x={i * gap + gap * 0.16} y={0} width={gap * 0.68} height={26} fill={color} />
        </g>
      ))}
    </svg>
  );
}

/** Waves with a small cargo boat – used as the green finance background. */
export function WaveBoatScene({
  width,
  height,
  color = "#0a5b3b",
}: {
  width: number;
  height: number;
  color?: string;
}) {
  const bx = width * 0.42;
  const by = height * 0.52;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      <g fill={color}>
        <path d={`M${bx - 190} ${by} L${bx + 200} ${by} L${bx + 150} ${by + 62} L${bx - 140} ${by + 62} Z`} />
        <rect x={bx - 70} y={by - 64} width={120} height={64} rx={6} />
        <rect x={bx - 52} y={by - 100} width={56} height={36} rx={5} />
        <rect x={bx + 70} y={by - 40} width={26} height={40} rx={3} />
        <rect x={bx + 104} y={by - 34} width={26} height={34} rx={3} />
        <rect x={bx - 160} y={by - 28} width={34} height={28} rx={3} />
        <circle cx={bx + 190} cy={by + 40} r={24} />
      </g>
      {[0.66, 0.74, 0.82, 0.9].map((p, i) => (
        <path
          key={i}
          d={`M0 ${height * p} ${Array.from({ length: 9 }, (_, k) => `Q${(k + 0.5) * (width / 9)} ${height * p + (k % 2 ? 16 : -16)} ${(k + 1) * (width / 9)} ${height * p}`).join(" ")}`}
          fill="none"
          stroke={color}
          strokeWidth={5}
          opacity={0.9 - i * 0.15}
        />
      ))}
    </svg>
  );
}

/** Taka money bag. */
export function MoneyBag({
  size,
  fill,
  line,
}: {
  size: number;
  fill: string;
  line: string;
}) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 200 240" aria-hidden>
      <path
        fill={fill}
        d="M70 30C60 10 80 0 90 14C96 6 112 6 118 14C128 0 148 10 134 30C150 40 150 52 140 60C190 90 200 150 180 200C165 235 40 235 20 200C0 150 10 90 60 60C50 52 50 40 70 30Z"
      />
      <circle cx="100" cy="150" r="42" fill="none" stroke={line} strokeWidth="5" />
      <text
        x="100"
        y="168"
        textAnchor="middle"
        fontSize="54"
        fontWeight="700"
        fill={line}
        style={{ fontFamily: "var(--nf-hind), sans-serif" }}
      >
        ৳
      </text>
    </svg>
  );
}

/** Yellow flower bouquet and leaves (foreground of the green/white design). */
export function Flowers({
  width,
  height,
  seed = 21,
}: {
  width: number;
  height: number;
  seed?: number;
}) {
  const rand = seeded(seed);
  const leaves = Array.from({ length: 11 }, () => ({
    x: rand() * width * 0.95,
    y: height * (0.25 + rand() * 0.55),
    rx: 34 + rand() * 34,
    ry: 14 + rand() * 12,
    rot: -70 + rand() * 140,
    c: rand() > 0.5 ? "#3f8f3a" : "#2f7a35",
  }));
  const blooms = Array.from({ length: 10 }, (_, i) => ({
    x: (width * (i + 0.5)) / 10 + (rand() - 0.5) * 36,
    y: height * (0.55 + rand() * 0.38),
    r: 24 + rand() * 20,
    c: i % 3 === 0 ? "#fff3a6" : "#ffd83a",
  }));
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      {leaves.map((l, i) => (
        <ellipse
          key={`l${i}`}
          cx={l.x}
          cy={l.y}
          rx={l.rx}
          ry={l.ry}
          fill={l.c}
          transform={`rotate(${l.rot} ${l.x} ${l.y})`}
        />
      ))}
      {blooms.map((b, i) => (
        <g key={`b${i}`}>
          {Array.from({ length: 6 }, (_, k) => {
            const px = b.x + Math.cos((k * Math.PI) / 3) * b.r * 0.62;
            const py = b.y + Math.sin((k * Math.PI) / 3) * b.r * 0.62;
            return (
              <ellipse
                key={k}
                cx={px}
                cy={py}
                rx={b.r * 0.55}
                ry={b.r * 0.4}
                fill={b.c}
                transform={`rotate(${k * 60} ${px} ${py})`}
              />
            );
          })}
          <circle cx={b.x} cy={b.y} r={b.r * 0.3} fill="#f3b61f" />
        </g>
      ))}
    </svg>
  );
}

/** Polygonal network lines with dots (red hexagon design). */
export function NetworkLines({
  width,
  height,
  color = "rgba(255,255,255,0.6)",
}: {
  width: number;
  height: number;
  color?: string;
}) {
  const nodes: [number, number][] = [
    [width * 0.88, height * 0.0],
    [width * 0.78, height * 0.17],
    [width * 0.97, height * 0.12],
    [width * 0.62, height * 0.42],
    [width * 0.98, height * 0.5],
    [width * 0.4, height * 0.9],
    [width * 0.95, height * 1.0],
  ];
  const links: [number, number][] = [
    [0, 1],
    [1, 3],
    [2, 4],
    [3, 4],
    [3, 5],
    [4, 6],
    [1, 4],
  ];
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={color}
          strokeWidth={2.5}
        />
      ))}
      {[3, 5].map((i) => (
        <circle key={i} cx={nodes[i][0]} cy={nodes[i][1]} r={14} fill="#d8c3d8" />
      ))}
    </svg>
  );
}
