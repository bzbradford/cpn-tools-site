// Writes the toolbar as one HTML file, styles, tokens and logos inside, for pages that aren't built with Svelte
// (the Quarto book, as include-before-body): node scripts/export-toolbar.mjs <tool id> <file> [site origin]
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const [current, file, base = ''] = process.argv.slice(2)
const ui = new URL('../packages/cpn-ui/', import.meta.url)

const server = await createServer({
  configFile: false,
  root: ui.pathname,
  logLevel: 'error',
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
  plugins: [svelte({ configFile: false, compilerOptions: { css: 'injected' } })],
})
try {
  const { TOOLS, Toolbar } = await server.ssrLoadModule('/src/index.ts')
  if (!file || !TOOLS.some((tool) => tool.id === current)) {
    throw new Error(
      `usage: export-toolbar.mjs <${TOOLS.map((tool) => tool.id).join('|')}> <file> [site origin]`,
    )
  }
  const { render } = await server.ssrLoadModule('svelte/server')
  const { head, body } = await render(Toolbar, { props: { current, base } })

  let html = body
  for (const [, path] of body.matchAll(/src="([^"]+\.png)"/g)) {
    const data = await readFile(new URL(`.${path}`, ui), 'base64')
    html = html.replace(path, `data:image/png;base64,${data}`)
  }
  const tokens = (await readFile(new URL('src/tokens.css', ui), 'utf8')).replace('@theme static', ':root')
  await writeFile(file, `<style>\n${tokens}</style>\n${head}\n${html}\n`)
} finally {
  await server.close()
}
