<script lang="ts">
  // One corn plant at a stage of the season, in two drawings that meet at the soil line: `shoot` stands on
  // it, `root` hangs below. Decoration: the text beside it says the same.
  import type { Stage } from './season'

  let { stage, part }: { stage: Stage; part: 'shoot' | 'root' } = $props()

  /** A leaf from the stalk at height y: out to one side (dir), arching up by `rise`, its tip at y + `drop` */
  function leaf(y: number, dir: 1 | -1, length: number, rise: number, drop: number, width = 11): string {
    const x = 100
    const mid = x + dir * length * 0.45
    const tip = `${x + dir * length} ${y + drop}`
    return `M${x} ${y} Q${mid} ${y - rise} ${tip} Q${mid} ${y - rise + width * 2} ${x} ${y + width}Z`
  }

  const LEAVES: Record<Stage, string[]> = {
    seed: [],
    leaves: [
      leaf(196, 1, 48, 30, 6),
      leaf(180, -1, 62, 44, 4),
      leaf(158, 1, 68, 54, -2),
      leaf(136, -1, 62, 56, -10),
      leaf(118, 1, 48, 56, -26, 9),
      leaf(110, -1, 26, 50, -44, 7),
    ],
    tassel: [
      leaf(196, -1, 56, 28, 12),
      leaf(176, 1, 74, 42, 10),
      leaf(150, -1, 80, 50, 6),
      leaf(124, 1, 78, 54, 2),
      leaf(98, -1, 70, 52, -4),
      leaf(76, 1, 56, 46, -10, 9),
      leaf(62, -1, 36, 36, -16, 8),
    ],
    stubble: [],
  }
  /** A point on the midline of a leaf (same arguments as `leaf`), t from 0 at the stalk to 1 at the tip */
  function onLeaf(t: number, y: number, dir: 1 | -1, length: number, rise: number, drop: number, width = 11) {
    const along = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t ** 2 * c
    return {
      cx: along(100, 100 + dir * length * 0.45, 100 + dir * length),
      cy: along(y + width / 2, y - rise + width, y + drop),
    }
  }
  // Tar spots, small dark spots along three of the leaves drawn above
  const SPOTS = [
    ...[0.38, 0.52, 0.66].map((t) => onLeaf(t, 158, 1, 68, 54, -2)),
    ...[0.42, 0.56, 0.7].map((t) => onLeaf(t, 136, -1, 62, 56, -10)),
    ...[0.45, 0.62].map((t) => onLeaf(t, 180, -1, 62, 44, 4)),
  ]
</script>

{#if part === 'shoot'}
  <svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMax" aria-hidden="true">
    {#if stage === 'leaves' || stage === 'tassel'}
      <path class="stalk" d={stage === 'leaves' ? 'M100 220 L100 108' : 'M100 220 L100 34'} />
      {#each LEAVES[stage] as d, i (d)}
        <path class={i % 2 ? 'leaf' : 'leaf far'} {d} />
      {/each}
    {/if}
    {#if stage === 'leaves'}
      {#each SPOTS as { cx, cy } (cx)}<circle class="spot" {cx} {cy} r="2.4" />{/each}
    {:else if stage === 'tassel'}
      <path
        class="tassel"
        d="M100 40V6M100 34Q92 24 86 10M100 34Q108 24 114 10M100 38Q88 32 78 22M100 38Q112 32 122 22"
      />
      <path class="ear" d="M103 142Q106 116 121 104Q128 122 117 141Q111 149 103 142Z" />
      <path class="silk" d="M121 105Q124 96 131 95M121 105Q122 95 119 91" />
    {:else if stage === 'stubble'}
      <path class="cut" d="M34 220L36 192M62 220L60 186M146 220L148 190M174 220L171 194" />
      <path class="stake" d="M104 220V120" />
      <rect class="sign" x="78" y="104" width="52" height="38" rx="3" />
      <path class="bars" d="M90 135V127M99 135V121M108 135V114M117 135V124" />
    {/if}
  </svg>
{:else}
  <svg viewBox="0 0 200 56" preserveAspectRatio="xMidYMin" aria-hidden="true">
    {#if stage === 'seed'}
      <!-- A kernel lying tip down, its crown coated -->
      <path class="kernel" d="M80 16Q100 6 120 16Q121 32 106 50Q100 54 94 50Q79 32 80 16Z" />
      <path class="coat" d="M80 16Q100 6 120 16Q120.5 26 115 36Q100 28 85 36Q79.5 26 80 16Z" />
    {:else if stage === 'stubble'}
      <path
        class="roots"
        d="M34 0Q32 10 26 14M34 0Q36 10 42 15M62 0Q60 10 54 14M62 0Q64 10 70 14M146 0Q144 10 138 14M146 0Q148 10 154 15M174 0Q172 10 166 14M174 0Q176 10 182 14"
      />
    {:else}
      <path
        class="roots"
        d="M100 0V34M100 0Q88 8 82 28M100 0Q112 8 118 28M100 0Q80 4 64 18M100 0Q120 4 136 18"
      />
    {/if}
  </svg>
{/if}

<style>
  svg {
    display: block;
    width: 100%;
    height: 100%;
    fill: none;
    stroke-linecap: round;
  }
  .stalk {
    stroke: #7fa83a;
    stroke-width: 7;
    stroke-linecap: butt;
  }
  .leaf {
    fill: var(--color-accent);
  }
  .leaf.far {
    fill: #7fa83a;
  }
  .spot {
    fill: var(--color-brand-800);
  }
  .tassel,
  .silk {
    stroke: var(--color-yellow);
    stroke-width: 3;
  }
  .ear,
  .kernel {
    fill: var(--color-yellow);
  }
  .cut {
    stroke: #cdbf7a;
    stroke-width: 7;
    stroke-linecap: butt;
  }
  .stake {
    stroke: #cdbf7a;
    stroke-width: 4;
    stroke-linecap: butt;
  }
  .sign {
    fill: #fff;
  }
  .bars {
    stroke: var(--color-brand-600);
    stroke-width: 5;
    stroke-linecap: butt;
  }
  .coat {
    fill: var(--color-brand-600);
  }
  .roots {
    stroke: var(--color-control);
    stroke-width: 2.5;
  }
</style>
