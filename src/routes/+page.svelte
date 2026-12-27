<script lang="ts">
  import { TitleBand } from '@cpn/ui'

  import Corn from '#lib/Corn.svelte'
  import { SEASON } from '#lib/season.ts'
</script>

<svelte:head>
  <title>Crop protection tools | Crop Protection Network</title>
  <meta
    name="description"
    content="Decision tools from the Crop Protection Network and UW–Madison: seed treatments, crop risk, fungicide return on investment and trial summaries."
  />
</svelte:head>

<main id="main" tabindex="-1">
  <TitleBand
    eyebrow="Decision tools"
    title="Crop protection tools for every point in the season"
    intro="Built on university field trials, EPA registrations and weather models."
    rule={false}
  />

  <!-- The band's lime rule is the soil line: each tool's plant stands on it, its roots and text below -->
  <div class="season">
    <ul class="cols">
      {#each SEASON as tool (tool.id)}
        <li class="tool">
          <div class="scene">
            <div class="shoot"><Corn stage={tool.stage} part="shoot" /></div>
            <div class="root"><Corn stage={tool.stage} part="root" /></div>
          </div>
          <div class="text">
            <p class="text-ink-muted">{tool.when}</p>
            <h2 class="mt-0.5 text-2xl font-bold">
              <a
                href={tool.path}
                class="text-brand-700 underline decoration-accent decoration-2 underline-offset-4 hover:decoration-brand-600"
              >
                {tool.name}
              </a>
            </h2>
            <p class="mt-2 max-w-[38ch] leading-relaxed">{tool.text}</p>
          </div>
        </li>
      {/each}
    </ul>
  </div>
</main>

<style>
  .season {
    --shoot: clamp(9rem, 17vw, 15rem);
    --rule: 6px;
    background: linear-gradient(
      var(--color-brand-700) var(--shoot),
      var(--color-accent) var(--shoot) calc(var(--shoot) + var(--rule)),
      transparent 0
    );
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    column-gap: 2rem;
    max-width: var(--container-page);
    margin: 0 auto;
    padding: 0 1.5rem 3.5rem;
  }
  .shoot {
    height: var(--shoot);
  }
  .root {
    height: 3.75rem;
    margin-top: var(--rule);
  }
  /* The drawings keep to the left edge of their text */
  .scene {
    width: calc(var(--shoot) * 200 / 220);
    margin-left: calc(var(--shoot) * -0.12);
  }
  .text {
    margin-top: 0.75rem;
  }
  @media (max-width: 56rem) {
    /* One tool per row, its plant beside it, each on its own piece of ground */
    .season {
      --shoot: 6.5rem;
      background: none;
    }
    .cols {
      grid-template-columns: 1fr;
      padding: 0;
    }
    .tool {
      display: grid;
      grid-template-columns: 6.5rem 1fr;
      column-gap: 1rem;
      padding-right: 0.75rem;
    }
    .tool:not(:last-child) .text {
      border-bottom: 1px solid var(--color-line);
    }
    .scene {
      width: auto;
      margin: 0;
      background: linear-gradient(
        var(--color-brand-700) var(--shoot),
        var(--color-accent) var(--shoot) calc(var(--shoot) + var(--rule)),
        transparent 0
      );
    }
    .root {
      height: 1.875rem;
    }
    .text {
      margin: 0;
      padding: 1rem 0 1.5rem;
    }
  }
</style>
