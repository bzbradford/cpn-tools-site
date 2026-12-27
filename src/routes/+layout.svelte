<script lang="ts">
  import { page } from '$app/state'
  import { Footer, Toolbar } from '@cpn/ui'
  import icon180 from '@cpn/ui/assets/favicon-180.png'
  import icon32 from '@cpn/ui/assets/favicon-32.png'

  import '../app.css'

  let { children } = $props()

  const current = $derived(
    page.route.id === '/' ? 'home' : page.route.id === '/crop-risk' ? 'risk' : undefined,
  )
</script>

<svelte:head>
  <link rel="icon" type="image/png" sizes="32x32" href={icon32} />
  <link rel="apple-touch-icon" sizes="180x180" href={icon180} />
</svelte:head>

<div class="flex min-h-dvh flex-col">
  <a
    href="#main"
    class="absolute top-2 left-2 z-10 -translate-y-20 rounded-md bg-surface-raised px-3 py-2 font-bold text-brand-700 focus:translate-y-0"
  >
    Skip to content
  </a>
  <Toolbar {current} />
  <div class="flex-1">{@render children()}</div>
  <Footer />
</div>
