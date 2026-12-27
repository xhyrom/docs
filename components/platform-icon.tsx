const ICONS = {
  modrinth: [
    "   ###  #   ",
    "  ####  ##  ",
    " ##      ## ",
    "##   ##   ##",
    "##  ###   ##",
    "## ##     ##",
    "## ##  ## ##",
    "######### ##",
    "###  ##   ##",
    " ##      ## ",
    "  ####  ##  ",
    "   ####     ",
  ],
  curseforge: [
    "            ",
    "            ",
    "########    ",
    " ###########",
    " #########  ",
    "     ###    ",
    "     ###    ",
    "    #####   ",
    "   ## ####  ",
    "     #####  ",
    "            ",
    "            ",
  ],
  github: [
    "    ####    ",
    "  ########  ",
    " ########## ",
    " ##      ## ",
    "###      ###",
    "##        ##",
    "##        ##",
    "###      ###",
    "####    ####",
    " # #   #### ",
    "  ##   ###  ",
    "   ##  ##   ",
  ],
} as const;

export type Platform = keyof typeof ICONS;

function rowsToPath(rows: readonly string[]): string {
  const parts: string[] = [];
  rows.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === "#") parts.push(`M${x} ${y}h1v1h-1z`);
    });
  });
  return parts.join("");
}

const PATHS: Record<Platform, string> = {
  modrinth: rowsToPath(ICONS.modrinth),
  curseforge: rowsToPath(ICONS.curseforge),
  github: rowsToPath(ICONS.github),
};

export function PlatformIcon({
  platform,
  size = 14,
}: {
  platform: Platform;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="platform-icon"
    >
      <path d={PATHS[platform]} fill="currentColor" />
    </svg>
  );
}
