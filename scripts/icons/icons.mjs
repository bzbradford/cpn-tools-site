import {
  K,
  D,
  M,
  L,
  G,
  W,
  G2,
  G3,
  n,
  P,
  poly,
  path,
  line,
  out,
  circ,
  g,
  lerp,
  inset,
  round,
  cell,
  smooth,
  clip,
  leaf,
  strap,
  KERNEL,
  GERM,
} from './lib.mjs'
const full = (c) => path('M0 0H256V256H0Z', c)
const rows = (vx, vy, xs, yb, tones) =>
  xs
    .slice(0, -1)
    .map((x, i) =>
      path(
        poly([
          [vx, vy],
          [x, yb],
          [xs[i + 1], yb],
        ]),
        tones[i % tones.length],
      ),
    )
    .join('') + line(xs.map((x) => `M${P(vx, vy)}L${P(x, yb)}`).join(''), 6)

// Rows seen from above as the logo's leaf: each a midrib with chevron leaves, closing on a vanishing point
const herring = (V, hz, yb, xs, tones, vw = 5) =>
  xs
    .slice(0, -1)
    .map((x, i) => {
      const at = (u, y) => [lerp(V[0], lerp(x, xs[i + 1], u), (y - V[1]) / (yb - V[1])), y],
        T = tones[i % tones.length]
      let y = hz,
        s = '',
        v = '',
        step = (hz - V[1]) * 0.42
      const ys = [hz]
      while (y < yb + 90) {
        y += step
        step *= 1.42
        ys.push(y)
      }
      for (let j = 0; j < ys.length - 1; j++) {
        const h = (ys[j + 1] - ys[j]) * 0.75
        s += path(
          poly([
            at(0, ys[j] - h),
            at(0.5, ys[j]),
            at(1, ys[j] - h),
            at(1, ys[j + 1] - h),
            at(0.5, ys[j + 1]),
            at(0, ys[j + 1] - h),
          ]),
          T[j % T.length],
        )
        if (j) v += `M${P(...at(0, ys[j] - h))}L${P(...at(0.5, ys[j]))}L${P(...at(1, ys[j] - h))}`
      }
      return (
        clip(poly([at(0, hz), at(1, hz), at(1, yb), at(0, yb)]), s, line(v, vw - 1)) +
        line(`M${P(...at(0, hz))}L${P(...at(0, yb))}M${P(...at(1, hz))}L${P(...at(1, yb))}`, vw + 2)
      )
    })
    .join('')
export const ICONS = {}

// ---------- Seed treatments
ICONS['seed-1-kernel'] = () => {
  // The logo's leaf turned into a kernel: its upper bands are the coat, bare kernel shows below
  const k = g(
    'translate(130 130) rotate(24) scale(1.72)',
    clip(
      KERNEL,
      path('M-70 -70H70V70H-70Z', G),
      path(
        poly([
          [0, -19],
          [-70, 26],
          [-70, -90],
          [70, -90],
          [70, 26],
        ]),
        M,
      ),
      path(
        poly([
          [0, -41],
          [-70, 4],
          [-70, -90],
          [70, -90],
          [70, 4],
        ]),
        L,
      ),
      line('M-70 26L0 -19L70 26M-70 4L0 -41L70 4', 4.6),
      path('M-30 48H30V70H-30Z', G3),
      line('M-30 46H30', 4),
    ),
    out(GERM, G2, 4.6),
    line(KERNEL, 4.8),
  )
  return (
    full(D) +
    path('M0 0H256V110L0 190Z', G) +
    path('M0 190L256 110V182L0 262Z', L) +
    line('M-32 200L288 100M-32 272L288 172', 8) +
    k
  )
}

ICONS['seed-2-bag'] = () => {
  const bag =
    'M56 26L200 26C205 58 210 92 210 126C210 164 207 198 200 230Q128 242 56 230C49 198 46 164 46 126C46 92 51 58 56 26Z'
  const kern = (x, y, r, s = 0.36) =>
    g(
      `translate(${x} ${y}) rotate(${r}) scale(${s})`,
      line(KERNEL, 38),
      clip(
        KERNEL,
        path('M-70 -70H70V70H-70Z', G),
        path(
          poly([
            [-70, -10],
            [-70, -90],
            [70, -90],
            [70, -10],
          ]),
          M,
        ),
        line('M-70 -8H70', 13),
      ),
    )
  const b = g(
    'rotate(-9 128 128) translate(-6 -2)',
    clip(
      bag,
      path('M0 0H256V256H0Z', D),
      path(
        poly([
          [128, 50],
          [20, 126],
          [20, 0],
          [236, 0],
          [236, 126],
        ]),
        M,
      ),
      line('M20 126L128 50L236 126M20 190L128 114L236 190', 7),
      path('M40 10H220V50H40Z', L),
      line('M40 52H220', 7),
      line('M60 39H198', 4.5, W, 'stroke-dasharray="9 7"'),
    ),
    line(bag, 8),
    `<rect x="78" y="80" width="100" height="118" rx="7" fill="#fff"/>`,
    g(
      'translate(128 121) scale(.56)',
      clip(
        KERNEL,
        path('M-70 -70H70V70H-70Z', G),
        path(
          poly([
            [0, -30],
            [-70, 19],
            [-70, -90],
            [70, -90],
            [70, 19],
          ]),
          L,
        ),
        line('M-70 19L0 -30L70 19', 10),
      ),
    ),
    `<rect x="91" y="166" width="74" height="8" rx="1.5" fill="${D}"/><rect x="91" y="180" width="46" height="8" rx="1.5" fill="${L}"/>`,
  )
  return (
    full(G) +
    path('M0 256V176Q128 120 256 176V256Z', L) +
    line('M-20 185L0 176Q128 120 256 176L276 185', 8) +
    b +
    kern(222, 214, 38) +
    kern(182, 236, -64)
  )
}

ICONS['seed-3-ear'] = () => {
  // An ear so close that its kernels are the cells of a table; the treated ones are green
  const R = (y) => 104 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, -(y - 40)) / 215, 2.6)))
  const th = [-90, -62, -37, -12.5, 12.5, 37, 62, 90].map((a) => (a * Math.PI) / 180),
    ys = []
  for (let y = -226; y <= 230; y += 33) ys.push(y)
  const pal = {
    '3,2': L,
    '4,2': M,
    '4,3': D,
    '5,3': L,
    '7,4': M,
    '7,3': L,
    '8,4': D,
    '6,1': M,
    '8,2': L,
    '2,4': M,
    '5,5': D,
    '9,3': M,
    '3,5': L,
  }
  let s = ''
  for (let i = 0; i < ys.length - 1; i++)
    for (let j = 0; j < 7; j++) {
      const bow = (x) => -14 * (1 - x * x),
        q = (y, a) => [R(y) * Math.sin(a), y - bow(Math.sin(a))]
      const pts = [q(ys[i], th[j]), q(ys[i], th[j + 1]), q(ys[i + 1], th[j + 1]), q(ys[i + 1], th[j])]
      if (
        Math.min(R(ys[i]), R(ys[i + 1])) < 12 ||
        Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) < 4
      )
        continue
      s += path(
        round(inset(pts, Math.min(2.7, Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) * 0.2)), 8),
        pal[`${i - 2},${j}`] || (j === 0 || j === 6 ? G3 : (i * 3 + j * 5) % 7 === 0 ? G2 : G),
      )
    }
  const sil = []
  for (let y = -174; y <= 240; y += 14) sil.push(y)
  const o =
    smooth(sil.map((y) => [-R(y) - 3, y + 0])) +
    smooth(
      sil
        .slice()
        .reverse()
        .map((y) => [R(y) + 3, y]),
      'L',
    ) +
    'Z'
  const husk = (m) =>
    g(
      m,
      out('M0 250C-150 210 -160 90 -120 -20C-96 60 -60 130 0 250Z', L),
      out('M0 262C-110 240 -128 150 -120 -20C-150 60 -190 170 -120 280Z', M),
    )
  return (
    full(D) +
    path('M0 0H150L0 150Z', M) +
    line('M150 0L0 150', 8) +
    g(
      'translate(124 132) rotate(35)',
      path(o, W),
      s,
      husk('translate(-4 0)'),
      husk('translate(4 0) scale(-1 1)'),
    )
  )
}
ICONS['seed-4-guard'] = () => {
  // A kernel in the soil, the treatment a guarded zone around it, its shoot in the light
  const c = [128, 164]
  return (
    full(D) +
    path('M0 0H256V84H0Z', G) +
    line('M0 84H256', 8) +
    clip('M0 88H256V256H0Z', circ(...c, 112, M, 8), circ(...c, 78, L, 8)) +
    line(
      'M152 204C150 224 158 236 152 258M154 208C168 214 174 226 190 228M150 210C136 220 134 232 118 236',
      6,
    ) +
    out('M121 130V62H135V130Z', L, 7) +
    g('translate(124 78) rotate(-52)', leaf(74, 20, [M, M], { lw: 7, vw: 5, slope: 0, first: 3 })) +
    g('translate(132 72) rotate(38)', leaf(84, 21, [L, L], { lw: 7, vw: 5, slope: 0, first: 3 })) +
    g(
      'translate(128 168) rotate(-32) scale(.82)',
      clip(KERNEL, path('M-70 -70H70V70H-70Z', G), path('M-70 -70H70V-26H-70Z', D), line('M-70 -26H70', 7)),
      out(GERM, G2, 7),
      line(KERNEL, 9),
    )
  )
}

// ---------- Crop risk
const spot = (x, y, r) => circ(x, y, r, K)
ICONS['risk-1-corn-leaf'] = () => {
  const w = (t) => 78 * Math.pow(Math.max(0, 1 - Math.pow(t, 3.2)), 0.8) * (1 + 0.05 * Math.sin(t * 16))
  const s = strap(
    [
      [-34, 250],
      [40, 196],
      [96, 60],
      [236, 40],
    ],
    w,
  )
  const les = (t, f, len, wd, c = G) => {
    const [x, y] = s.at(t, f)
    return g(
      `translate(${P(x, y)}) rotate(${n(s.ang(t))})`,
      `<rect x="${-len / 2}" y="${-wd / 2}" width="${len}" height="${wd}" rx="${wd / 2}" fill="${c}" stroke="#fff" stroke-width="5"/>`,
    )
  }
  const sp = [
    [0.2, -0.82],
    [0.28, -0.2],
    [0.44, -0.84],
    [0.5, -0.2],
    [0.62, -0.78],
    [0.72, -0.3],
    [0.4, 0.84],
    [0.44, 0.2],
    [0.6, 0.22],
    [0.62, 0.8],
    [0.74, 0.55],
    [0.24, 0.2],
    [0.2, 0.8],
  ].map(([t, f], i) => spot(...s.at(t, f), [6.5, 5, 7, 5.5][i % 4]))
  const f = [-1, -0.67, -0.34, 0, 0.34, 0.67, 1],
    c = [L, M, L, M, D, M]
  return (
    full(G) +
    path('M0 256L256 76V256Z', D) +
    path('M256 160L120 256H256Z', M) +
    line('M-32 278L288 54M288 137L88 279', 8) +
    clip(
      s.band(-1, 1),
      c.map((k, i) => path(s.band(f[i], f[i + 1]), k)),
      line(
        f
          .slice(1, -1)
          .filter((v) => v)
          .map((v) => s.vein(v))
          .join(''),
        4.5,
      ),
      line(s.vein(0), 10),
      sp,
      les(0.35, -0.5, 46, 16),
      les(0.52, 0.5, 40, 15),
      les(0.63, -0.5, 32, 13),
    ) +
    line(s.band(-1, 1), 8)
  )
}

ICONS['risk-2-soybean'] = () => {
  const eye = (x, y, r) => circ(x, y, r, G, 4.5) + circ(x, y, r * 0.36, K)
  const o = { lw: 8, vw: 6 }
  return (
    full(D) +
    path('M0 0H256V60L128 150L0 60Z', G) +
    line('M-32 37L128 150L288 37', 8) +
    line('M128 160C128 200 134 226 128 262', 20) +
    line('M128 160C128 200 134 226 128 262', 9, L) +
    g(
      'translate(122 166) rotate(-78)',
      leaf(134, 54, [L, L, M, M], { ...o, spots: [eye(-20, -62, 9), eye(17, -88, 7)] }),
    ) +
    g(
      'translate(134 166) rotate(78)',
      leaf(134, 54, [L, L, M, M], { ...o, spots: [eye(22, -54, 10), eye(-14, -92, 7)] }),
    ) +
    g(
      'translate(128 170)',
      leaf(158, 62, [L, L, M, D], {
        ...o,
        spots: [eye(-26, -62, 11), eye(20, -92, 9), eye(28, -46, 7), eye(-13, -116, 6)],
      }),
    )
  )
}

ICONS['risk-3-corn-and-soy'] = () => {
  const w = (t) => 31 * Math.pow(Math.max(0, 1 - Math.pow(t, 3)), 0.75) * (1 + 0.06 * Math.sin(t * 19))
  const s = strap(
    [
      [-20, 268],
      [60, 170],
      [96, 40],
      [240, 30],
    ],
    w,
  )
  const eye = (x, y, r) => circ(x, y, r, G, 4.5) + circ(x, y, r * 0.36, K)
  const sp = [
    [0.3, -0.5],
    [0.42, 0.45],
    [0.5, -0.5],
    [0.6, 0.45],
    [0.68, -0.4],
    [0.2, 0.45],
    [0.78, 0.3],
  ].map(([t, f], i) => spot(...s.at(t, f), [5.6, 4.6, 5.2][i % 3]))
  return (
    full(G) +
    path('M0 256V178Q128 120 256 178V256Z', D) +
    line('M-20 187L0 178Q128 120 256 178L276 187', 8) +
    clip(s.band(-1, 1), path(s.band(-1, 0), L), path(s.band(0, 1), M), line(s.vein(0), 7), sp) +
    line(s.band(-1, 1), 8) +
    g(
      'translate(214 226) rotate(-38)',
      line('M0 0V60', 20),
      line('M0 0V60', 9, L),
      leaf(184, 76, [L, L, M, D], {
        lw: 8,
        vw: 7,
        spots: [eye(-30, -84, 13), eye(24, -112, 11), eye(36, -62, 9), eye(-17, -136, 7)],
      }),
    )
  )
}

ICONS['risk-4-leaf-map'] = () => {
  // The veins of a soybean leaf as county lines: each patch its own risk, a pin on yours
  const Lf = g(
    'translate(36 218) rotate(45) scale(.97)',
    (() => {
      const len = 276,
        w = 116,
        o = `M0 0C${P(-w * 1.05, -len * 0.04)} ${P(-w * 1.3, -len * 0.57)} ${P(0, -len)}C${P(w * 1.3, -len * 0.57)} ${P(w * 1.05, -len * 0.04)} 0 0Z`
      const t = [60, -34, -88, -142, -196, -330, -420],
        k = 0.55
      const tl = [
          [L, M],
          [M, L],
          [L, M],
          [M, L],
          [G, M],
          [L, L],
        ],
        tr = [
          [M, L],
          [L, M],
          [M, L],
          [G, G],
          [G2, G],
          [L, L],
        ]
      let s = '',
        v = ''
      for (let i = 0; i < 5; i++)
        for (const sd of [-1, 1]) {
          const q = (x, j) => [sd * x, t[j] - x * k]
          const c = (sd < 0 ? tl : tr)[i],
            m = [46, 54, 58, 52, 40, 30][i]
          s +=
            path(poly([q(0, i), q(m, i), q(m, i + 1), q(0, i + 1)]), c[0]) +
            path(poly([q(m, i), q(150, i), q(150, i + 1), q(m, i + 1)]), c[1])
          v += `M${P(...q(m, i))}L${P(...q(m, i + 1))}`
        }
      for (let i = 1; i < 5; i++) v += `M${P(-150, t[i] - 150 * k)}L${P(0, t[i])}L${P(150, t[i] - 150 * k)}`
      return clip(o, s, line(v, 6), line('M0 0V-300', 8)) + line(o, 8)
    })(),
  )
  const pin = 'M0 0C-10 -20 -30 -34 -30 -58A30 30 0 1 1 30 -58C30 -34 10 -20 0 0Z'
  return full(D) + Lf + g('translate(150 140)', out(pin, K, 8), circ(0, -58, 11, W))
}

// ---------- Fungicide ROI
ICONS['roi-1-drone'] = () => {
  const hz = 170
  const fld = herring(
    [128, 118],
    hz,
    262,
    [-640, -420, -250, -110, 10, 128, 246, 366, 506, 676, 896],
    [
      [M, L],
      [L, M],
      [M, D],
      [L, M],
      [M, D],
      [M, L],
      [L, M],
    ],
  )
  const rotor = (x, y, r) =>
    out(`M${x - r} ${y}Q${x} ${y - 9} ${x + r} ${y}Q${x} ${y + 9} ${x - r} ${y}Z`, D, 6)
  return (
    full(G) +
    path(`M0 ${hz}H256V256H0Z`, W) +
    fld +
    line(`M0 ${hz}H256`, 8) +
    [
      [66, -8],
      [107, -3],
      [149, 3],
      [190, 8],
    ]
      .map(([x, dx]) =>
        line([-13, 0, 13].map((a) => `M${x} 112L${x + dx + a} 160`).join(''), 4, W, 'stroke-linecap="round"'),
      )
      .join('') +
    g(
      'translate(0 -8)',
      line('M42 74L108 90M214 74L148 90', 20) +
        line('M42 74L108 90M214 74L148 90', 9, D) +
        line('M58 108H198M66 104V114M107 104V114M149 104V114M190 104V114', 16) +
        line('M58 108H198', 7, D) +
        line('M66 104V117M107 104V117M149 104V117M190 104V117', 7, D) +
        out('M42 80V52M214 80V52', D, 0) +
        line('M42 82V54M214 82V54', 19) +
        line('M42 82V54M214 82V54', 9, D) +
        rotor(42, 50, 42) +
        rotor(214, 50, 42) +
        out('M96 66L112 50H144L160 66V92L148 112H108L96 92Z', M, 8) +
        path('M103 69L114 57H142L153 69Z', L) +
        line('M98 72H158', 6) +
        circ(128, 91, 9, G, 5),
    )
  )
}
ICONS['roi-2-ground-rig'] = () => {
  const hz = 138
  const wheel = (x) =>
    `<rect x="${x - 13}" y="120" width="26" height="92" rx="9" fill="${K}" stroke="#fff" stroke-width="7"/>` +
    line([138, 156, 174, 192].map((y) => `M${x - 10} ${y + 6}L${x} ${y}L${x + 10} ${y + 6}`).join(''), 3.5, M)
  const noz = [14, 46, 210, 242]
  return (
    full(G) +
    clip(
      `M0 ${hz}H256V256H0Z`,
      rows(128, hz - 56, [-420, -270, -160, -76, -10, 40, 82, 174, 216, 266, 332, 416, 526, 676], 262, [
        M,
        L,
      ]),
      path(
        poly([
          [128, hz - 56],
          [82, 262],
          [174, 262],
        ]),
        D,
      ),
    ) +
    line(`M0 ${hz}H256`, 8) +
    noz
      .map((x) =>
        out(
          poly([
            [x - 3, 148],
            [x + 3, 148],
            [x + 20, 212],
            [x - 20, 212],
          ]),
          '#fff',
          0,
        ),
      )
      .join('') +
    noz.map((x) => line(`M${x} 150L${x - 9} 212M${x} 150L${x + 9} 212`, 3, L)).join('') +
    line('M-10 134H266', 26) +
    line('M-10 134H266', 12, D) +
    noz.map((x) => path(`M${x - 5} 138H${x + 5}V151H${x - 5}Z`, D)).join('') +
    wheel(78) +
    wheel(178) +
    out('M92 104H164L172 124V164Q172 170 166 170H90Q84 170 84 164V124Z', D, 8) +
    out('M94 40H162L170 104H86Z', L, 8) +
    out('M102 52H154L159 94H97Z', W, 0) +
    path('M102 52H126V94H97Z', D) +
    path('M130 52H154L159 94H130Z', M) +
    out('M88 28H168V42H88Z', D, 7) +
    path('M100 118H156V126H100ZM100 132H156V140H100ZM100 146H156V154H100Z', L)
  )
}
ICONS['roi-3-aerial'] = () => {
  // Straight down on a plane, half-way through its pass: rows it has treated in gold
  const str = (x0, x1, c, y0 = -220, y1 = 220) =>
    cell(
      [
        [x0, y0],
        [x1, y0],
        [x1, y1],
        [x0, y1],
      ],
      c,
      6,
      2,
    )
  let s = ''
  for (let i = -8; i < 8; i++) {
    const x = i * 26
    const inS = i >= -3 && i < 3
    if (inS) {
      s += str(x, x + 26, i % 2 ? M : D, -220, -12) + str(x, x + 26, i % 2 ? G : G2, -12, 240)
    } else s += str(x, x + 26, i % 2 ? M : D)
  }
  const plane = (f) => {
    const wing =
      'M-96 -22Q-100 -22 -100 -16L-98 4Q-97 9 -92 9L-10 16H10L92 9Q97 9 98 4L100 -16Q100 -22 96 -22L12 -30H-12Z'
    const body = 'M0 -80C9 -80 12 -68 12 -52L11 20L5 84H-5L-11 20L-12 -52C-12 -68 -9 -80 0 -80Z'
    const tail = 'M-34 74Q-36 66 -30 66L0 62L30 66Q36 66 34 74L32 84L0 88L-32 84Z'
    return f
      ? path(wing + body + tail, f, 'stroke="' + f + '" stroke-width="7"')
      : out(tail, L, 7) +
          out(wing, L, 7) +
          path('M-60 -26L-44 -27V12L-60 11ZM60 -26L44 -27V12L60 11Z', W) +
          out(body, D, 7) +
          path('M0 -46C5 -46 7 -40 7 -32V-14H-7V-32C-7 -40 -5 -46 0 -46Z', W) +
          line('M-24 -82H24', 13) +
          line('M-24 -82H24', 6, D)
  }
  return full(W) + g('translate(134 122) rotate(38)', s, g('translate(0 -8)', plane()))
}
ICONS['roi-4-return'] = () => {
  // Corn that grows like a bar chart, the sun behind it a coin
  const lf = (x, y, d, len, c) =>
    out(
      `M${x} ${y}C${x + d * len * 0.3} ${y - len * 0.62} ${x + d * len * 0.8} ${y - len * 0.62} ${x + d * len} ${y - len * 0.1}C${x + d * len * 0.72} ${y - len * 0.3} ${x + d * len * 0.35} ${y - len * 0.2} ${x} ${y + len * 0.26}Z`,
      c,
      5.5,
    )
  const plant = (x, top, len, k) => {
    const t = `M${x} ${top + 14}V${top - 28}M${x} ${top + 4}Q${x - 5} ${top - 14} ${x - 17} ${top - 20}M${x} ${top + 4}Q${x + 5} ${top - 14} ${x + 17} ${top - 20}`
    let s = line(t, 13, W, 'stroke-linecap="round"') + line(t, 5, G, 'stroke-linecap="round"')
    s += line(`M${x} ${top + 8}V262`, 17) + line(`M${x} ${top + 8}V262`, 7, L)
    for (let i = 0, y = 232 + k; y > top + 16; y -= 27, i++) s += lf(x, y, i % 2 ? 1 : -1, len, i % 2 ? L : M)
    return s
  }
  const coin = g(
    'translate(80 74) scale(.9) translate(-90 -84)',
    circ(90, 84, 60, G, 8) +
      circ(90, 84, 45, G, 5) +
      line(
        'M106 68C103 60 97 57 90 57C80 57 73 62 73 70C73 88 107 79 107 98C107 106 100 111 90 111C81 111 75 107 72 99M90 47V121',
        7.5,
      ),
  )
  return (
    full(D) +
    path('M0 0H256V170Q128 130 0 170Z', M) +
    line('M-20 176L0 170Q128 130 256 170L276 176', 8) +
    coin +
    plant(48, 186, 36, 0) +
    plant(126, 146, 40, -6) +
    plant(202, 66, 48, -2)
  )
}

// ---------- Trial summaries
ICONS['trials-1-plot-bars'] = () => {
  // Small plots in isometric, each raised to its yield
  const a = 31,
    b = 18.5,
    ox = 128,
    oy = 98,
    N = 4
  const h = [
    [52, 74, 40, 60],
    [62, 38, 66, 30],
    [36, 50, 22, 44],
    [46, 20, 34, 14],
  ]
  const gold = { '0,1': 1, '1,2': 1, '2,0': 1, '3,2': 1 }
  const p = (u, v, z = 0) => [ox + (v - u) * a, oy + (u + v) * b - z]
  let s = out(poly([p(-0.6, -0.6), p(-0.6, 4.6), p(4.6, 4.6), p(4.6, -0.6)]), M, 8)
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const H = h[i][j],
        k = 0.1,
        u0 = i + k,
        u1 = i + 1 - k,
        v0 = j + k,
        v1 = j + 1 - k,
        au = gold[`${i},${j}`]
      s += out(poly([p(u0, v0, H), p(u0, v1, H), p(u0, v1), p(u1, v1), p(u1, v0), p(u1, v0, H)]), W, 6)
      const F = (pts, c) => out(poly(pts), c, 4.5)
      s +=
        F([p(u1, v0), p(u1, v1), p(u1, v1, H), p(u1, v0, H)], au ? G : M) +
        F([p(u0, v1), p(u1, v1), p(u1, v1, H), p(u0, v1, H)], au ? G3 : D) +
        F([p(u0, v0, H), p(u0, v1, H), p(u1, v1, H), p(u1, v0, H)], au ? G2 : L)
    }
  return full(G) + path('M0 172H256V256H0Z', D) + s
}

ICONS['trials-2-landscape'] = () => {
  const hz = 140,
    V = [150, 96]
  const X = [-330, -190, -86, -6, 58, 112, 164, 222, 296, 400, 540],
    yb = 262,
    at = (x, y) => [lerp(V[0], x, (y - V[1]) / (yb - V[1])), y]
  const ys = [hz + 6, 158, 182, 214, 262],
    pal = [L, M, D, G, M, L, D, L, M, G, L, M]
  let s = ''
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < X.length - 1; i++)
      s += cell(
        [at(X[i], ys[r]), at(X[i + 1], ys[r]), at(X[i + 1], ys[r + 1]), at(X[i], ys[r + 1])],
        pal[(i * 5 + r * 7 + ((i * r) % 3)) % 12],
        [3.5, 4.5, 6, 7][r],
        1.5,
      )
  const pts = [
      [32, 86],
      [80, 64],
      [128, 74],
      [176, 46],
      [224, 32],
    ],
    e = [9, 11, 13, 12, 11]
  return (
    full(G) +
    path('M0 150V122C50 96 90 104 130 118C170 132 210 112 256 100V150Z', L) +
    path('M0 150V136C60 120 120 130 256 128V150Z', M) +
    line(
      'M-9 138L0 136C60 120 120 130 256 128M-9 127L0 122C50 96 90 104 130 118C170 132 210 112 256 100L265 98',
      5,
    ) +
    path(`M0 ${hz + 3}H256V256H0Z`, W) +
    s +
    line(smooth(pts), 7) +
    pts.map(([x, y], i) => line(`M${x} ${y - e[i] - 6}V${y + e[i] + 6}`, 6) + circ(x, y, 10.5, D, 6)).join('')
  )
}
ICONS['trials-3-plot-stake'] = () => {
  const V = [196, 92],
    hz = 118
  const X = [-560, -330, -170, -50, 40, 112, 176, 236, 300, 380, 500],
    yb = 262,
    at = (x, y) => [lerp(V[0], x, (y - V[1]) / (yb - V[1])), y],
    ys = [hz + 4, 138, 170, 262],
    pal = [L, M, D, M, L, D, M]
  let s = ''
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < X.length - 1; i++)
      s += cell(
        [at(X[i], ys[r]), at(X[i + 1], ys[r]), at(X[i + 1], ys[r + 1]), at(X[i], ys[r + 1])],
        pal[(i * 3 + r * 2) % 7],
        [4, 5.5, 7][r],
        1.5,
      )
  const b = (x, h, c) =>
    path(
      round(
        [
          [x, 132],
          [x + 19, 132],
          [x + 19, 132 - h],
          [x, 132 - h],
        ],
        2,
      ),
      c,
    )
  return (
    full(G) +
    path(`M0 ${hz}H256V256H0Z`, W) +
    s +
    g(
      'rotate(-7 100 150)',
      out('M88 140H112V262H88Z', G3, 8),
      path('M101 144H109V262H101Z', G),
      `<rect x="26" y="34" width="150" height="116" rx="9" fill="${D}" stroke="#fff" stroke-width="8"/>`,
      b(44, 30, L),
      b(70, 52, L),
      b(96, 42, L),
      b(122, 78, G),
      b(148, 60, L).replace('M148', 'M148'),
    )
  )
}
ICONS['trials-4-rows-to-bars'] = () => {
  // Strip plots run to the horizon and fold up there into the bars of their own chart
  const hz = 158,
    V = [128, 70],
    tops = [112, 84, 98, 44, 66],
    yb = 262,
    e = [10, 12, 9, 12, 14]
  const at = (x, y) => [V[0] + ((x - V[0]) * (y - V[1])) / (hz - V[1]), y]
  let s = ''
  for (let i = -3; i < 8; i++) {
    const a = 18 + i * 44,
      b = a + 44,
      on = i >= 0 && i < 5
    s += cell([at(a, hz), at(b, hz), at(b, yb), at(a, yb)], on ? [M, D, M, G3, M][i] : i % 2 ? D : M, 8, 2)
  }
  const bars = tops
    .map((t, i) => {
      const a = 22 + i * 44,
        b = a + 36
      return (
        path(
          round(
            [
              [a - 7, t - 7],
              [b + 7, t - 7],
              [b + 7, hz],
              [a - 7, hz],
            ],
            3,
          ),
          W,
        ) +
        path(
          round(
            [
              [a, t],
              [b, t],
              [b, hz - 2],
              [a, hz - 2],
            ],
            2,
          ),
          [L, M, L, G, L][i],
        )
      )
    })
    .join('')
  const wh = tops
    .map((t, i) => {
      const x = 40 + i * 44
      return line(
        `M${x} ${t - e[i] - 6}V${t + e[i] + 6}M${x - 8} ${t - e[i] - 6}H${x + 8}M${x - 8} ${t + e[i] + 6}H${x + 8}`,
        5,
      )
    })
    .join('')
  return full(W) + path(`M0 0H256V${hz - 4}H0Z`, D) + bars + wh + s
}

// ---------- Second round

// A treated kernel lying about, its coat a band across the crown
const looseKernel = (x, y, turn, size) =>
  g(
    `translate(${x} ${y}) rotate(${turn}) scale(${size})`,
    line(KERNEL, 14 / size),
    clip(
      KERNEL,
      path('M-70 -70H70V70H-70Z', G),
      path('M-70 -70H70V-6H-70Z', M),
      line('M-70 -6H70', 5 / size),
    ),
  )

ICONS['seed-2-bag-2'] = () => {
  // Fuller than the first, with a larger kernel on the label and one chevron instead of two
  const bag =
    'M50 22L206 22C203 40 206 54 211 72C219 104 219 158 208 226Q206 234 197 235Q128 243 59 235Q50 234 48 226C37 158 37 104 45 72C50 54 53 40 50 22Z'
  const art = g(
    'rotate(-7 128 128) translate(-8 0)',
    clip(
      bag,
      path('M0 0H256V256H0Z', D),
      path(
        poly([
          [128, 92],
          [10, 174],
          [10, 0],
          [246, 0],
          [246, 174],
        ]),
        M,
      ),
      line('M10 174L128 92L246 174', 7),
      path('M30 10H226V56Q128 62 30 56Z', L),
      line('M30 56Q128 62 226 56', 7),
      line('M61 40H200', 5, W, 'stroke-dasharray="12 9"'),
    ),
    line(bag, 8),
    `<rect x="72" y="78" width="112" height="132" rx="8" fill="#fff"/>`,
    g(
      'translate(128 126) scale(.7)',
      clip(
        KERNEL,
        path('M-70 -70H70V70H-70Z', G),
        path(
          poly([
            [0, -26],
            [-70, 23],
            [-70, -90],
            [70, -90],
            [70, 23],
          ]),
          M,
        ),
        line('M-70 23L0 -26L70 23', 9),
      ),
    ),
    `<rect x="86" y="178" width="84" height="9" rx="2" fill="${D}"/><rect x="86" y="193" width="52" height="9" rx="2" fill="${L}"/>`,
  )
  return (
    full(G) +
    path('M0 256V176Q128 120 256 176V256Z', L) +
    line('M-20 185L0 176Q128 120 256 176L276 185', 8) +
    art +
    looseKernel(226, 196, 28, 0.42) +
    looseKernel(188, 228, -58, 0.42)
  )
}

ICONS['risk-4-leaf-map-2'] = () => {
  // Farmland seen at a slant: green fields, and in gold the ones at risk
  const at = (u, v) => [128 + (u - v) * 47, 128 + (u + v) * 30]
  const us = [-5, -3.4, -2.2, -0.75, 0.95, 2.1, 3.7, 5.2]
  // Where each strip of land is cut into fields
  const cuts = [
    [0.2, 2.2],
    [-0.6, 0.9, 2.8],
    [-2.4, -0.3, 1.1, 2.4],
    [-3.2, -1.95, -0.6, 0.85, 2.9],
    [-3.4, -1.3, 0.3, 1.9],
    [-2.8, -1.2, 0.9],
    [-2, 0],
  ].map((c) => [-7, ...c, 7])
  const risk = ['3,3', '3,1', '4,3']
  let s = ''
  for (let i = 0; i < us.length - 1; i++)
    for (let j = 0; j < cuts[i].length - 1; j++) {
      const [a, b, c, d] = [us[i], us[i + 1], cuts[i][j], cuts[i][j + 1]]
      const gold = risk.includes(`${i},${j}`)
      s += cell([at(a, c), at(b, c), at(b, d), at(a, d)], gold ? G : (i + j) % 2 ? L : M, 6.5, 3)
      if (!gold && (i * 2 + j) % 3 === 0)
        for (const t of [1 / 3, 2 / 3]) {
          const u = lerp(a, b, t)
          s += line(`M${P(...at(u, c + 0.24))}L${P(...at(u, d - 0.24))}`, 4.5, (i + j) % 2 ? M : D)
        }
    }
  const pin = 'M0 0C-10 -20 -31 -36 -31 -61A31 31 0 1 1 31 -61C31 -36 10 -20 0 0Z'
  return (
    full(W) + s + g(`translate(${P(...at(0.2, 0.22))}) scale(1.08)`, out(pin, K, 7.5), circ(0, -61, 12, W))
  )
}

const planeArt = (fill, detail) => {
  const wings =
    'M-104 -24Q-109 -24 -109 -18L-107 6Q-106 12 -100 12L0 20L100 12Q106 12 107 6L109 -18Q109 -24 104 -24L0 -34Z'
  const body = 'M0 -88C11 -88 15 -74 15 -56L13 20L6 90H-6L-13 20L-15 -56C-15 -74 -11 -88 0 -88Z'
  const tail = 'M-38 72Q-41 62 -33 62L0 56L33 62Q41 62 38 72L35 86L0 92L-35 86Z'
  const shape = (c) => path(tail, c) + path(wings, c) + path(body, c)
  return { shadow: shape(K), art: shape(fill) + detail }
}
ICONS['roi-3-aerial-2'] = () => {
  // The same pass, quieter: broad rows without lines between them, and a white plane over its own shadow
  const row = (x0, x1, c, y0 = -240, y1 = 240) =>
    path(
      poly([
        [x0, y0],
        [x1, y0],
        [x1, y1],
        [x0, y1],
      ]),
      c,
    )
  let s = ''
  for (let i = -5; i < 5; i++) s += row(i * 44, i * 44 + 44.5, i % 2 ? M : D)
  s += row(-88, 88, G, 0) + row(-44, 0, G2, 0) + row(44, 88, G2, 0) + line('M-88 0V240M88 0V240', 8)
  const { shadow, art } = planeArt(
    W,
    path('M0 -58C7 -58 9 -50 9 -42V-20H-9V-42C-9 -50 -7 -58 0 -58Z', D) + line('M-64 -29V16M64 -29V16', 6, L),
  )
  return g(
    'translate(132 124) rotate(38)',
    s,
    g('translate(4 -6) scale(1.06)', g('translate(4 17)', shadow), art, line('M-28 -92H28', 7)),
  )
}

const coinSun = (x, y, size) =>
  g(
    `translate(${x} ${y}) scale(${size})`,
    circ(0, 0, 57, G, 8),
    circ(0, 0, 42, G, 5),
    line(
      'M15 -15C12 -23 7 -26 0 -26C-10 -26 -16 -21 -16 -14C-16 3 17 -4 17 14C17 22 10 27 0 27C-9 27 -15 23 -18 15M0 -36V37',
      8,
    ),
  )
ICONS['roi-4-return-2'] = () => {
  // Three stages of corn, each taller than the last, under a coin for a sun. Leaves sweep up and out, behind the stalk
  const blade = (x, y, side, len, tilt, c) => {
    const b = strap(
      [
        [0, 6],
        [len * 0.3, -len * 0.5],
        [len * 0.62, -len * 0.72],
        [len, -len * 0.5],
      ],
      (t) => len * 0.2 * Math.pow(Math.max(0, 1 - Math.pow(t, 2)), 0.9),
    )
    return g(`translate(${P(x, y)}) scale(${side} 1) rotate(${tilt})`, out(b.band(-1, 1), c, 5.5))
  }
  const plant = (x, top, leaves, tasselled) => {
    const d = `M${x} ${top}V${top - 30}M${x} ${top - 2}L${x - 12} ${top - 22}M${x} ${top - 2}L${x + 12} ${top - 22}`
    return (
      (tasselled ? line(d, 15, W, 'stroke-linecap="round"') + line(d, 6, G, 'stroke-linecap="round"') : '') +
      leaves.map(([y, side, len, tilt], i) => blade(x, y, side, len, tilt, i % 2 ? L : M)).join('') +
      line(`M${x} 262V${top}`, 19, W, 'stroke-linecap="round"') +
      line(`M${x} 262V${top}`, 8, L, 'stroke-linecap="round"')
    )
  }
  return (
    full(D) +
    coinSun(76, 74, 0.98) +
    plant(
      192,
      84,
      [
        [212, -1, 58, 12],
        [186, 1, 60, 10],
        [148, -1, 56, 4],
        [122, 1, 54, -2],
        [100, -1, 42, -14],
      ],
      true,
    ) +
    plant(92, 182, [
      [218, -1, 54, 8],
      [204, 1, 48, 2],
      [188, -1, 42, -20],
      [184, 1, 38, -34],
    ]) +
    path('M-10 230H266V266H-10Z', M) +
    line('M-10 230H266', 8)
  )
}

ICONS['roi-4-return-3'] = () => {
  // Ears of corn as the bars of a chart, rising beside the coin
  const ear = (x, top, w) => {
    const h = 262 - top
    const o = `M${-w} ${h}V${n(w * 1.5)}C${-w} ${n(w * 0.5)} ${n(-w * 0.55)} 0 0 0C${n(w * 0.55)} 0 ${w} ${n(w * 0.5)} ${w} ${n(w * 1.5)}V${h}Z`
    const edge = [-w - 4, -w * 0.36, w * 0.36, w + 4]
    let s = path(`M-60 -10H60V${h}H-60Z`, W)
    for (let r = 0, y = -4; y < h; y += 19, r++)
      for (let c = 0; c < 3; c++) {
        const [a, b] = [edge[c], edge[c + 1]]
        s += path(
          round(
            inset(
              [
                [a, y],
                [b, y],
                [b, y + 19],
                [a, y + 19],
              ],
              2.3,
            ),
            5,
          ),
          (r * 2 + c) % 5 === 0 ? G2 : c === 2 ? G3 : G,
        )
      }
    const husk = `M0 ${h + 6}C${-w * 0.2} ${h - 30} ${-w * 0.7} ${h - 52} ${-w - 7} ${h - 70}C${-w - 12} ${h - 40} ${-w - 10} ${h - 10} ${-w} ${h + 6}Z`
    return g(
      `translate(${x} ${top})`,
      clip(o, s),
      line(o, 7),
      out(husk, L, 7),
      g('scale(-1 1)', out(husk, M, 7)),
    )
  }
  return (
    full(D) +
    path('M0 206H256V256H0Z', M) +
    line('M-10 206H266', 8) +
    coinSun(74, 70, 0.9) +
    ear(48, 162, 25) +
    ear(128, 112, 25) +
    ear(208, 40, 25)
  )
}

ICONS['trials-2-landscape-2'] = () => {
  // Fewer, larger plots than the first, one hill line, and a bolder trend
  const V = [150, 84],
    hz = 152,
    yb = 262
  const xs = [-560, -360, -200, -66, 46, 146, 246, 358, 500]
  const ys = [hz + 4, 176, 208, 262]
  const at = (x, y) => [lerp(V[0], x, (y - V[1]) / (yb - V[1])), y]
  const tones = [
    [L, M, L, D, M, L, M, L],
    [M, L, D, M, L, G, M, D],
    [L, M, G, L, M, L, G, M],
  ]
  let s = ''
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < xs.length - 1; i++)
      s += cell(
        [at(xs[i], ys[r]), at(xs[i + 1], ys[r]), at(xs[i + 1], ys[r + 1]), at(xs[i], ys[r + 1])],
        tones[r][i],
        [6, 7.5, 8][r],
        2,
      )
  const pts = [
    [36, 90],
    [98, 62],
    [158, 74],
    [220, 34],
  ]
  const half = [20, 21, 20, 20]
  return (
    full(G) +
    path('M0 160V128C60 104 108 118 150 128C190 137 224 128 256 114V160Z', M) +
    line('M-10 132L0 128C60 104 108 118 150 128C190 137 224 128 256 114L266 110', 7) +
    path(`M0 ${hz}H256V256H0Z`, W) +
    s +
    line(poly(pts).replace('Z', ''), 9) +
    pts.map(([x, y], i) => line(`M${x} ${y - half[i]}V${y + half[i]}`, 7) + circ(x, y, 12.5, D, 7)).join('')
  )
}
