# xhyrom docs

Documentation for my Minecraft mods, developer tools and ReVanced patches.
Built with [Fumadocs 17](https://fumadocs.dev) + Next.js (static export) with a
warm neutral and amber theme.

Live at [docs.xhyrom.dev](https://docs.xhyrom.dev).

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
| `app/[[...slug]]` | Docs layout and renderer, including the root page |
| `app/api/search` | Static search index for Fumadocs search |
| `app/og/[...slug]` | Generated OpenGraph images |
| `content/docs` | MDX content (Minecraft, tools, Android) |
| `lib/projects.ts` | Curated project metadata for cards and the project switcher |
| `components` | Project cards, hero, galleries, tip and pixel accents |
| `public/images` | Project icons, galleries and pixel art |

## Docs collections

Collections live in `lib/source.ts` using Fumadocs MDX 16's macro API.
`source.config.ts` only holds global MDX options (KaTeX, Twoslash, code
highlighting).

## Content notes

- Project pages live under category folders (`minecraft`, `tools`, `android`);
  the sidebar switcher lists individual projects directly.
- Modrinth icons and galleries come from the Modrinth API.
- Pixel art and characters in `public/images/art` and `components/pixel-art.tsx`
  are original hand-built SVG pixel art.
