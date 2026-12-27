import { TOOLS, toolbarLinks } from '@cpn/ui/tools'
import { expect, test } from 'vitest'

test('the toolbar starts at the home page and links every tool under a trailing slash', () => {
  const links = toolbarLinks()
  expect(links[0]).toMatchObject({ id: 'home', href: '/' })
  expect(links.slice(1).map((link) => link.id)).toEqual(TOOLS.map((tool) => tool.id))
  for (const { href } of links) expect(href).toMatch(/^\/([\w-]+\/)?$/)
})

test('an app at another address links to the tools site', () => {
  for (const base of ['https://tools.example', 'https://tools.example/']) {
    expect(toolbarLinks(base).map((link) => link.href)).toContain('https://tools.example/fungicide-roi/')
  }
})
