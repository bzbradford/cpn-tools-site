<script lang="ts">
  // The bar on top of every tool: the CPN and UW–Madison logos and a link to each tool. Plain links and
  // scoped CSS, no script, so it also works as static HTML (scripts/export-toolbar.mjs, for the Quarto book).
  // It scrolls away: the tools pin their own controls to the top.
  import cpnLogo from './assets/cpn-logo.png'
  import uwLogo from './assets/uw-madison-logo.png'
  import { toolbarLinks, type ToolId } from './tools'

  let {
    current,
    base = '',
  }: {
    /** The tool being shown, marked in the bar */
    current?: ToolId | 'home'
    /** The tools site's origin, for an app served from another address; '' on the site itself */
    base?: string
  } = $props()
</script>

<header class="cpn-toolbar">
  <div class="inner">
    <div class="logos">
      <a class="cpn" href="https://cropprotectionnetwork.org/" target="_blank" rel="noopener noreferrer">
        <img src={cpnLogo} width="640" height="232" alt="Crop Protection Network (opens in a new tab)" />
      </a>
      <a class="uw" href="https://www.wisc.edu/" target="_blank" rel="noopener noreferrer">
        <img
          src={uwLogo}
          width="600"
          height="262"
          alt="University of Wisconsin–Madison (opens in a new tab)"
        />
      </a>
    </div>
    <nav aria-label="Tools">
      <ul>
        {#each toolbarLinks(base) as link (link.id)}
          <li>
            <a href={link.href} aria-current={link.id === current ? 'page' : undefined}>{link.label}</a>
          </li>
        {/each}
      </ul>
    </nav>
  </div>
</header>

<style>
  .cpn-toolbar {
    background: var(--color-surface-raised);
    border-top: 4px solid var(--color-brand-600);
    border-bottom: 1px solid var(--color-line);
    font-family: var(--font-heading);
    line-height: 1.25;
  }
  .inner {
    display: flex;
    flex-wrap: wrap;
    align-items: stretch;
    justify-content: space-between;
    column-gap: 1.5rem;
    box-sizing: border-box;
    max-width: var(--container-page);
    margin: 0 auto;
    padding: 0 1.5rem;
  }
  .logos {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .logos a {
    display: block;
    border-radius: 0.25rem;
  }
  .logos img {
    display: block;
    width: auto;
    max-width: none;
  }
  .cpn img {
    height: 2.75rem;
  }
  /* UW–Madison's file is used as issued, with its clear space, so it is set taller to match by eye */
  .uw img {
    height: 4.25rem;
  }
  nav {
    display: flex;
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    margin: 0;
  }
  nav a {
    display: flex;
    align-items: center;
    padding: 0.25rem 0.875rem 0;
    border-bottom: 4px solid transparent;
    color: var(--color-ink);
    font-size: 1.0625rem;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
  }
  nav a:hover {
    border-bottom-color: var(--color-line);
    color: var(--color-brand-600);
  }
  nav a[aria-current] {
    border-bottom-color: var(--color-accent);
    color: var(--color-brand-700);
    font-weight: 700;
  }
  a:focus-visible {
    outline: 2px solid var(--color-brand-600);
    outline-offset: -2px;
  }
  @media (max-width: 63.99rem) {
    .cpn img {
      height: 2.375rem;
    }
    .uw img {
      height: 3.625rem;
    }
    /* Under the logos, wrapping rather than scrolling, so every tool is in sight */
    nav {
      width: 100%;
      border-top: 1px solid var(--color-line);
    }
    /* The first link's text lines up with the page's edge */
    ul {
      margin-left: -0.625rem;
    }
    nav a {
      min-height: 2.5rem;
      padding: 0.125rem 0.625rem 0;
      font-size: 1rem;
    }
  }
  @media (max-width: 40rem) {
    .inner {
      padding: 0 0.75rem;
    }
  }
  @media print {
    .cpn-toolbar {
      display: none;
    }
  }
</style>
