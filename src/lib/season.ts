/** The home page's tools in the order a season needs them, each with its picture. */
import { TOOLS, type ToolId } from '@cpn/ui'

import risk from './icons/risk.svg'
import roi from './icons/roi.svg'
import seed from './icons/seed.svg'
import trials from './icons/trials.svg'

interface Entry {
  icon: string
  when: string
  name: string
  text: string
}

const ENTRIES: Record<ToolId, Entry> = {
  seed: {
    icon: seed,
    when: 'Before planting',
    name: 'Seed treatment database',
    text: 'Look up what is on your seed: the active ingredients, what each one is for, and how registered products compare.',
  },
  risk: {
    icon: risk,
    when: 'While the crop grows',
    name: 'Crop Risk Tool',
    text: 'Check whether recent weather at your location has favored diseases and insects in field, vegetable and tree crops.',
  },
  roi: {
    icon: roi,
    when: 'Deciding whether to spray',
    name: 'Fungicide ROI Calculator',
    text: 'See which fungicide programs are expected to pay at your yield, prices and disease pressure, in corn, soybean and alfalfa.',
  },
  trials: {
    icon: trials,
    when: 'After harvest',
    name: 'Trial summaries',
    text: 'See what the university trials behind the calculator measured: where they ran, how much disease they had, and how yields responded.',
  },
}

export const SEASON = TOOLS.map((tool) => ({ ...tool, ...ENTRIES[tool.id] }))
