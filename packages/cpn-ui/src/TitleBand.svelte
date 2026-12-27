<script lang="ts">
  // The dark green band under the toolbar, the same in every tool: in yellow what the tool is, then its title
  // and a sentence on what it is for. Children sit on the band's foot, against the lime rule: an app's tabs.
  import type { Snippet } from 'svelte'

  let {
    title,
    eyebrow,
    intro,
    rule = true,
    titleTag = 'h1',
    children,
  }: {
    title: string
    /** The kind of tool or its topic, above the title */
    eyebrow?: string
    intro?: string
    /** The lime line that closes the band */
    rule?: boolean
    /** 'p' where the page has a main heading of its own, such as a book's chapters */
    titleTag?: 'h1' | 'p'
    children?: Snippet
  } = $props()
</script>

<div class={['band', { rule }]}>
  <div class="inner">
    <div class="title">
      {#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
      <svelte:element this={titleTag} class="name">{title}</svelte:element>
      {#if intro}<p class="intro">{intro}</p>{/if}
    </div>
    {@render children?.()}
  </div>
</div>

<style>
  .band {
    background: var(--color-brand-700);
    color: #fff;
  }
  .rule {
    border-bottom: 6px solid var(--color-accent);
  }
  .inner {
    box-sizing: border-box;
    max-width: var(--container-page);
    margin: 0 auto;
    padding: 0 var(--page-gutter, 1.5rem);
  }
  .title {
    padding: 1.75rem 0 1.25rem;
  }
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    margin: 0 0 0.375rem;
    color: var(--color-yellow);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    line-height: 1.35;
    text-transform: uppercase;
  }
  .eyebrow::before {
    content: '';
    flex: none;
    width: 1.5rem;
    height: 0.25rem;
    border-radius: 9999px;
    background: currentColor;
  }
  .name {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 2.25rem;
    font-weight: 700;
    line-height: 1.11;
    text-wrap: balance;
  }
  .intro {
    max-width: 48rem;
    margin: 0.5rem 0 0;
    color: rgb(255 255 255 / 0.85);
    font-size: 1rem;
    line-height: 1.625;
  }
  @media (max-width: 40rem) {
    .inner {
      padding: 0 var(--page-gutter, 0.75rem);
    }
    .title {
      padding: 1.25rem 0 1rem;
    }
    .name {
      font-size: 1.875rem;
    }
  }
</style>
