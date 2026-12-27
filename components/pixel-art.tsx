import type { CSSProperties } from "react";

const LOGO_ROWS = [
  ".........",
  ".XX...XX.",
  ".XXX.XXX.",
  "..XXXXX..",
  "...XXX...",
  "..XXXXX..",
  ".XXX.XXX.",
  ".XX...XX.",
  ".........",
];

function rowsToPath(rows: string[], char = "X"): string {
  const parts: string[] = [];
  rows.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === char) parts.push(`M${x} ${y}h1v1h-1z`);
    });
  });
  return parts.join("");
}

const LOGO_PATH = rowsToPath(LOGO_ROWS);

export function PixelLogo({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const cols = LOGO_ROWS[0].length;
  const rows = LOGO_ROWS.length;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cols + 1} ${rows + 1}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* hard pixel shadow */}
      <path
        d={LOGO_PATH}
        transform="translate(1 1)"
        fill="var(--pixel-ink, #1c1917)"
      />
      <path d={LOGO_PATH} fill="var(--pixel-accent, #f59e0b)" />
      {/* small icing highlights */}
      <g fill="#fef3c7">
        <rect x={1} y={1} width={1} height={1} />
        <rect x={2} y={2} width={1} height={1} />
        <rect x={3} y={3} width={1} height={1} />
      </g>
    </svg>
  );
}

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
