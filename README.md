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

## Deployment

The site is a static Cloudflare Worker configured in `wrangler.toml`. Assets are served from `./out` with SPA fallback and the URL redirects in `public/_redirects`.

Build and deploy manually:

```bash
bun run build
bun run deploy
```

For automatic deployments on push, connect the repository in the Cloudflare dashboard under **Workers & Pages → docs → Settings → Build**:

| Setting | Value |
| --- | --- |
| Build command | `bun run build` |
| Deploy command | `bun run deploy` |
| Preview command | `bun run deploy:preview` (optional) |
| Production branch | the branch you want live (`develop` while testing, `main` for production) |

Every push to the production branch then builds and deploys automatically. Non-production branches can use the preview command to upload a preview version. If `docs.xhyrom.dev` is not attached yet, add it under **Settings → Domains & Routes**.

## Writing docs

- Content pages live in `content/docs/` under the `minecraft`, `tools` and `android` folders.
- Each category has a `meta.json` that describes its sidebar entries and order.
- Add or edit a project in `lib/projects.ts` to update its card and the sidebar project switcher.
- MDX components like `ProjectHero`, `Gallery`, `Figure` and `PixelTip` are registered in `mdx-components.tsx`.
- Run `bun run types:check`, `bun run lint` and `bun run build` before pushing.

## Built with

- [Fumadocs 17](https://fumadocs.dev) and [Next.js](https://nextjs.org) static export
- [Tailwind CSS](https://tailwindcss.com) and [Biome](https://biomejs.dev)
- Geist typography and a warm neutral + amber (`#ffb900`) palette
