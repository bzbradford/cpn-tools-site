/** The tools in the toolbar, in the order of the season. Add a tool here, then rebuild each app. */
export const TOOLS = [
  { id: 'seed', path: '/seed-treatments/', label: 'Seed treatments' },
  { id: 'risk', path: '/crop-risk/', label: 'Crop risk' },
  { id: 'roi', path: '/fungicide-roi/', label: 'Fungicide ROI' },
  { id: 'trials', path: '/trial-summaries/', label: 'Trial summaries' },
] as const

export type ToolId = (typeof TOOLS)[number]['id']

/** The toolbar's links: the home page, then each tool; `base` is the site's origin, '' on the site itself. */
export function toolbarLinks(base = '') {
  const root = base.replace(/\/+$/, '')
  return [{ id: 'home', path: '/', label: 'All tools' } as const, ...TOOLS].map((tool) => ({
    ...tool,
    href: root + tool.path,
  }))
}
