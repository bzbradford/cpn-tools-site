# CPN tools site

The parent site for the Crop Protection Network's decision tools: a home page, a page for the Crop Risk Tool, the shared look, and a router that serves every tool under one address (`/seed/`, `/roi/`, `/trials/`).

**Live as a preview at https://tools.cpn-tools.workers.dev** (Cloudflare, until the UW–Madison AWS account). The plan and its decisions are in `../cpn-roi-app/docs/plans/11-tools-site.md`.

## Stack

SvelteKit 3 with TypeScript and Tailwind v4, built by the static adapter into plain HTML pages without scripts, so any static host can serve them. The router is a Cloudflare Worker.

- `src/`: the site's pages. The home page's text for each tool is in `src/lib/season.ts`.
- `packages/cpn-ui/`: the shared look, `@cpn/ui`: tokens, font, logos, and the `Toolbar`, `TitleBand` and `Footer` components. They use scoped CSS and the tokens, not Tailwind classes, so an app needs no Tailwind setup for them.
- `worker/index.ts`: the router. Each tool keeps its own Worker, reached over a service binding (`wrangler.jsonc`).
- `scripts/export-toolbar.mjs`: writes the toolbar and title band as one HTML file, for the Quarto book of trial summaries.

**To add a tool:** `packages/cpn-ui/src/tools.ts` (the toolbar), `src/lib/season.ts` (the home page), and, if it is served here, `worker/index.ts`, `wrangler.jsonc` and the prerender exceptions in `vite.config.ts`.

## Commands

```bash
pnpm install
pnpm dev                # this site's own pages, live
pnpm check              # types; also pnpm lint, pnpm test, pnpm format
pnpm build              # build/
pnpm serve              # build, then the site and router as deployed, on http://localhost:8800
pnpm run deploy         # to Cloudflare, by hand (`pnpm exec wrangler login` once); the other tools deploy from their repos
pnpm export:toolbar trials FILE TITLE [LABEL] [INTRO]   # for the trial summaries: see the ROI repo's docs/deploy.md
```

## With the other tools

`pnpm serve` finds the tools' Workers when they run locally too, each in its own terminal. Give each its own `--port` and `--inspector-port`: on the default inspector port they clash and one exits. Build each tool first; the ROI Worker needs Docker.

```bash
pnpm exec wrangler dev -c ../whats-on-your-seed-v2/wrangler.jsonc --port 8803 --inspector-port 9333
cd ../cpn-roi-app/worker
pnpm exec wrangler dev -c trials.wrangler.jsonc --port 8802 --inspector-port 9332
pnpm build:web && pnpm exec wrangler dev --port 8801 --inspector-port 9331
```

## Logos

In `packages/cpn-ui/src/assets/`: `cpn-logo.png` is the Crop Protection Network's primary logo, scaled down from cropprotectionnetwork.s3.amazonaws.com/brand/cpn-primary-logo.png, and the favicons are its badge (2026-12-27). `uw-madison-logo.png` is UW–Madison's horizontal web logo, unmodified, from brand.wisc.edu (2026-12-27).
