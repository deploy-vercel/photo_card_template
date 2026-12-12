/**
 * Built-in vector "atmosphere" scenes. They replace the contextual photo when
 * the user does not upload one, so no template ever looks empty.
 * All shapes are deterministic (seeded) so preview and export are identical.
 */

export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Night-time town skyline with lit windows (teal stage design). */
export function SkylineScene({
  width,
  height,
  color = "#0b3b3a",
  windowColor = "#f5d27a",
  seed = 7,
}: {
  width: number;
  height: number;
  color?: string;
  windowColor?: string;
  seed?: number;
}) {
  const rand = seeded(seed);
  const buildings: { x: number; w: number; h: number }[] = [];
  let x = -10;
  while (x < width) {
    const w = 50 + rand() * 110;
    const h = height * (0.25 + rand() * 0.6);
    buildings.push({ x, w, h });
    x += w + 4 + rand() * 10;
  }
  const windows: { x: number; y: number; o: number }[] = [];
  buildings.forEach((b) => {
    for (let wy = height - b.h + 22; wy < height - 20; wy += 30) {
      for (let wx = b.x + 12; wx < b.x + b.w - 16; wx += 24) {
        if (rand() > 0.58) windows.push({ x: wx, y: wy, o: 0.25 + rand() * 0.6 });
      }
    }
  });
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      {buildings.map((b, i) => (
        <rect key={i} x={b.x} y={height - b.h} width={b.w} height={b.h} fill={color} />
      ))}
      {windows.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width={9} height={13} fill={windowColor} opacity={w.o} />
      ))}
    </svg>
  );
}

/** Rally crowd silhouettes with raised hands (red rally design). */
export function CrowdScene({
  width,
  height,
  color = "#3a0006",
  seed = 11,
  rows = 4,
}: {
  width: number;
  height: number;
  color?: string;
  seed?: number;
  rows?: number;
}) {
  const rand = seeded(seed);
  const people: { cx: number; cy: number; r: number; o: number; hand: number }[] = [];
  for (let row = 0; row < rows; row += 1) {
    const r = 26 + row * 12;
    const baseY = height * (0.35 + (row / rows) * 0.62);
    let cx = -r + rand() * r;
    while (cx < width + r) {
      people.push({
        cx,
        cy: baseY + (rand() - 0.5) * 20,
        r: r * (0.85 + rand() * 0.3),
        o: 0.35 + (row / rows) * 0.65,
        hand: rand() > 0.82 ? (rand() > 0.5 ? 1 : -1) : 0,
      });
      cx += r * (1.7 + rand() * 0.8);
    }
  }
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      {people.map((p, i) => (
        <g key={i} fill={color} opacity={p.o}>
          <circle cx={p.cx} cy={p.cy} r={p.r * 0.55} />
          <path
            d={`M${p.cx - p.r * 1.1} ${height} Q${p.cx - p.r * 1.05} ${p.cy + p.r * 0.7} ${p.cx} ${p.cy + p.r * 0.65} Q${p.cx + p.r * 1.05} ${p.cy + p.r * 0.7} ${p.cx + p.r * 1.1} ${height} Z`}
          />
          {p.hand !== 0 && (
            <path
              d={`M${p.cx + p.hand * p.r * 0.7} ${p.cy + p.r} L${p.cx + p.hand * p.r * 1.2} ${p.cy - p.r * 1.6} L${p.cx + p.hand * p.r * 1.55} ${p.cy - p.r * 1.5} L${p.cx + p.hand * p.r * 1.15} ${p.cy + p.r * 1.1} Z`}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
