<script lang="ts">
  // The band under the toolbar, in one of two tones, green (white text, closed by the lime rule) or cream
  // (green text, closed by a thin line): the page's title, a sentence on what it is for, and (children)
  // what belongs on the band, such as an app's tabs.
  import type { Snippet } from 'svelte'

  let {
    title,
    intro,
    tone = 'green',
    rule = true,
    children,
  }: {
    title: string
    intro?: string
    tone?: 'green' | 'cream'
    rule?: boolean
    children?: Snippet
  } = $props()
</script>

<div class={['band', tone, { rule }]}>
  <div class="inner">
    <h1>{title}</h1>
    {#if intro}<p>{intro}</p>{/if}
    {@render children?.()}
  </div>
</div>

<style>
  .green {
    background: var(--color-brand-700);
    color: #fff;
  }
  .green.rule {
    border-bottom: 6px solid var(--color-accent);
  }
  .cream {
    background: var(--color-cream);
    color: var(--color-ink);
  }
  .cream.rule {
    border-bottom: 1px solid var(--color-cream-line);
  }
  .cream h1 {
    color: var(--color-brand-700);
  }
  .inner {
    box-sizing: border-box;
    max-width: var(--container-page);
    margin: 0 auto;
    padding: 2rem 1.5rem 1.75rem;
  }
  h1 {
    margin: 0;
    font-family: var(--font-heading);
    font-size: clamp(2rem, 1.4rem + 2.2vw, 3rem);
    font-weight: 700;
    line-height: 1.1;
    text-wrap: balance;
  }
  p {
    max-width: 42rem;
    margin: 0.75rem 0 0;
    font-size: 1.125rem;
    line-height: 1.6;
  }
  .green p {
    color: rgb(255 255 255 / 0.88);
  }
  .cream p {
    color: var(--color-ink-muted);
  }
  @media (max-width: 40rem) {
    .inner {
      padding: 1.5rem 0.75rem 1.25rem;
    }
    p {
      font-size: 1rem;
    }
  }
</style>
