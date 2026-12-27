export type CategoryId =
  | "minecraft"
  | "tools"
  | "web"
  | "libraries"
  | "android";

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
  followers?: number;
  stars?: number;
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
  art: string;
  icon: string;
}

export const categories: CategoryInfo[] = [
  {
    id: "minecraft",
    title: "Minecraft",
    tagline: "Mods, plugins, modpacks and resource packs.",
    href: "/minecraft",
    art: "/images/art/category-minecraft.svg",
    icon: "Blocks",
  },
  {
    id: "tools",
    title: "Developer tools",
    tagline: "APIs, workers, scrapers and editor extensions.",
    href: "/tools",
    art: "/images/art/category-tools.svg",
    icon: "Terminal",
  },
  {
    id: "web",
    title: "Web & bots",
    tagline: "Small websites, Discord bots and community apps.",
    href: "/web",
    art: "/images/art/category-web.svg",
    icon: "Globe",
  },
  {
    id: "libraries",
    title: "Libraries & experiments",
    tagline: "Languages, utilities, packages and fun side quests.",
    href: "/libraries",
    art: "/images/art/category-libraries.svg",
    icon: "Library",
  },
  {
    id: "android",
    title: "Android & patching",
    tagline: "Personal ReVanced patches.",
    href: "/android",
    art: "/images/art/category-android.svg",
    icon: "Smartphone",
  },
];

export const projects: ProjectInfo[] = [
  // ---------------------------------------------------------------- Minecraft
  {
    href: "/minecraft/mods/beamline",
    title: "Create: Beamline",
    tagline: "Display link multiplexing for Create.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/create-beamline-icon.webp",
    repo: "xhyrom/beamline",
    downloads: 16926,
    followers: 32,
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
    href: "/minecraft/mods/e4mc-retro",
    title: "e4mc Retro",
    tagline: "Open LAN worlds to the internet on older Minecraft versions.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/e4mc-retro-icon.webp",
    repo: "xhyrom/e4mc-retro",
    downloads: 299705,
    followers: 64,
    tags: ["Forge", "Fabric", "Legacy Fabric", "Ornithe", "Quilt", "Rift"],
    links: {
      modrinth: "https://modrinth.com/mod/e4mc-retro",
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/e4mc-retro",
      github: "https://github.com/xhyrom/e4mc-retro",
    },
    featured: true,
  },
  {
    href: "/minecraft/mods/brigo",
    title: "Brigo",
    tagline: "Brigadier-style command suggestions on legacy Minecraft.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/brigo-icon.png",
    repo: "xhyrom/brigo",
    downloads: 181180,
    followers: 10,
    tags: ["Fabric", "Forge", "Legacy Fabric", "Ornithe", "1.12.x"],
    links: {
      modrinth: "https://modrinth.com/mod/brigo",
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/brigo",
      github: "https://github.com/xhyrom/brigo",
    },
    featured: true,
  },
  {
    href: "/minecraft/mods/lan-properties",
    title: "LAN Properties",
    tagline: "Every server.properties option in the Open to LAN screen.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/lan-properties-icon.webp",
    repo: "xhyrom/lan-properties",
    downloads: 109206,
    followers: 23,
    tags: ["Fabric", "Forge", "NeoForge", "Quilt", "1.12–26.x"],
    links: {
      modrinth: "https://modrinth.com/mod/lan-properties",
      curseforge: "https://www.curseforge.com/minecraft/mc-mods/lan-properties",
      github: "https://github.com/xhyrom/lan-properties",
    },
  },
  {
    href: "/minecraft/mods/time-controller",
    title: "Time Controller",
    tagline: "Speed up, slow down or stop time with three magic items.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/time-controller-icon.png",
    repo: "xhyrom/timecontrol",
    downloads: 28631,
    followers: 46,
    tags: ["Fabric", "Quilt", "1.19.3–26.x"],
    links: {
      modrinth: "https://modrinth.com/mod/time-controller",
      github: "https://github.com/xhyrom/timecontrol",
    },
  },
  {
    href: "/minecraft/mods/seasonal-lets-do",
    title: "Seasonal Let's Do",
    tagline: "Let's Do compatibility with Serene Seasons and friends.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/seasonal-lets-do-icon.webp",
    repo: "xhyrom/seasonal-letsdo",
    downloads: 332210,
    followers: 145,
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
    href: "/minecraft/mods/portal-gun",
    title: "Immersive Portal Gun for Forge",
    tagline: "A Forge reimplementation of the Portal Gun mod.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/immersive-portal-gun-for-forge-icon.webp",
    repo: "xhyrom/portal-gun-mod",
    downloads: 63809,
    followers: 46,
    tags: ["Forge", "NeoForge", "1.20.1", "1.21.1"],
    links: {
      modrinth: "https://modrinth.com/mod/immersive-portal-gun-for-forge",
      curseforge:
        "https://www.curseforge.com/minecraft/mc-mods/immersive-portal-gun-for-forge",
      github: "https://github.com/xhyrom/portal-gun-mod",
    },
  },
  {
    href: "/minecraft/mods/notchs-versioning",
    title: "Notch's Versioning",
    tagline: "The version numbers you remember: 26.1 becomes 1.22.",
    category: "minecraft",
    kind: "Mod",
    icon: "/images/projects/notchs-versioning-icon.webp",
    repo: "xhyrom/notchs-versioning",
    downloads: 181,
    followers: 1,
    tags: ["Fabric", "NeoForge", "Quilt", "26.x"],
    links: {
      modrinth: "https://modrinth.com/mod/notchs-versioning",
      curseforge:
        "https://www.curseforge.com/minecraft/mc-mods/notchs-versioning",
      github: "https://github.com/xhyrom/notchs-versioning",
    },
  },
  {
    href: "/minecraft/mods/fly-rod",
    title: "Fly Rod",
    tagline: "A fly rod item and /fly command for Minecraft.",
    category: "minecraft",
    kind: "Mod",
    repo: "xhyrom-utils/fly-rod",
    stars: 1,
    tags: ["Minecraft", "Utility"],
    links: { github: "https://github.com/xhyrom-utils/fly-rod" },
  },
  {
    href: "/minecraft/plugins/lighteco",
    title: "LightEco",
    tagline: "Fast, lightweight and modular economy plugin.",
    category: "minecraft",
    kind: "Plugin",
    icon: "/images/projects/lighteco-banner.png",
    repo: "xhyrom/LightEco",
    downloads: 993,
    followers: 3,
    tags: ["Paper", "Purpur", "Spigot", "Bukkit"],
    links: {
      modrinth: "https://modrinth.com/mod/lighteco",
      github: "https://github.com/xhyrom/LightEco",
    },
  },
  {
    href: "/minecraft/plugins/peddlers-pocket",
    title: "Peddler's Pocket",
    tagline: "Sell items from a clean GUI with /sell.",
    category: "minecraft",
    kind: "Plugin",
    icon: "/images/projects/peddlerspocket-icon.webp",
    repo: "xhyrom/peddlerspocket",
    downloads: 538,
    followers: 4,
    tags: ["Paper", "Purpur", "1.17–1.20.x"],
    links: {
      modrinth: "https://modrinth.com/mod/peddlerspocket",
      github: "https://github.com/xhyrom/peddlerspocket",
    },
  },
  {
    href: "/minecraft/plugins/spawner-genz",
    title: "Spawner Genz",
    tagline:
      "Spawners store drops in virtual storage instead of spawning mobs.",
    category: "minecraft",
    kind: "Plugin",
    repo: "xhyrom/spawnergenz",
    tags: ["Paper", "Economy", "Storage"],
    links: { github: "https://github.com/xhyrom/spawnergenz" },
  },
  {
    href: "/minecraft/plugins/nexus-block",
    title: "NexusBlock",
    tagline: "Block Nexus style points for economy servers.",
    category: "minecraft",
    kind: "Plugin",
    repo: "xhyrom/NexusBlock",
    stars: 3,
    tags: ["Spigot", "Paper", "Holograms"],
    links: {
      spigot: "https://www.spigotmc.org/resources/nexusblock.97041/",
      github: "https://github.com/xhyrom/NexusBlock",
    },
  },
  {
    href: "/minecraft/plugins/lobby-effects",
    title: "LobbyEffects",
    tagline: "Set your lobby to a theme with NoteBlockAPI.",
    category: "minecraft",
    kind: "Plugin",
    repo: "xhyrom/LobbyEffects",
    tags: ["Spigot", "Paper", "NoteBlockAPI"],
    links: {
      spigot: "https://www.spigotmc.org/resources/lobbyeffects.97046/",
      github: "https://github.com/xhyrom/LobbyEffects",
    },
  },
  {
    href: "/minecraft/modpacks/aetheria",
    title: "Aetheria",
    tagline: "A kitchen-sink 1.20.1 modpack with tech, space and farming.",
    category: "minecraft",
    kind: "Modpack",
    icon: "/images/projects/aetheria-icon.webp",
    repo: "xhyrom/aetheria",
    downloads: 403,
    followers: 1,
    tags: ["Forge", "1.20.1", "Kitchen sink"],
    links: {
      modrinth: "https://modrinth.com/modpack/aetheria",
      github: "https://github.com/xhyrom/aetheria",
    },
  },
  {
    href: "/minecraft/modpacks/techno-biodiversity",
    title: "Techno Biodiversity 1",
    tagline: "1.12.2 tech, space, nature and exploration.",
    category: "minecraft",
    kind: "Modpack",
    icon: "/images/projects/techno-icon.webp",
    repo: "xhyrom-utils/techno-biodiversity",
    downloads: 8725,
    followers: 5,
    tags: ["Forge", "1.12.2", "Tech"],
    links: {
      modrinth: "https://modrinth.com/modpack/techno",
      github: "https://github.com/xhyrom-utils/techno-biodiversity",
    },
  },
  {
    href: "/minecraft/modpacks/create-island",
    title: "Create Mod Island",
    tagline: "Create-focused island survival as played by Blocky and Froggy.",
    category: "minecraft",
    kind: "Modpack",
    icon: "/images/projects/create-mod-island-with-blocky-and-froggy-icon.webp",
    repo: "xhyrom/create-island-modpack",
    downloads: 418,
    tags: ["Fabric", "1.20.1", "Create"],
    links: {
      modrinth:
        "https://modrinth.com/modpack/create-mod-island-with-blocky-and-froggy",
      curseforge:
        "https://www.curseforge.com/minecraft/modpacks/create-island-with-blocky-and-froggy",
      github: "https://github.com/xhyrom/create-island-modpack",
    },
  },
  {
    href: "/minecraft/resource-packs",
    title: "Portal Gun ReTexture",
    tagline: "Portal game textures for the Immersive Portal Gun.",
    category: "minecraft",
    kind: "Resource pack",
    icon: "/images/projects/immersive-portal-gun-forge-retexture-icon.webp",
    repo: "xhyrom/immersive-portal-gun-forge-retexture",
    downloads: 1199,
    followers: 2,
    tags: ["Resource pack", "32x", "1.20.1"],
    links: {
      modrinth:
        "https://modrinth.com/resourcepack/immersive-portal-gun-forge-retexture",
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
    stars: 8,
    tags: ["Rust", "Cloudflare Workers", "REST API"],
    links: {
      github: "https://github.com/xhyrom/sniff",
      website: "https://sniff.xhyrom.dev",
    },
  },
  {
    href: "/tools/transiq",
    title: "Transiq",
    tagline: "Mirror, process and publish GTFS public transit data.",
    category: "tools",
    kind: "Toolset",
    image: "/images/sites/transiq.png",
    repo: "xhyrom/transiq",
    stars: 4,
    tags: ["TypeScript", "GTFS", "GitHub Actions"],
    links: {
      github: "https://github.com/xhyrom/transiq",
      website: "https://transiq.xhyrom.dev",
      demo: "https://transiq.xhyrom.dev/view",
    },
  },
  {
    href: "/tools/waki",
    title: "Waki",
    tagline: "WakaTime integration proxy that fans out heartbeats.",
    category: "tools",
    kind: "Proxy",
    repo: "xhyrom/waki",
    stars: 2,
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
    repo: "xhyrom/zed-discord-presence",
    stars: 498,
    tags: ["Rust", "Zed", "LSP", "Discord"],
    links: {
      github: "https://github.com/xhyrom/zed-discord-presence",
      website: "https://git.sr.ht/~hyro/zed-discord-presence",
    },
  },
  {
    href: "/tools/feedo-rss",
    title: "feedo-rss",
    tagline: "Lightweight RSS monitor that posts new items to webhooks.",
    category: "tools",
    kind: "Utility",
    repo: "xhyrom/feedo-rss",
    tags: ["TypeScript", "RSS", "Webhooks"],
    links: { github: "https://github.com/xhyrom/feedo-rss" },
  },
  {
    href: "/tools/byte",
    title: "Byte",
    tagline: "Batch image compression in a single small program.",
    category: "tools",
    kind: "CLI",
    repo: "xhyrom/byte",
    stars: 1,
    tags: ["Rust", "Images"],
    links: { github: "https://github.com/xhyrom/byte" },
  },
  {
    href: "/tools/gimi",
    title: "gimi",
    tagline: "Manage multiple git remotes as mirrors, written in C.",
    category: "tools",
    kind: "CLI",
    repo: "xhyrom/gimi",
    stars: 1,
    tags: ["C", "Git"],
    links: {
      github: "https://github.com/xhyrom/gimi",
      website: "https://git.sr.ht/~hyro/gimi",
    },
  },
  {
    href: "/tools/goodwe-influxdb",
    title: "Goodwe InfluxDB",
    tagline: "Scrape a GoodWe inverter and store readings in InfluxDB.",
    category: "tools",
    kind: "Service",
    repo: "xhyrom/goodwe-influxdb",
    stars: 1,
    tags: ["Python", "Docker", "InfluxDB"],
    links: {
      github: "https://github.com/xhyrom/goodwe-influxdb",
      website: "https://git.sr.ht/~hyro/goodwe-influxdb",
    },
  },
  {
    href: "/tools/iptv-magiogo",
    title: "IPTV Magiogo",
    tagline: "Channels and EPG data from Magio Go for your IPTV player.",
    category: "tools",
    kind: "Service",
    repo: "xhyrom/iptv-magiogo",
    tags: ["Python", "Docker", "IPTV", "XMLTV"],
    links: { github: "https://github.com/xhyrom/iptv-magiogo" },
  },
  {
    href: "/tools/message-scraper",
    title: "Message Scraper",
    tagline: "Export Discord channel messages to HTML, Markdown or TXT.",
    category: "tools",
    kind: "Tool",
    repo: "xhyrom/message-scraper",
    stars: 2,
    tags: ["TypeScript", "Discord"],
    links: { github: "https://github.com/xhyrom/message-scraper" },
  },
  {
    href: "/tools/discord-datamining",
    title: "Discord Datamining",
    tagline: "Web builds, articles and experiments tracked and archived.",
    category: "tools",
    kind: "Archive",
    repo: "xhyrom/discord-datamining",
    stars: 71,
    tags: ["JavaScript", "Discord", "Datamining"],
    links: {
      github: "https://github.com/xhyrom/discord-datamining",
      website: "https://xhyrom.dev/docs/dux",
    },
  },
  {
    href: "/tools/status-webhooks",
    title: "Status Webhooks",
    tagline: "Post GitHub and Cloudflare status changes to Discord.",
    category: "tools",
    kind: "Webhook bots",
    image: "/images/galleries/status-webhook/result.png",
    repo: "xhyrom-utils/github-status-webhook",
    tags: ["TypeScript", "Discord webhooks"],
    links: {
      github: "https://github.com/xhyrom-utils/github-status-webhook",
      demo: "https://github.com/xhyrom-utils/cloudflare-status-webhook",
    },
  },
  {
    href: "/tools/discord-api-docs-tracker",
    title: "Discord API Docs Tracker",
    tagline: "Track discord-api-docs pull requests and announce them.",
    category: "tools",
    kind: "GitHub Action",
    repo: "xhyrom/discord-api-docs-tracker",
    stars: 2,
    tags: ["Ruby", "GitHub Actions", "Discord"],
    links: {
      github: "https://github.com/xhyrom/discord-api-docs-tracker",
    },
  },

  // ---------------------------------------------------------------------- Web
  {
    href: "/web/shortener",
    title: "Shortener",
    tagline: "Simple, modern shortener at s.xhyrom.dev.",
    category: "web",
    kind: "Website",
    image: "/images/sites/shortener.png",
    repo: "xhyrom/shortener",
    stars: 5,
    tags: ["Astro", "Svelte", "Cloudflare", "D1"],
    links: {
      github: "https://github.com/xhyrom/shortener",
      website: "https://s.xhyrom.dev",
    },
  },
  {
    href: "/web/links",
    title: "Links",
    tagline: "My link tree at links.xhyrom.dev.",
    category: "web",
    kind: "Website",
    image: "/images/sites/links.png",
    repo: "xhyrom/links",
    stars: 1,
    tags: ["Astro", "TypeScript"],
    links: {
      github: "https://github.com/xhyrom/links",
      website: "https://links.xhyrom.dev",
    },
  },
  {
    href: "/web/learn-vocabulary",
    title: "Learn Vocabulary",
    tagline: "A tiny site for learning new words and meanings.",
    category: "web",
    kind: "Website",
    image: "/images/sites/learn-vocabulary.png",
    repo: "xhyrom/learn-vocabulary",
    tags: ["TypeScript", "Education"],
    links: {
      github: "https://github.com/xhyrom/learn-vocabulary",
      website: "https://learn.xhyrom.dev",
    },
  },
  {
    href: "/web/swish",
    title: "Swish",
    tagline: "Song wish queue for GKŠM, powered by Lavalink.",
    category: "web",
    kind: "Web app",
    repo: "xhyrom/swish",
    stars: 6,
    tags: ["Astro", "TypeScript", "Go", "PostgreSQL", "Lavalink"],
    links: { github: "https://github.com/xhyrom/swish" },
  },
  {
    href: "/web/website",
    title: "Personal website",
    tagline: "The site behind steinhubl.com (formerly xhyrom.dev).",
    category: "web",
    kind: "Website",
    image: "/images/sites/website.png",
    repo: "xhyrom/www",
    stars: 6,
    tags: ["Astro", "Personal site"],
    links: {
      github: "https://github.com/xhyrom/www",
      website: "https://steinhubl.com",
    },
  },
  {
    href: "/web/roles-bot",
    title: "Roles Bot",
    tagline: "Discord reaction/button roles bot on Cloudflare Workers.",
    category: "web",
    kind: "Discord bot",
    image: "/images/sites/roles-bot.png",
    repo: "xhyrom/roles-bot",
    stars: 10,
    tags: ["TypeScript", "Cloudflare Workers", "Discord"],
    links: {
      github: "https://github.com/xhyrom/roles-bot",
      website: "https://roles-bot.xhyrom.dev",
    },
  },
  {
    href: "/web/bun-discord-bot",
    title: "Bun Discord Bot",
    tagline: "Official community bot for the Bun Discord server.",
    category: "web",
    kind: "Discord bot",
    repo: "xhyrom/bun-discord-bot",
    stars: 39,
    tags: ["TypeScript", "Bun", "Discord"],
    links: { github: "https://github.com/xhyrom/bun-discord-bot" },
  },
  {
    href: "/web/hyfee",
    title: "Hyfee",
    tagline: "Community bot for Hyro's Coffee.",
    category: "web",
    kind: "Discord bot",
    repo: "xhyrom/hyfee",
    tags: ["Go", "Discord"],
    links: { github: "https://github.com/xhyrom/hyfee" },
  },
  {
    href: "/web/roomblom",
    title: "Roomblom",
    tagline: "Open-source music bot for Discord servers.",
    category: "web",
    kind: "Discord bot",
    repo: "xhyrom/roomblom",
    stars: 3,
    tags: ["Kotlin", "Discord", "Music"],
    links: { github: "https://github.com/xhyrom/roomblom" },
  },
  {
    href: "/web/elections",
    title: "Slovak election projects",
    tagline:
      "Election API and bots for Slovak presidential and parliamentary elections.",
    category: "web",
    kind: "Community",
    image: "/images/sites/election.png",
    repo: "xhyrom-utils/api-slovak-presidental-election",
    tags: ["TypeScript", "Discord", "Data"],
    links: {
      github: "https://github.com/xhyrom-utils/api-slovak-presidental-election",
      website: "https://spe.xhyrom.dev/2024",
    },
  },
  {
    href: "/web/year",
    title: "Year & Rewind",
    tagline: "Yearly projects monorepo, including the retro Discord Rewind.",
    category: "web",
    kind: "Monorepo",
    repo: "xhyrom/year",
    stars: 4,
    tags: ["TypeScript", "Bun", "Discord", "Web"],
    links: { github: "https://github.com/xhyrom/year" },
  },

  // ---------------------------------------------------------------- Libraries
  {
    href: "/libraries/blom",
    title: "Blom",
    tagline: "A small statically typed language compiling through QBE.",
    category: "libraries",
    kind: "Language",
    icon: "/images/projects/blom-logo.png",
    image: "/images/sites/blom.png",
    repo: "xhyrom/blom",
    stars: 10,
    tags: ["Go", "Compiler", "QBE", "Language"],
    links: {
      github: "https://github.com/xhyrom/blom",
      website: "https://blom.xhyrom.dev",
    },
  },
  {
    href: "/libraries/mashe",
    title: "Mashe",
    tagline: "Simple, fast EventBus for Java.",
    category: "libraries",
    kind: "Library",
    repo: "xhyrom/mashe",
    stars: 1,
    tags: ["Java", "EventBus"],
    links: { github: "https://github.com/xhyrom/mashe" },
  },
  {
    href: "/libraries/semver",
    title: "semver",
    tagline: "Parse, compare and validate semantic versions.",
    category: "libraries",
    kind: "Library",
    repo: "xhyrom/semver",
    tags: ["TypeScript", "SemVer"],
    links: { github: "https://github.com/xhyrom/semver" },
  },
  {
    href: "/libraries/denyard",
    title: "Denyard",
    tagline: "Lanyard API wrapper for Deno with REST and WebSockets.",
    category: "libraries",
    kind: "Library",
    repo: "xhyrom/denyard",
    stars: 1,
    tags: ["TypeScript", "Deno", "Lanyard"],
    links: {
      github: "https://github.com/xhyrom/denyard",
      website: "https://deno.land/x/denyard/mod.ts",
    },
  },
  {
    href: "/libraries/things",
    title: "Things",
    tagline: "Shared configs and colour palette packages.",
    category: "libraries",
    kind: "Monorepo",
    repo: "xhyrom/things",
    stars: 1,
    tags: ["Shell", "Configs", "npm"],
    links: { github: "https://github.com/xhyrom/things" },
  },
  {
    href: "/libraries/void-packages",
    title: "Void Packages",
    tagline: "Personal XBPS package repository at void-repo.xhyrom.dev.",
    category: "libraries",
    kind: "Package repo",
    image: "/images/sites/void-repo.png",
    repo: "xhyrom/void-packages",
    tags: ["Shell", "Void Linux", "XBPS"],
    links: {
      github: "https://github.com/xhyrom/void-packages",
      website: "https://void-repo.xhyrom.dev",
    },
  },
  {
    href: "/libraries/dotfiles",
    title: "Dotfiles",
    tagline: "Configs, themes and tools I use every day.",
    category: "libraries",
    kind: "Config",
    repo: "xhyrom/dotfiles",
    stars: 2,
    tags: ["Lua", "Config"],
    links: {
      github: "https://github.com/xhyrom/dotfiles",
      website: "https://git.sr.ht/~hyro/dotfiles",
    },
  },
  {
    href: "/libraries/hykord",
    title: "Hykord",
    tagline: "A Discord client mod supporting themes and plugins.",
    category: "libraries",
    kind: "Modding",
    repo: "xhyrom/hykord",
    stars: 12,
    tags: ["TypeScript", "Discord", "Plugins"],
    links: { github: "https://github.com/xhyrom/hykord" },
  },
  {
    href: "/libraries/computercraft-api",
    title: "ComputerCraft API",
    tagline: "Helper API for text, colours and random numbers in CC.",
    category: "libraries",
    kind: "Lua API",
    repo: "xhyrom/ComputerCraft-API",
    stars: 2,
    tags: ["Lua", "ComputerCraft"],
    links: { github: "https://github.com/xhyrom/ComputerCraft-API" },
  },
  {
    href: "/libraries/cinnamon-system-controls",
    title: "Cinnamon System Controls",
    tagline: "Minimal Cinnamon panel applet powered by loginctl.",
    category: "libraries",
    kind: "Applet",
    repo: "xhyrom/cinnamon-system-controls",
    tags: ["JavaScript", "Cinnamon", "Linux"],
    links: {
      github: "https://github.com/xhyrom/cinnamon-system-controls",
    },
  },
  {
    href: "/libraries/aoc",
    title: "Advent of Code",
    tagline: "Puzzle solutions and helper tooling in Python.",
    category: "libraries",
    kind: "Playground",
    image: "/images/sites/aoc.png",
    repo: "xhyrom/aoc",
    stars: 9,
    tags: ["Python", "Advent of Code"],
    links: {
      github: "https://github.com/xhyrom/aoc",
      website: "https://aoc.xhyrom.dev",
    },
  },
  {
    href: "/libraries/leetcode",
    title: "LeetCode",
    tagline: "My LeetCode solutions in TypeScript.",
    category: "libraries",
    kind: "Playground",
    repo: "xhyrom/leetcode",
    stars: 1,
    tags: ["TypeScript", "Algorithms"],
    links: { github: "https://github.com/xhyrom/leetcode" },
  },

  // ------------------------------------------------------------------ Android
  {
    href: "/android/revanced-patches",
    title: "Hyro's ReVanced Patches",
    tagline: "Personal, non-upstreamed ReVanced patches.",
    category: "android",
    kind: "Patches",
    repo: "xhyrom/revanced-patches",
    stars: 2,
    tags: ["Kotlin", "ReVanced", "GPL-3.0"],
    links: { github: "https://github.com/xhyrom/revanced-patches" },
  },
];

export function projectsByCategory(category: CategoryId): ProjectInfo[] {
  return projects.filter((p) => p.category === category);
}

export const featuredProjects = projects.filter((p) => p.featured);

export const totalDownloads = projects.reduce(
  (sum, project) => sum + (project.downloads ?? 0),
  0,
);

export const totalFollowers = projects.reduce(
  (sum, project) => sum + (project.followers ?? 0),
  0,
);
