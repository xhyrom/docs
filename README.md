# xhyrom docs

Documentation for my Minecraft mods, developer tools, bots, websites and
experiments. Built with [Fumadocs 17](https://fumadocs.dev) + Next.js (static
export) with a custom pixel-art design and hand-built pixel characters.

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
| `app/(home)` | Pixel-art landing page |
| `app/[...slug]` | Docs pages layout and renderer |
| `app/api/search` | Static search index for Fumadocs search |
| `app/og/[...slug]` | Generated OpenGraph images |
| `content/docs` | MDX content (Minecraft, tools, web, libraries, Android) |
| `lib/projects.ts` | Curated project metadata used on landing/cards |
| `lib/repos.generated.ts` | GitHub repository index data |
| `components` | Pixel UI, project cards, galleries, repo table |
| `public/images` | Project icons, galleries, site captures and pixel art |

## Docs collections

Collections live in `lib/source.ts` using Fumadocs MDX 16's macro API.
`source.config.ts` only holds global MDX options (KaTeX, Twoslash, code
highlighting).

## Content notes

- Project pages live under category folders (`minecraft`, `tools`, `web`,
  `libraries`, `android`), with a full repository index at `/project-index`.
- Site captures in `public/images/sites` come from the live sites; Modrinth
  icons and galleries come from the Modrinth API.
- Pixel art and characters in `public/images/art` and `components/pixel-art.tsx`
  are original hand-built SVG pixel art.
