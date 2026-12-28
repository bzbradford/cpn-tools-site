# Decisions

Decisions that concern more than one of the CPN tools, newest last. A tool's own decisions are in its repo. A later decision that changes an earlier one says so.

- **2026-12-08. Cloudflare for now, built to move.** The tools run on a CPN Cloudflare account until UW–Madison hosting is ready; Cloudflare isn't a UW-approved vendor. So: static files, and a plain Docker image for the one API.
- **2026-12-27. Separate apps under a small parent site.** Each tool keeps its own repo, release schedule and deploy. They are built differently, and a broken deploy breaks one tool, not the site.
- **2026-12-27. One hostname, one path per tool,** not a subdomain each: a new tool then needs no new DNS name or certificate.
- **2026-12-27. Links, not iframes.** Each app carries the toolbar itself and switching tools is a normal page load, so links, the Back button and phone layouts keep working. Iframes stay for embedding one tool in another site.
- **2026-12-27. The home page follows the season:** seed treatments before planting, crop risk while the crop grows, fungicide ROI when deciding to spray, trial summaries after harvest. The toolbar has the same order.
- **2026-12-27. One header for every tool:** a slim white toolbar with the CPN and UW–Madison logos, then a dark green band with a yellow label for the kind of tool, its title and a sentence, then any tabs. A cream version of the band was tried and dropped. Notes and disclaimers go below the band.
- **2026-12-27. Red Hat Text, with Roboto Condensed for headings.** Red Hat is UW–Madison's web font and free to bundle. CPN's site names Avenir Next, which can't be bundled, and which only visitors who have it installed see there.
- **2026-12-27. CPN's 2026 brand colors, on trial.** The gold is lightened from `#e4a923` to `#e8b440`, the least that makes it readable as small text on the green (4.5:1).
- **2026-12-27. One page width:** 90rem (1440px) with 24px margins, so 1392px of content; 12px margins on phones.
- **2026-12-27. The shared look is a package here, pinned by commit.** An app picks up a change when its pin moves, so a change can't break a tool that wasn't tested with it.
- **2026-12-27. Full names in the paths:** `/seed-treatments/`, `/crop-risk/`, `/fungicide-roi/`, `/trial-summaries/`. The preview's first ones (`/seed/`, `/risk/`, `/roi/`, `/trials/`) redirect.
- **2026-12-27. Separate repos, not a monorepo.** Three things in the set are held apart on purpose: the seed tool's repo commits its own data and deploys on every push; the ROI app's deploy needs Docker and its models need long runs; and the trial data may be shared with another team, with its own rules on who sees what. What they share is small: a pinned package and checksummed exports. What it costs: a change to the shared look or a path touches several repos. Look at this again if that happens often, or if `@cpn/ui` grows to hold most of the apps' interface.
- **2026-12-27. The trial data in its own repo, with its app beside it.** `cpn-trial-data` moved out of the ROI repo with its history. The app to browse the data goes in the same repo, as the seed tool's does, so this is one new repo and not two.
- **2026-12-27. The home page's tools are cards, each with its own icon,** in place of a corn plant at four stages. The icons follow the CPN logo: flat patches of its greens and gold, parted by white lines. They fill the top of the card, without the logo's ring, which read as a second frame. `scripts/icons/` draws them and the options passed over. The order of the season stays.
- **2026-12-28. CPN's 2026 brand colors stay.** The trial of 2026-12-27 is over; the tools' earlier greens are gone from `tokens.css`.
- **2026-12-28. The Crop Risk Tool stays as it is.** A new project is to replace it, so it isn't moved to the shared look; `/crop-risk/` keeps linking to it until then.
