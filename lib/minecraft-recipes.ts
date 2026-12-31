export interface CraftingItem {
  name: string;
  icon: string;
}

export const minecraftItems = {
  copper_sheet: {
    name: "Copper Sheet",
    icon: "/images/minecraft/items/create_copper_sheet.png",
  },
  transmitter: {
    name: "Transmitter",
    icon: "/images/minecraft/items/create_transmitter.png",
  },
  copper_casing: {
    name: "Copper Casing",
    icon: "/images/minecraft/items/create_copper_casing.png",
  },
  display_link: {
    name: "Display Link",
    icon: "/images/minecraft/items/create_display_link.png",
  },
  smart_display_link: {
    name: "Smart Display Link",
    icon: "/images/minecraft/items/create_beamline_smart_display_link.png",
  },
  stone: {
    name: "Stone",
    icon: "/images/minecraft/items/minecraft_stone.png",
  },
  glass: {
    name: "Glass",
    icon: "/images/minecraft/items/minecraft_glass.png",
  },
  quartz_block: {
    name: "Quartz Block",
    icon: "/images/minecraft/items/minecraft_quartz_block.png",
  },
  nether_star: {
    name: "Nether Star",
    icon: "/images/minecraft/items/minecraft_nether_star.png",
  },
  redstone: {
    name: "Redstone",
    icon: "/images/minecraft/items/minecraft_redstone.png",
  },
  diamond: {
    name: "Diamond",
    icon: "/images/minecraft/items/minecraft_diamond.png",
  },
  portal_device_body: {
    name: "Portal Device Body",
    icon: "/images/minecraft/items/portalgun_portal_gun_body.png",
  },
  portal_device_claw: {
    name: "Portal Device Claw",
    icon: "/images/minecraft/items/portalgun_portal_gun_claw.png",
  },
  portal_gun: {
    name: "Portal Gun",
    icon: "/images/minecraft/items/portalgun_portal_gun.png",
  },
} satisfies Record<string, CraftingItem>;

export type CraftingItemKey = keyof typeof minecraftItems;

export interface CraftingRecipeDefinition {
  title: string;
  /** Row-major 3x3 grid of item keys, or null for an empty slot. */
  pattern: (CraftingItemKey | null)[];
  result: CraftingItemKey;
  resultCount?: number;
}

export const craftingRecipes = {
  "smart-display-link": {
    title: "Smart Display Link",
    pattern: [
      "copper_sheet",
      "transmitter",
      "copper_sheet",
      "copper_casing",
      "display_link",
      "copper_casing",
      "copper_sheet",
      "transmitter",
      "copper_sheet",
    ],
    result: "smart_display_link",
  },
  "portal-device-body": {
    title: "Portal Device Body",
    pattern: [
      "glass",
      "quartz_block",
      "quartz_block",
      "nether_star",
      "redstone",
      "quartz_block",
      "stone",
      "stone",
      "stone",
    ],
    result: "portal_device_body",
  },
  "portal-device-claw": {
    title: "Portal Device Claw",
    pattern: [
      "stone",
      "stone",
      null,
      null,
      "diamond",
      "stone",
      "stone",
      "stone",
      "quartz_block",
    ],
    result: "portal_device_claw",
  },
  "portal-gun": {
    title: "Portal Gun",
    pattern: [
      "portal_device_claw",
      "portal_device_body",
      null,
      null,
      null,
      null,
      null,
      null,
      null,
    ],
    result: "portal_gun",
  },
} satisfies Record<string, CraftingRecipeDefinition>;

export type CraftingRecipeId = keyof typeof craftingRecipes;
