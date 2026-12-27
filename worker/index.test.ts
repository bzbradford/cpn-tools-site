import { beforeEach, expect, test, vi } from 'vitest'

import router from './index'

const HOST = 'https://tools.example'
let calls: string[]
let answer: () => Response
let prefixes: (string | null)[]

beforeEach(() => {
  calls = []
  prefixes = []
  answer = () => new Response('ok')
})

function get(path: string) {
  const worker = (name: string) => ({
    fetch: vi.fn(async (request: Request) => {
      const { pathname, search } = new URL(request.url)
      prefixes.push(request.headers.get('X-Forwarded-Prefix'))
      calls.push(`${name} ${pathname}${search}`)
      return answer()
    }),
  })
  const env = { ASSETS: worker('site'), ROI: worker('roi'), TRIALS: worker('trials'), SEED: worker('seed') }
  type Handler = (request: Request, env: unknown) => Promise<Response>
  return (router.fetch as unknown as Handler)(new Request(HOST + path), env)
}

test.each([
  ['/', 'site /'],
  ['/crop-risk/', 'site /crop-risk/'],
  ['/seeds/', 'site /seeds/'],
  ['/constructor/', 'site /constructor/'],
  ['/seed-treatments/', 'seed /'],
  ['/seed-treatments/data/catalog.json', 'seed /data/catalog.json'],
  ['/fungicide-roi/api/v1/crops?x=1', 'roi /api/v1/crops?x=1'],
  ['/trial-summaries/corn-foliar', 'trials /corn-foliar'],
])('%s goes to %s', async (path, expected) => {
  await get(path)
  expect(calls).toEqual([expected])
})

test('a tool is told the prefix it is served under', async () => {
  await get('/fungicide-roi/api/docs')
  await get('/crop-risk/')
  expect(prefixes).toEqual(['/fungicide-roi', null])
})

test('a tool without its trailing slash is redirected, query kept', async () => {
  const response = await get('/seed-treatments?embed')
  expect(response.status).toBe(308)
  expect(response.headers.get('Location')).toBe('/seed-treatments/?embed')
  expect(calls).toEqual([])
})

test.each([
  ['/corn-foliar', '/trial-summaries/corn-foliar'],
  [`${HOST}/corn-foliar?a=1`, '/trial-summaries/corn-foliar?a=1'],
  ['/trial-summaries/corn-foliar', '/trial-summaries/corn-foliar'],
  ['https://elsewhere.example/x', 'https://elsewhere.example/x'],
])('a tool redirecting to %s sends the reader to %s', async (location, expected) => {
  answer = () => new Response(null, { status: 307, headers: { Location: location } })
  const response = await get('/trial-summaries/corn-foliar.html')
  expect(response.status).toBe(307)
  expect(response.headers.get('Location')).toBe(expected)
})

test.each([
  ['/roi', '/fungicide-roi/'],
  ['/roi/api/v1/crops?x=1', '/fungicide-roi/api/v1/crops?x=1'],
  ['/seed/?q=maxim', '/seed-treatments/?q=maxim'],
  ['/trials/corn-foliar', '/trial-summaries/corn-foliar'],
  ['/risk/', '/crop-risk/'],
])('the first path %s moved to %s', async (path, expected) => {
  const response = await get(path)
  expect(response.status).toBe(308)
  expect(response.headers.get('Location')).toBe(expected)
  expect(calls).toEqual([])
})
