import { seeded } from "./basic";

/** Pencil-sketch town illustration (cream speech-bubble design). */
export function TownSketch({
  width,
  height,
  seed = 9,
  color = "#6b7f74",
}: {
  width: number;
  height: number;
  seed?: number;
  color?: string;
}) {
  const rand = seeded(seed);
  const houses = Array.from({ length: 7 }, (_, i) => {
    const w = 90 + rand() * 70;
    const h = 90 + rand() * 120;
    return { x: i * (width / 6.2) - 20 + rand() * 20, w, h, roof: rand() > 0.45 };
  });
  const trees = Array.from({ length: 5 }, () => ({
    x: rand() * width,
    r: 28 + rand() * 26,
  }));
  const grass = Array.from({ length: 30 }, (_, i) => ({
    x: i * (width / 30),
    dx: 18 + rand() * 20,
    dy: 8 + rand() * 10,
  }));
  const base = height * 0.92;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0"
      aria-hidden
    >
      <g
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {houses.map((h, i) => (
          <g key={i}>
            <rect x={h.x} y={base - h.h} width={h.w} height={h.h} />
            {h.roof ? (
              <path
                d={`M${h.x - 10} ${base - h.h} L${h.x + h.w / 2} ${base - h.h - 55} L${h.x + h.w + 10} ${base - h.h}`}
              />
            ) : (
              <path
                d={`M${h.x - 6} ${base - h.h} H${h.x + h.w + 6}`}
                strokeWidth={6}
              />
            )}
            {Array.from({ length: Math.floor(h.h / 50) }, (_, r) => (
              <g key={r}>
                <rect x={h.x + 16} y={base - h.h + 18 + r * 46} width={20} height={24} />
                <rect
                  x={h.x + h.w - 36}
                  y={base - h.h + 18 + r * 46}
                  width={20}
                  height={24}
                />
              </g>
            ))}
            <rect x={h.x + h.w / 2 - 12} y={base - 40} width={24} height={40} />
          </g>
        ))}
        {trees.map((t, i) => (
          <g key={i}>
            <path d={`M${t.x} ${base} V${base - t.r * 1.6}`} strokeWidth={5} />
            <circle cx={t.x} cy={base - t.r * 2} r={t.r} />
            <circle cx={t.x - t.r * 0.6} cy={base - t.r * 1.6} r={t.r * 0.7} />
            <circle cx={t.x + t.r * 0.6} cy={base - t.r * 1.7} r={t.r * 0.7} />
          </g>
        ))}
        <path d={`M0 ${base} H${width}`} strokeWidth={4} />
        {grass.map((g, i) => (
          <path
            key={i}
            d={`M${g.x} ${base + 10} l${g.dx} ${g.dy}`}
            strokeWidth={2}
            opacity={0.6}
          />
        ))}
      </g>
    </svg>
  );
}
