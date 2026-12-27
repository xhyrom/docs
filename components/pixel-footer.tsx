const COLORS: Record<string, string> = {
  Y: "#ffb900",
  A: "#f59e0b",
  D: "#1c1917",
  W: "#fafaf9",
  S: "#d6d3d1",
  R: "#e5484d",
  N: "#12100e",
  G: "#57534e",
  P: "#fb923c",
  T: "#55664a",
  t: "#43533b",
  B: "#5a4132",
  C: "#fef3c7",
  M: "#8f8a84",
};

const BLOB = [
  "..Y........Y..",
  ".YYY......YYY.",
  ".YYYYYYYYYYYY.",
  "YYYYYYYYYYYYYY",
  "YYDDYYYYYYDDYY",
  "YYDDYYYYYYDDYY",
  "YYYYYYDDYYYYYY",
  "YYYYYYYYYYYYYY",
  ".YYYYYYYYYYYY.",
];

const HAT = ["....RRRR..", "...RRRRRR.", "..WWWWWWW.", "..WWWWWWW."];

const SNOWMAN = [
  "..DDD..",
  ".DDDDD.",
  "..WWW..",
  ".WDWDW.",
  "..WPW..",
  "..WWW..",
  ".WWWWW.",
  "WWWWWWW",
  "WWWWWWW",
  ".WWWWW.",
];

const PINE = [
  "....TT....",
  "...TTTT...",
  "..TTTTTT..",
  "....BB....",
  "...TTTT...",
  "..TTTTTT..",
  ".TTTTTTTT.",
  "....BB....",
  "...TTTT...",
  "..TTTTTT..",
  ".TTTTTTTT.",
  "TTTTTTTTTT",
  "....BB....",
];

function Sprite({
  rows,
  x,
  y,
  className,
}: {
  rows: string[];
  x: number;
  y: number;
  className?: string;
}) {
  const cells: Array<{ x: number; y: number; fill: string }> = [];
  rows.forEach((row, rowIndex) => {
    [...row].forEach((cell, colIndex) => {
      const fill = COLORS[cell];
      if (fill) cells.push({ x: x + colIndex, y: y + rowIndex, fill });
    });
  });

  return (
    <g className={className} shapeRendering="crispEdges">
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={1}
          height={1}
          fill={cell.fill}
        />
      ))}
    </g>
  );
}

function Hill({
  offset,
  amplitude,
  period,
  color,
  base,
}: {
  offset: number;
  amplitude: number;
  period: number;
  color: string;
  base: number;
}) {
  const columns = [];
  for (let x = 0; x < 360; x += 4) {
    const top = Math.round(base + Math.sin((x + offset) / period) * amplitude);
    columns.push(
      <rect key={x} x={x} y={top} width={4} height={56 - top} fill={color} />,
    );
  }
  return <g shapeRendering="crispEdges">{columns}</g>;
}

const STARS = Array.from({ length: 30 }, (_, index) => ({
  x: (index * 43 + 17) % 176,
  y: (index * 17 + 5) % 20,
  color: index % 7 === 0 ? COLORS.A : index % 4 === 0 ? COLORS.S : COLORS.C,
  plus: index % 9 === 0,
}));

const TREES = [
  { x: 26, y: 17 },
  { x: 148, y: 19 },
];

const FLOWERS = [
  { x: 48, y: 37, color: COLORS.C },
  { x: 66, y: 39, color: COLORS.Y },
  { x: 92, y: 38, color: COLORS.C },
  { x: 132, y: 36, color: COLORS.Y },
  { x: 158, y: 38, color: COLORS.C },
];

export function PixelFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="pixel-footer">
      <div className="pixel-footer__scene" aria-hidden="true">
        <svg
          viewBox="0 0 360 56"
          preserveAspectRatio="xMidYMax slice"
          shapeRendering="crispEdges"
        >
          <title>Pixel art footer scene with Hyro blobs on a hill</title>
          {/* night sky */}
          <g>
            {STARS.map((star, index) =>
              star.plus ? (
                <g key={`${star.x}-${star.y}`} fill={star.color}>
                  <rect x={star.x} y={star.y - 1} width={1} height={3} />
                  <rect x={star.x - 1} y={star.y} width={3} height={1} />
                </g>
              ) : (
                <rect
                  key={`${star.x}-${star.y}`}
                  x={star.x}
                  y={star.y}
                  width={1}
                  height={1}
                  fill={star.color}
                  opacity={0.72}
                />
              ),
            )}
            {/* pixel moon */}
            <g fill={COLORS.C}>
              <rect x={331} y={5} width={4} height={1} />
              <rect x={330} y={6} width={7} height={1} />
              <rect x={329} y={7} width={9} height={4} />
              <rect x={330} y={11} width={7} height={1} />
              <rect x={331} y={12} width={4} height={1} />
            </g>
            <g fill="#12100e">
              <rect x={333} y={7} width={4} height={1} />
              <rect x={335} y={8} width={3} height={3} />
              <rect x={333} y={11} width={3} height={1} />
            </g>
          </g>

          {/* layered hills */}
          <Hill
            offset={12}
            amplitude={2.6}
            period={26}
            color="#28221d"
            base={30}
          />
          <Hill
            offset={70}
            amplitude={2}
            period={21}
            color="#332b24"
            base={34}
          />
          <Hill
            offset={130}
            amplitude={1.4}
            period={17}
            color="#1d1916"
            base={38}
          />

          {/* trees */}
          {TREES.map((tree) => (
            <Sprite key={tree.x} rows={PINE} x={tree.x} y={tree.y} />
          ))}

          {/* summer details */}
          <g className="season-summer">
            {FLOWERS.map((flower, index) => (
              <g key={`${flower.x}-${flower.y}`} fill={flower.color}>
                <rect x={flower.x} y={flower.y} width={1} height={1} />
                <rect x={flower.x - 1} y={flower.y + 1} width={3} height={1} />
                <rect x={flower.x} y={flower.y + 2} width={1} height={1} />
              </g>
            ))}
            <g fill={COLORS.A}>
              <rect x={114} y={20} width={1} height={1} opacity={0.8} />
              <rect x={40} y={24} width={1} height={1} opacity={0.7} />
              <rect x={134} y={17} width={1} height={1} opacity={0.7} />
            </g>
          </g>

          {/* winter details */}
          <g className="season-winter">
            {TREES.map((tree) => (
              <g key={tree.x} fill={COLORS.W}>
                <rect x={tree.x + 4} y={tree.y} width={2} height={1} />
                <rect x={tree.x + 3} y={tree.y + 1} width={4} height={1} />
                <rect x={tree.x + 2} y={tree.y + 2} width={6} height={1} />
                <rect x={tree.x + 3} y={tree.y + 5} width={4} height={1} />
                <rect x={tree.x + 2} y={tree.y + 7} width={6} height={1} />
                <rect x={tree.x + 1} y={tree.y + 10} width={8} height={1} />
              </g>
            ))}
            <Sprite rows={SNOWMAN} x={112} y={25} />
            <g fill={COLORS.W} opacity={0.85}>
              <rect x={12} y={34} width={18} height={1} />
              <rect x={80} y={35} width={10} height={1} />
              <rect x={148} y={33} width={22} height={1} />
              <rect x={182} y={36} width={18} height={1} />
              <rect x={230} y={34} width={16} height={1} />
              <rect x={288} y={36} width={18} height={1} />
              <rect x={332} y={34} width={14} height={1} />
            </g>
            <g fill={COLORS.W} opacity={0.65}>
              <rect x={20} y={8} width={1} height={1} />
              <rect x={56} y={4} width={1} height={1} />
              <rect x={98} y={11} width={1} height={1} />
              <rect x={148} y={6} width={1} height={1} />
              <rect x={188} y={13} width={1} height={1} />
              <rect x={238} y={5} width={1} height={1} />
              <rect x={282} y={12} width={1} height={1} />
              <rect x={210} y={3} width={1} height={1} />
              <rect x={310} y={8} width={1} height={1} />
            </g>
          </g>

          {/* blobs on the hill */}
          <g transform="translate(154 25)">
            <Sprite rows={BLOB} x={0} y={0} />
            <g className="season-winter">
              <Sprite rows={HAT} x={2} y={-4} />
            </g>
            <g className="season-summer" fill={COLORS.G}>
              <rect x={4} y={-2} width={6} height={1} />
              <rect x={2} y={-1} width={10} height={1} />
              <rect x={11} y={0} width={1} height={2} />
            </g>
          </g>
          <g transform="translate(204 28) scale(0.75)">
            <Sprite rows={BLOB} x={0} y={0} />
            <g className="season-winter">
              <Sprite rows={HAT} x={2} y={-4} />
            </g>
          </g>
        </svg>
      </div>
      <div className="pixel-footer__meta">
        <span>© {year} Jozef Steinhübl</span>
        <span>
          <a
            href="https://github.com/xhyrom/docs"
            target="_blank"
            rel="noreferrer"
          >
            xhyrom/docs
          </a>
        </span>
      </div>
    </footer>
  );
}
