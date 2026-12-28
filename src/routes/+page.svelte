<script lang="ts">
  import { TitleBand } from '@cpn/ui'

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
  />

  <ul class="cards">
    {#each SEASON as tool (tool.id)}
      <li class="card">
        <img class="icon" src={tool.icon} alt="" width="256" height="256" />
        <div class="name">
          <p class="text-sm text-ink-muted">{tool.when}</p>
          <h2 class="mt-0.5 text-2xl/tight font-bold text-brand-700">
            <a href={tool.path}>{tool.name}</a>
          </h2>
        </div>
        <p class="text leading-relaxed">{tool.text}</p>
      </li>
    {/each}
  </ul>
</main>

<style>
  .cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    max-width: var(--container-page);
    margin: 0 auto;
    padding: 2.5rem 1.5rem 3.5rem;
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--color-line);
    border-radius: 0.75rem;
    background: var(--color-surface-raised);
  }
  .icon {
    width: 100%;
    height: auto;
  }
  .name {
    padding: 1.125rem 1.25rem 0;
  }
  .text {
    padding: 0.5rem 1.25rem 1.5rem;
  }
  /* The whole card is the link's target */
  a::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }
  .card:hover {
    border-color: var(--color-brand-600);
  }
  .card:hover a {
    text-decoration: underline;
    text-decoration-color: var(--color-accent);
    text-decoration-thickness: 3px;
    text-underline-offset: 4px;
  }
  .card:has(a:focus-visible) {
    outline: 3px solid var(--color-brand-600);
    outline-offset: 3px;
  }
  a:focus-visible {
    outline: none;
  }
  @media (max-width: 64rem) {
    .cards {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media (max-width: 40rem) {
    /* Icon and name side by side, so that all four tools are a short scroll */
    .cards {
      grid-template-columns: 1fr;
      gap: 0.75rem;
      padding: 1rem 0.75rem 2rem;
    }
    .card {
      display: grid;
      grid-template-columns: 7.5rem 1fr;
      align-items: center;
    }
    .name {
      padding: 0.75rem 1rem;
    }
    .text {
      grid-column: 1 / -1;
      padding: 0.75rem 1rem 1rem;
    }
  }
</style>
