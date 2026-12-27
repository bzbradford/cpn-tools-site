<script lang="ts">
  // The foot of every tool: who makes it and the short disclaimer. An app's own notes go in children, above.
  import type { Snippet } from 'svelte'

  let { children }: { children?: Snippet } = $props()
</script>

<footer>
  <div class="inner">
    {@render children?.()}
    <p>
      From the <a href="https://cropprotectionnetwork.org/" target="_blank" rel="noopener noreferrer">
        Crop Protection Network
      </a>
      and the
      <a href="https://www.wisc.edu/" target="_blank" rel="noopener noreferrer">
        University of Wisconsin–Madison
      </a>.
    </p>
    <p>
      These tools are educational. They don’t replace the product label: read it and follow it before buying
      or applying any pesticide.
    </p>
  </div>
</footer>

<style>
  footer {
    border-top: 1px solid var(--color-line);
    background: var(--color-surface-raised);
    color: var(--color-ink-muted);
    font-size: 0.875rem;
    line-height: 1.6;
  }
  .inner {
    box-sizing: border-box;
    max-width: var(--container-page);
    margin: 0 auto;
    padding: 1.5rem;
  }
  p {
    max-width: 75ch;
    margin: 0 0 0.25rem;
  }
  a {
    color: var(--color-brand-600);
    text-decoration: underline;
  }
  a:focus-visible {
    outline: 2px solid var(--color-brand-600);
    outline-offset: 2px;
  }
  @media (max-width: 40rem) {
    .inner {
      padding: 1.25rem 0.75rem;
    }
  }
</style>
