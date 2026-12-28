// Draws the tool icons, every option tried, as SVG files: framed like the logo, and in bare/ the picture alone.
//   node scripts/icons/build.mjs [folder]    (design/icons without one)
// The pictures are in icons.mjs, the colors and shapes they share in lib.mjs. The home page's four are copies of
// bare/ ones in src/lib/icons/: seed-2-bag-2, risk-4-leaf-map-2, roi-3-aerial-2 and trials-2-landscape-2.
import fs from 'node:fs'
import { ICONS } from './icons.mjs'
import { setPre } from './lib.mjs'

const folder = process.argv[2] ?? new URL('../../design/icons', import.meta.url).pathname
fs.mkdirSync(`${folder}/bare`, { recursive: true })
const box = (inset, r) =>
  `<rect x="${inset}" y="${inset}" width="${256 - 2 * inset}" height="${256 - 2 * inset}" rx="${r}"`
const save = (file, body) =>
  fs.writeFileSync(
    `${folder}/${file}`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" stroke-linejoin="round">${body}</svg>\n`.replace(
      /></g,
      '>\n<',
    ),
  )

for (const [name, draw] of Object.entries(ICONS)) {
  // Ids carry the icon's name, so that several can be inlined in one page
  setPre(`${name}-bare`)
  save(`bare/${name}.svg`, `<g transform="translate(-2 -2) scale(1.015625)">${draw()}</g>`)
  setPre(name)
  save(
    `${name}.svg`,
    `<clipPath id="${name}-f">${box(12, 33)}/></clipPath>${box(4, 40)} fill="#fff"/>` +
      `<g clip-path="url(#${name}-f)"><g transform="translate(14 14) scale(.890625)">${draw()}</g></g>` +
      `${box(12.5, 32.5)} fill="none" stroke="#fff" stroke-width="8"/>${box(4.5, 39.5)} fill="none" stroke="#00572f" stroke-width="9"/>`,
  )
}
