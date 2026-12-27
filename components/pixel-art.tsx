import type { CSSProperties } from "react";

export function PixelDivider({ className }: { className?: string }) {
  return (
    <div className={`pixel-divider ${className ?? ""}`} aria-hidden="true">
      <span />
    </div>
  );
}

const IDENTICON_PALETTES = [
  ["#fbbf24", "#fde68a"],
  ["#f59e0b", "#fcd34d"],
  ["#fb923c", "#fdba74"],
  ["#facc15", "#fef08a"],
  ["#d97706", "#fbbf24"],
  ["#fdba74", "#fed7aa"],
];

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function PixelIdenticon({
  seed,
  size = 64,
  className,
  style,
}: {
  seed: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const hash = hashString(seed);
  const palette = IDENTICON_PALETTES[hash % IDENTICON_PALETTES.length];
  const cells: Array<[number, number]> = [];
  // 5x5 mirrored pattern, leaving a 1px transparent/padded border inside 7x7
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      const bit = (hash >>> ((y * 3 + x) % 29)) & 1;
      const on = bit === 1 || (x === 1 && y === 2) || (x === 2 && y === 0);
      if (!on) continue;
      cells.push([x + 1, y + 1]);
      if (x < 2) cells.push([6 - (x + 1), y + 1]);
    }
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <rect
        x={0}
        y={0}
        width={7}
        height={7}
        fill="var(--color-fd-muted, #1c1917)"
      />
      <rect
        x={0.5}
        y={0.5}
        width={6}
        height={6}
        fill={palette[0]}
        opacity={0.12}
      />
      {cells.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x}
            y={y + 0.15}
            width={1}
            height={1}
            fill="#0c0a09"
            opacity={0.55}
          />
          <rect x={x} y={y} width={1} height={1} fill={palette[0]} />
          {((x * 7 + y * 3) % 5 === 0 || (x === 2 && y === 2)) && (
            <rect x={x} y={y} width={1} height={1} fill={palette[1]} />
          )}
        </g>
      ))}
      <rect x={0} y={0} width={7} height={1} fill="var(--pixel-ink, #1c1917)" />
      <rect x={0} y={6} width={7} height={1} fill="var(--pixel-ink, #1c1917)" />
      <rect x={0} y={0} width={1} height={7} fill="var(--pixel-ink, #1c1917)" />
      <rect x={6} y={0} width={1} height={7} fill="var(--pixel-ink, #1c1917)" />
    </svg>
  );
}
