export const K = '#00321b',
  D = '#00572f',
  M = '#347a3e',
  L = '#6ba041',
  G = '#e4a923',
  W = '#fff',
  G2 = '#f0c75e',
  G3 = '#c98d14'
export const n = (v) => +(+v).toFixed(1)
export const P = (x, y) => `${n(x)} ${n(y)}`
export const poly = (pts) => 'M' + pts.map((p) => P(...p)).join('L') + 'Z'
export const path = (d, fill, extra = '') => `<path fill="${fill}" d="${d}"${extra ? ' ' + extra : ''}/>`
export const line = (d, w = 8, c = W, extra = '') =>
  `<path fill="none" stroke="${c}" stroke-width="${w}" d="${d}"${extra ? ' ' + extra : ''}/>`
export const out = (d, fill, w = 8, c = W) =>
  `<path fill="${fill}" stroke="${c}" stroke-width="${w}" d="${d}"/>`
export const circ = (x, y, r, f, w = 0, c = W) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${w ? ` stroke="${c}" stroke-width="${w}"` : ''}/>`
export const g = (t, ...c) => `<g transform="${t}">${c.flat(9).join('')}</g>`
export const lerp = (a, b, t) => a + (b - a) * t
export const mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)]
// convex polygon inset by d
export function inset(pts, d) {
  const N = pts.length
  let A = 0
  for (let i = 0; i < N; i++) {
    const [a, b] = pts[i],
      [c, e] = pts[(i + 1) % N]
    A += a * e - c * b
  }
  const s = A > 0 ? 1 : -1
  const L = pts.map((p, i) => {
    const q = pts[(i + 1) % N],
      dx = q[0] - p[0],
      dy = q[1] - p[1],
      l = Math.hypot(dx, dy)
    const nx = (-dy / l) * s,
      ny = (dx / l) * s
    return [p[0] + nx * d, p[1] + ny * d, dx, dy]
  })
  return pts.map((_, i) => {
    const [a, b, c, e] = L[(i + N - 1) % N],
      [x, y, u, v] = L[i]
    const den = c * v - e * u
    const t = ((x - a) * v - (y - b) * u) / den
    return [a + c * t, b + e * t]
  })
}
export function round(pts, r) {
  const N = pts.length
  let d = ''
  pts.forEach((p, i) => {
    const a = pts[(i + N - 1) % N],
      b = pts[(i + 1) % N]
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]),
      lb = Math.hypot(b[0] - p[0], b[1] - p[1])
    const s = mix(p, a, Math.min(r / la, 0.48)),
      e = mix(p, b, Math.min(r / lb, 0.48))
    d += (i ? 'L' : 'M') + P(...s) + 'Q' + P(...p) + ' ' + P(...e)
  })
  return d + 'Z'
}
export const cell = (pts, fill, gap = 8, r = 2) => path(round(inset(pts, gap / 2), r), fill)
// smooth curve through points (Catmull-Rom)
export function smooth(pts, start = 'M') {
  let d = start + P(...pts[0])
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] || pts[i],
      b = pts[i],
      c = pts[i + 1],
      e = pts[i + 2] || c
    d +=
      'C' +
      P(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6) +
      ' ' +
      P(c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6) +
      ' ' +
      P(...c)
  }
  return d
}
let cid = 0,
  pre = ''
export const setPre = (p) => {
  pre = p
  cid = 0
}
export function clip(d, ...kids) {
  const id = `${pre}-${++cid}`
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${kids.flat(9).join('')}</g>`
}
// A leaf from its base at 0,0 pointing up to 0,-len, in the logo's way: midrib, chevron veins, a tone per band
export function leaf(
  len,
  w,
  tones,
  { slope = 0.62, lw = 8, vw = 7, first = 0.16, base = 0.42, right, spots = [], outline = true } = {},
) {
  const o = `M0 0C${P(-w * 1.05, -len * 0.04)} ${P(-w * 1.3, -len * base * 1.35)} ${P(0, -len)}C${P(w * 1.3, -len * base * 1.35)} ${P(w * 1.05, -len * 0.04)} 0 0Z`
  const N = tones.length,
    X = w * 1.5,
    k = X * slope,
    t = (i) => (i <= 0 ? len * 0.5 : -(first + ((1 - first) * (i - 1)) / (N - 0.35)) * len)
  const band = (i, s) => {
    const a = i === 0 ? len : t(i),
      b = i === N - 1 ? -len * 2 : t(i + 1)
    return poly([
      [0, a],
      [s * X, a - k],
      [s * X, b - k],
      [0, b],
    ])
  }
  let s = ''
  tones.forEach((c, i) => {
    s += path(band(i, -1), c) + path(band(i, 1), (right || tones)[i])
  })
  let v = ''
  for (let i = 1; i < N; i++) v += `M${P(-X, t(i) - k)}L${P(0, t(i))}L${P(X, t(i) - k)}`
  return clip(o, s, line(v + `M0 0V${n(-len)}`, vw), spots) + (outline ? line(o, lw) : '')
}
export const bez = (p, t) => {
  const u = 1 - t
  return [0, 1].map(
    (i) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i],
  )
}
export const tan = (p, t) => {
  const u = 1 - t
  const d = [0, 1].map(
    (i) =>
      3 * u * u * (p[1][i] - p[0][i]) + 6 * u * t * (p[2][i] - p[1][i]) + 3 * t * t * (p[3][i] - p[2][i]),
  )
  const l = Math.hypot(...d)
  return d.map((v) => v / l)
}
// A strap leaf (corn) along a curve: f from -1 (left edge) to 1 (right edge)
export function strap(p, width) {
  const at = (t, f) => {
    const [x, y] = bez(p, t),
      [a, b] = tan(p, t),
      w = width(t) * f
    return [x - b * w * -1 * -1, y + a * w]
  }
  const edge = (f, a = 0, b = 1, N = 10) => Array.from({ length: N + 1 }, (_, i) => at(lerp(a, b, i / N), f))
  return {
    at,
    edge,
    band: (f0, f1, a = 0, b = 1) => smooth(edge(f0, a, b)) + smooth(edge(f1, a, b).reverse(), 'L') + 'Z',
    vein: (f, a = 0, b = 1) => smooth(edge(f, a, b)),
    ang: (t) => {
      const [a, b] = tan(p, t)
      return (Math.atan2(b, a) * 180) / Math.PI
    },
  }
}
// kernel: crown up, tip down, about 100 wide and 120 high, centred on 0,0
export const KERNEL =
  'M0 -56C-14 -56 -24 -59 -36 -57C-51 -54 -56 -36 -51 -13C-44 14 -30 33 -18 49Q-11 59 0 59Q11 59 18 49C30 33 44 14 51 -13C56 -36 51 -54 36 -57C24 -59 14 -56 0 -56Z'
export const GERM = 'M0 -10C-14 -10 -22 6 -19 20C-16 32 -8 38 0 41C8 38 16 32 19 20C22 6 14 -10 0 -10Z'
