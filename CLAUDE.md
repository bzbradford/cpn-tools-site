# CPN tools site

Guidance for Claude Code in this repository, and the place that describes the whole set of Crop Protection Network (CPN) tools and how they fit together.

This repo is the parent site: the home page, the Crop Risk Tool's page, the router that serves every tool under one address, and `@cpn/ui`, the look they share. Live preview: https://tools.cpn-tools.workers.dev

## The projects

Each is its own repo, cloned side by side in one folder. Each has its own `README.md`, `CLAUDE.md` and `PLAN.md`; read those before working in it.

| Folder                                    | What it is                                                                                          | Served at                                           | Deploys                                                              |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------- |
| `cpn-tools-site`                          | This site, the router and `@cpn/ui` (SvelteKit, static)                                             | `/`, `/crop-risk/`                                  | By hand: `pnpm run deploy`                                           |
| `whats-on-your-seed-v2`                   | Seed treatment database: EPA registrations, updated weekly by a Python pipeline (static Svelte app) | `/seed-treatments/`                                 | **On every push to `main`**, and after a data update                 |
| `cpn-roi-app`                             | Fungicide ROI Calculator: model-fitting pipeline and API (Python), web app (Svelte)                 | `/fungicide-roi/`, its API at `/fungicide-roi/api/` | By hand: the Deploy workflow, or `pnpm run deploy` in `worker/`      |
| `cpn-roi-app`, `reports/trial-summaries/` | Trial summaries: a Quarto book rendered from the trial data                                         | `/trial-summaries/`                                 | By hand, only from the maintainer's machine: `bin/publish-summaries` |
| `cpn-trial-data`                          | Curation of the university fungicide trials into one template, and exports per crop. No website yet | not served                                          | Nothing to deploy; the ROI app imports its exports                   |

Not ours to change here: the **Crop Risk Tool** (R Shiny on campus Posit Connect), which `/crop-risk/` links to. `whats-on-your-seed` is the seed tool's first version, still embedded in cropprotectionnetwork.org; `whats-on-your-seed-v2` replaces it.

**How they depend on each other**

- The two Svelte apps install `@cpn/ui` from this repo, pinned to a commit in their `package.json`. A change to the shared look reaches an app when its pin moves.
- The trial summaries aren't Svelte: they carry the toolbar as an exported HTML file (`scripts/export-toolbar.mjs`).
- The ROI pipeline reads `cpn-trial-data`'s exports, by checksum. Nothing else crosses between repos.
- Each app also runs at its own address, without the toolbar. It tells by its path (`tools-site.ts` in each).

## Documentation

- `PLAN.md`: the plan for the tools as a set: where things stand, what's next, open questions. An app's own plan is in its repo.
- `docs/decisions.md`: decisions that concern more than one tool. An app's own decisions stay in its repo.
- `docs/deploy.md`: deploying, moving to AWS, changing the shared look, adding a tool.
- `README.md`: for people: what this is and how to run it.

## How we work

These hold in every repo; an app's `CLAUDE.md` adds its own.

- **Context lives in the repo,** not in Claude's memory. Update the docs in the same change as the work. `PLAN.md` holds what's next and what's open: finished items leave it, and lasting decisions go to `docs/decisions.md`. No session logs.
- **Plan first** when a change spans projects or involves a real design choice: the recommendation first, then questions with suggested answers. Small, clear fixes go straight ahead.
- **Stack:** Svelte 5 (runes) with strict TypeScript, Tailwind v4 and Bits UI, pnpm; Python with uv. Logic stays out of `.svelte` files, with unit tests.
- **Look:** use `@cpn/ui` and its tokens, never raw colors. Something two tools need goes there, not into both.
- **Bundle everything:** no CDN resources, and no paths that assume the app is at a site's root.
- **Accessible and usable on phones:** WCAG 2.1 AA, checked with axe.
- **Keep it portable:** Cloudflare is temporary. Apps are static files, plus one plain Docker image for the API.
- **Plain words,** in the tools and the docs. Every number and claim is traceable to its source.
- **Refer to people by role** (the maintainer, the project lead) in code and docs.
- **Git:** pushing is fine at any time. Before pushing to `main`, check the table above: in the seed tool's repo that is a deploy. Deploying anything else is asked for.
- **Check before handing over:** lint, types, tests and build. Say what wasn't checked.

## Commands

```bash
pnpm dev                # this site's own pages
pnpm check              # types; also pnpm lint, pnpm test, pnpm format
pnpm build
pnpm serve              # as deployed, with the router, on :8800 (README.md: with the other tools)
```

## Gotchas

- SvelteKit 3: configuration is in `vite.config.ts` (no `svelte.config.js`), and `#lib/` replaces `$lib/`.
- Pages are prerendered without scripts (`csr = false`). A page that needs some turns it on for itself.
- `vite dev` serves only the folders it's allowed: `packages` is listed in `vite.config.ts`.
- Changing a tool's path means changing `tools.ts` here, the router, that app's `tools-site.ts` and the exported toolbar together (`docs/deploy.md`).
