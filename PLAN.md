# Plan

The plan for the CPN tools as a set: what's next and what's open. Each tool's own roadmap is the `PLAN.md` in its repo ([CLAUDE.md](CLAUDE.md) lists them). Decisions are in [docs/decisions.md](docs/decisions.md).

**Now (2026-12-27):** a preview is live at https://tools.cpn-tools.workers.dev with every tool under one address, one toolbar and one look. The tools' own addresses still work beside it, without the toolbar: `roi.`, `trials.` and `seed-treatments.cpn-tools.workers.dev`.

## Next

1. **Choose the colors:** CPN's 2026 brand colors are on trial. The tools' earlier ones are commented beside them in `packages/cpn-ui/src/tokens.css`.
2. **A trial data app** ([below](#the-trial-data-app)).
3. **Redirect the tools' own addresses** once the preview is accepted. Keep the seed tool's `data/` answering at its old address, because downloaded offline copies check it for updates, and retire its GitHub Pages copy. Then each app can drop its stand-in header.
4. **Replace what cropprotectionnetwork.org embeds or links to** (the seed tool's first version, the old ROI calculator) with these, with the CPN website team.
5. **Move to UW–Madison AWS** once the account and hostname exist ([docs/deploy.md](docs/deploy.md#moving-to-aws)).

## Smaller things

- **The trial summaries' figures** are images in the old green and Arial: redraw them in the shared look.
- **More shared parts:** the seed tool's buttons, cards and badges (`src/components/ui/`) into `@cpn/ui`, when a second tool needs them.
- **A version number for `@cpn/ui`** instead of a commit, if keeping the apps' pins in step becomes a nuisance.
- **CI here:** nothing runs the checks on GitHub yet.
- **The Crop Risk Tool** in the shared look, or at least with a link back, with its maintainer.

## The trial data app

An app to browse and download the curated fungicide trials in `cpn-trial-data`. A data science team at another university may build it; a simple version of our own could come first.

- **Where:** in the `cpn-trial-data` repo, as a web app beside the pipeline that makes its data, the way the seed tool is built. Served here at a path of its own, such as `/trial-data/`.
- **A simple first version:** static, no database: a page per crop system over the exports, with filters and CSV and Excel downloads.
- **If the other team builds it,** the exports are the handoff: tidy tables with a data dictionary and checksums (`cpn-trial-data/README.md`).
- **How to cite the data** is part of the app: the citation shown with every download and included in the files.
- **The data stay private until then:** the `cpn-trial-data` repo is public, but holds only the code, the record of problems and the file inventories.
- **To settle before the data are public:** the trial teams' permission to publish plot-level data, and which trials to hold back. The public trial summaries already leave some out.

## Open questions

- **Is the final hostname for CPN tools only?** It is likely `agtools.cals.wisc.edu`. If other UW–Madison agricultural tools may share it, these may belong under `/cpn/`. Settle it before the addresses are widely shared.
- **Who grants the hostname, and who owns and pays for the AWS account?**
- **Two sources on efficacy.** The ROI API's efficacy by disease comes from trial data; CPN's efficacy ratings are expert judgement. Where both appear, label each with its source and link between them.
