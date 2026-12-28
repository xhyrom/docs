export type CategoryId = "minecraft" | "tools" | "android";

export interface ProjectLink {
  github?: string;
  modrinth?: string;
  curseforge?: string;
  website?: string;
  demo?: string;
  spigot?: string;
  kofi?: string;
}

export interface ProjectInfo {
  /** URL path of the documentation page. */
  href: string;
  title: string;
  tagline: string;
  category: CategoryId;
  icon?: string;
  image?: string;
  links?: ProjectLink;
  repo?: string;
  downloads?: number;
  tags?: string[];
  featured?: boolean;
  /** Small overline shown on cards. */
  kind?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  tagline: string;
  href: string;
  icon: string;
}

export const categories: CategoryInfo[] = [
  {
    id: "minecraft",
    title: "Minecraft",
    tagline: "Mods for Create and legacy Minecraft versions.",
    href: "/minecraft",
    icon: "Blocks",
  },
  {
    id: "tools",
    title: "Developer tools",
    tagline: "APIs, proxies and editor extensions.",
    href: "/tools",
    icon: "Terminal",
  },
  {
    id: "android",
    title: "Android & patching",
    tagline: "Personal ReVanced patches.",
    href: "/android",
    icon: "Smartphone",
  },
];

export const projects: ProjectInfo[] = [
  // ---------------------------------------------------------------- Minecraft
  {
    href: "/minecraft/beamline",
    title: "Create: Beamline",
    tagline: "Display link multiplexing for Create.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/create-beamline-icon.webp",
    repo: "xhyrom/beamline",
    downloads: 16926,
    tags: ["Fabric", "Forge", "NeoForge", "Quilt", "1.20.1", "1.21.1"],
    links: {
      modrinth: "https://modrinth.com/mod/create-beamline",
      curseforge:
        "https://www.curseforge.com/minecraft/mc-mods/create-beamline",
      github: "https://github.com/xhyrom/beamline",
    },
    featured: true,
  },
  {
    href: "/minecraft/e4mc-retro",
    title: "e4mc Retro",
    tagline: "Open LAN worlds to the internet on older Minecraft versions.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/e4mc-retro-icon.webp",
    repo: "xhyrom/e4mc-retro",
    downloads: 299705,
    tags: ["Forge", "Fabric", "Legacy Fabric", "Ornithe", "Quilt", "Rift"],
    links: {
      modrinth: "https://modrinth.com/mod/e4mc-retro",
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/e4mc-retro",
      github: "https://github.com/xhyrom/e4mc-retro",
    },
    featured: true,
  },
  {
    href: "/minecraft/brigo",
    title: "Brigo",
    tagline: "Brigadier-style command suggestions on legacy Minecraft.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/brigo-icon.png",
    repo: "xhyrom/brigo",
    downloads: 181180,
    tags: ["Fabric", "Forge", "Legacy Fabric", "Ornithe", "1.12.x"],
    links: {
      modrinth: "https://modrinth.com/mod/brigo",
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/brigo",
      github: "https://github.com/xhyrom/brigo",
    },
    featured: true,
  },
  {
    href: "/minecraft/antique-atlas-glimpse",
    title: "Antique Atlas: Glimpse",
    tagline: "A live north-up minimap HUD for Antique Atlas 4.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/antique-atlas-glimpse-icon.png",
    repo: "xhyrom/antique-atlas-glimpse",
    tags: ["Fabric", "Quilt", "1.21.1"],
    links: {
      modrinth: "https://modrinth.com/mod/antique-atlas-glimpse",
      curseforge:
        "https://www.curseforge.com/minecraft/mc-mods/antique-atlas-glimpse",
      github: "https://github.com/xhyrom/antique-atlas-glimpse",
    },
  },
  {
    href: "/minecraft/antique-atlas-caverns",
    title: "Antique Atlas: Caverns",
    tagline: "Hand-drawn cave maps for Antique Atlas 4 at your exact Y level.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/antique-atlas-caverns-icon.png",
    repo: "xhyrom/antique-atlas-caverns",
    tags: ["Fabric", "Quilt", "NeoForge", "Forge", "1.21.1"],
    links: {
      modrinth: "https://modrinth.com/mod/antique-atlas-caverns",
      curseforge:
        "https://www.curseforge.com/minecraft/mc-mods/antique-atlas-caverns",
      github: "https://github.com/xhyrom/antique-atlas-caverns",
    },
  },
  {
    href: "/minecraft/lan-properties",
    title: "LAN Properties",
    tagline: "Every server.properties option in the Open to LAN screen.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/lan-properties-icon.webp",
    repo: "xhyrom/lan-properties",
    downloads: 109206,
    tags: ["Fabric", "Forge", "NeoForge", "Quilt", "1.12–26.x"],
    links: {
      modrinth: "https://modrinth.com/mod/lan-properties",
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/lan-properties",
      github: "https://github.com/xhyrom/lan-properties",
    },
  },
  {
    href: "/minecraft/time-controller",
    title: "Time Controller",
    tagline: "Speed up, slow down or stop time with three magic items.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/time-controller-icon.png",
    repo: "xhyrom/timecontrol",
    downloads: 28631,
    tags: ["Fabric", "Quilt", "1.19.3–26.x"],
    links: {
      modrinth: "https://modrinth.com/mod/time-controller",
      github: "https://github.com/xhyrom/timecontrol",
    },
  },
  {
    href: "/minecraft/seasonal-lets-do",
    title: "Seasonal Let's Do",
    tagline: "Let's Do compatibility with Serene Seasons and friends.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/seasonal-lets-do-icon.webp",
    repo: "xhyrom/seasonal-letsdo",
    downloads: 332210,
    tags: ["Fabric", "Forge", "NeoForge", "Quilt", "1.20–1.21.x"],
    links: {
      modrinth: "https://modrinth.com/mod/seasonal-lets-do",
      curseforge:
        "https://www.curseforge.com/minecraft/mc-mods/seasonal-lets-do",
      github: "https://github.com/xhyrom/seasonal-letsdo",
    },
    featured: true,
  },
  {
    href: "/minecraft/portal-gun",
    title: "Immersive Portal Gun for Forge",
    tagline: "A Forge reimplementation of the Portal Gun mod.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/immersive-portal-gun-for-forge-icon.webp",
    repo: "xhyrom/portal-gun-mod",
    downloads: 63809,
    tags: ["Forge", "NeoForge", "1.20.1", "1.21.1"],
    links: {
      modrinth: "https://modrinth.com/mod/immersive-portal-gun-for-forge",
      curseforge:
        "https://www.curseforge.com/minecraft/mc-mods/immersive-portal-gun-for-forge",
      github: "https://github.com/xhyrom/portal-gun-mod",
    },
  },

  // -------------------------------------------------------------------- Tools
  {
    href: "/tools/sniff",
    title: "Sniff",
    tagline: "Google Play Store app details across stable, beta and alpha.",
    category: "tools",
    kind: "API service",
    icon: "/images/projects/sniff-logo.gif",
    repo: "xhyrom/sniff",
    tags: ["Rust", "Cloudflare Workers", "REST API"],
    links: {
      github: "https://github.com/xhyrom/sniff",
    },
  },
  {
    href: "/tools/waki",
    title: "Waki",
    tagline: "WakaTime integration proxy that fans out heartbeats.",
    category: "tools",
    kind: "Proxy",
    repo: "xhyrom/waki",
    tags: ["TypeScript", "Cloudflare Workers", "WakaTime"],
    links: {
      github: "https://github.com/xhyrom/waki",
      website: "https://git.sr.ht/~hyro/waki",
    },
  },
  {
    href: "/tools/zed-discord-presence",
    title: "Zed Discord Presence",
    tagline: "Discord Rich Presence for the Zed editor, built on LSP.",
    category: "tools",
    kind: "Editor extension",
    icon: "/images/art/blob.png",
    repo: "xhyrom/zed-discord-presence",
    tags: ["Rust", "Zed", "LSP", "Discord"],
    links: {
      github: "https://github.com/xhyrom/zed-discord-presence",
      website: "https://git.sr.ht/~hyro/zed-discord-presence",
    },
  },

  // ------------------------------------------------------------------ Android
  {
    href: "/android/revanced-patches",
    title: "Hyro's ReVanced Patches",
    tagline: "Personal, non-upstreamed ReVanced patches.",
    category: "android",
    kind: "Patches",
    repo: "xhyrom/revanced-patches",
    tags: ["Kotlin", "ReVanced", "GPL-3.0"],
    links: { github: "https://github.com/xhyrom/revanced-patches" },
  },
];

export function projectsByCategory(category: CategoryId): ProjectInfo[] {
  return projects.filter((p) => p.category === category);
}

export const featuredProjects = projects.filter((p) => p.featured);
