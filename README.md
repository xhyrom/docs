<h1 align="center">
  <img src=".github/logo.png" alt="docs thumbnail" width="300">
</h1>

**docs** is the documentation site for my Minecraft mods, developer tools and ReVanced patches — live at [docs.xhyrom.dev](https://docs.xhyrom.dev).

## What is docs?

docs collects practical guides, configuration references and feature notes for the things I build — from Create addons and legacy Minecraft mods to Sniff, Waki, Zed Discord Presence and my ReVanced patches.

It has a project switcher in the sidebar, full-text search, light and dark themes and a seasonal pixel-art footer.

## Development

```bash
bun install
bun run dev
```

Open http://localhost:3000.

```bash
bun run types:check   # next typegen + tsc
bun run lint          # biome check
bun run build         # static export into ./out
bun run start         # serve ./out
```

## Structure

| Path | Description |
| --- | --- |
| `app/[[...slug]]` | Docs layout and renderer, including the root overview |
| `app/api/search` | Static search index for Fumadocs search |
| `app/og/[...slug]` | Generated OpenGraph images |
| `content/docs` | MDX content (Minecraft, tools, Android) |
| `lib/projects.ts` | Project metadata for cards and the sidebar project switcher |
| `components` | Project cards, hero, galleries, tips, footer and pixel art |
| `public/images` | Project icons, galleries, diagrams and blob art |

## Writing docs

- Content pages live in `content/docs/` under the `minecraft`, `tools` and `android` folders.
- Each category has a `meta.json` that describes its sidebar entries and order.
- Add or edit a project in `lib/projects.ts` to update its card and the sidebar project switcher.
- MDX components like `ProjectHero`, `Gallery`, `Figure` and `PixelTip` are registered in `mdx-components.tsx`.
- Run `bun run types:check`, `bun run lint` and `bun run build` before pushing.

## Pixel art

All pixel art is original and hand-built. The seasonal footer scene, Hyro blob avatars, snow canvas, project icons and 404 illustration live in `public/images/art` and `components/`.

Winter mode runs from December to March: it swaps in the Santa-hat blob, shows a pixel snow overlay and changes the footer scene to its winter variant.

## Built with

- [Fumadocs 17](https://fumadocs.dev) and [Next.js](https://nextjs.org) static export
- [Tailwind CSS](https://tailwindcss.com) and [Biome](https://biomejs.dev)
- Geist typography and a warm neutral + amber (`#ffb900`) palette
