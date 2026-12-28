# Deploying

## Shape

A Cloudflare Worker, `tools`, serves this site's pages (`build/`) as static assets and forwards each tool's paths to that tool's own Worker over a service binding (`worker/index.ts`, `wrangler.jsonc`).

| Path                | Worker                           | Deployed from                                    |
| ------------------- | -------------------------------- | ------------------------------------------------ |
| `/`, `/crop-risk/`  | `tools`                          | here                                             |
| `/seed-treatments/` | `seed-treatments`                | `whats-on-your-seed-v2`, on every push to `main` |
| `/fungicide-roi/`   | `roi` (with the API's container) | `cpn-roi-app/worker`, by hand                    |
| `/trial-summaries/` | `trials`                         | `cpn-roi-app`, `bin/publish-summaries`, by hand  |

The router strips the prefix, so a tool's Worker sees the paths it also serves at its own address, and names it in `X-Forwarded-Prefix`: the ROI API uses that to write the right address into its docs page. It puts the prefix back on redirects.

Account setup, costs and the API container are in `cpn-roi-app/docs/deploy.md`.

## This site

`pnpm exec wrangler login` once, then `pnpm run deploy`. After the very first deploy some pages answered 404 or 503 for about half a minute; wait and check again before looking for a cause.

To go back: `pnpm exec wrangler rollback --name tools` (or another Worker's name).

## Changing the shared look

1. Change `packages/cpn-ui`, look at it with `pnpm dev`, commit and push.
2. In each Svelte app (`whats-on-your-seed-v2`; `cpn-roi-app/web`), move the pin to the new commit and run its checks:

   ```bash
   pnpm add -D "github:bzbradford/cpn-tools-site#<commit>&path:/packages/cpn-ui"
   ```

3. For the trial summaries, export the toolbar again (the command is in `cpn-roi-app/docs/deploy.md`) and copy the font files if they changed.
4. Deploy each.

To try a change in an app before pushing it, point its pin at `git+file:///<path to this repo>#<commit>&path:/packages/cpn-ui`, and don't commit that.

## Adding a tool, or changing a path

1. `packages/cpn-ui/src/tools.ts`: the toolbar.
2. `src/lib/season.ts`: the home page, with an icon in `src/lib/icons/`.
3. If it is served here: `worker/index.ts`, `wrangler.jsonc` (the binding and `run_worker_first`) and the exceptions in `vite.config.ts`.
4. The app: relative asset paths, and the toolbar shown only under its path (`tools-site.ts` in the existing apps).
5. Then the steps above, so every toolbar has it. For a changed path, keep a redirect (`MOVED` in the router). Deploy the apps before this site.

## Moving to AWS

- **CloudFront** routes the same paths: static files in S3, the ROI API's Docker image on a container service. The Workers' code is replaced, not ported.
- **CloudFront doesn't strip prefixes.** Put each app's files under its path in S3, and set `CPN_ROI_ROOT_PATH=/fungicide-roi/api` for the API.
- **Redirects** the Workers do today need a CloudFront Function: `/fungicide-roi` to `/fungicide-roi/`, a folder to its `index.html`, and `corn-foliar.html` to `corn-foliar` in the trial summaries.
- **The API's allowed hosts** (`CPN_ROI_ALLOWED_HOSTS`): add the new hostname, or its MCP endpoint refuses it.
- **UW–Madison:** the account is [requested here](https://kb.wisc.edu/162624); a `wisc.edu` hostname and certificate for CloudFront are described [here](https://kb.wisc.edu/127377) (an older page: confirm with DoIT).
- **Logos:** follow UW–Madison's rules for its logo beside a partner's.
