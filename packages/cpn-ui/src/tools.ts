/** The tools in the toolbar, in the order of the season. Add a tool here, then rebuild each app. */
export const TOOLS = [
  { id: 'seed', path: '/seed/', label: 'Seed treatments' },
  { id: 'risk', path: '/risk/', label: 'Crop risk' },
  { id: 'roi', path: '/roi/', label: 'Fungicide ROI' },
  { id: 'trials', path: '/trials/', label: 'Trial summaries' },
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
