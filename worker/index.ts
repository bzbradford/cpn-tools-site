// The tools site's router: /seed-treatments/, /fungicide-roi/ and /trial-summaries/ go to each tool's own Worker over a service binding,
// everything else to this site's static pages. The prefix is stripped on the way in, so a tool's Worker sees
// the paths it already serves, and put back on any redirect it answers with.

interface Env {
  ASSETS: Fetcher
  ROI: Fetcher
  TRIALS: Fetcher
  SEED: Fetcher
}

const TOOLS = { 'seed-treatments': 'SEED', 'fungicide-roi': 'ROI', 'trial-summaries': 'TRIALS' } as const

/** The preview's first paths (2026-12-27, for a day), so links shared then still work */
const MOVED: Record<string, string> = {
  seed: 'seed-treatments',
  risk: 'crop-risk',
  roi: 'fungicide-roi',
  trials: 'trial-summaries',
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url)
    const name = url.pathname.split('/')[1] ?? ''
    if (Object.hasOwn(MOVED, name)) {
      const rest = url.pathname.slice(name.length + 1) || '/'
      return new Response(null, { status: 308, headers: { Location: `/${MOVED[name]}${rest}${url.search}` } })
    }
    if (!Object.hasOwn(TOOLS, name)) return env.ASSETS.fetch(request)
    const prefix = `/${name}`

    // The tools use relative asset paths, which resolve correctly only under a trailing slash
    if (url.pathname === prefix) {
      return new Response(null, { status: 308, headers: { Location: `${prefix}/${url.search}` } })
    }

    const inner = new URL(url)
    inner.pathname = url.pathname.slice(prefix.length)
    const forwarded: Request = new Request(inner, new Request(request, { redirect: 'manual' }))
    // For a tool that writes its own address into a page (the ROI API's docs)
    forwarded.headers.set('X-Forwarded-Prefix', prefix)
    const response = await env[TOOLS[name as keyof typeof TOOLS]].fetch(forwarded)

    const location = response.headers.get('Location')
    if (!location) return response
    const target = new URL(location, inner)
    if (target.host !== inner.host || target.pathname.startsWith(`${prefix}/`)) return response
    const rewritten = new Response(response.body, response)
    rewritten.headers.set('Location', prefix + target.pathname + target.search + target.hash)
    return rewritten
  },
} satisfies ExportedHandler<Env>
