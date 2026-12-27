<script lang="ts">
  import { TitleBand } from '@cpn/ui'

  const TOOL = 'https://connect.doit.wisc.edu/cpn-risk-tool/'
</script>

<svelte:head>
  <title>Crop Risk Tool | Crop Protection Network</title>
  <meta
    name="description"
    content="Disease and insect risk from recent weather at your own locations, for field, vegetable, cover and tree crops."
  />
</svelte:head>

<main id="main" tabindex="-1">
  <TitleBand
    eyebrow="Disease and insect risk"
    title="Crop Risk Tool"
    intro="Has recent weather favored disease or insects where you farm? Pick your locations on a map and see the risk day by day."
  >
    <p class="pt-1 pb-6">
      <a
        href={TOOL}
        target="_blank"
        rel="noopener"
        class="inline-block rounded-md bg-accent px-5 py-3 font-heading text-lg font-bold text-brand-800 hover:bg-white focus-visible:outline-yellow"
      >
        Open the Crop Risk Tool
      </a>
      <span class="mt-2 block text-sm text-white/85">
        Opens in a new tab, on a University of Wisconsin–Madison server.
      </span>
    </p>
  </TitleBand>
  <div class="mx-auto max-w-page px-3 py-8 sm:px-6 sm:py-10">
    <div class="grid gap-x-16 gap-y-8 md:grid-cols-2">
      <section>
        <h2 class="text-2xl font-bold text-brand-700">What it covers</h2>
        <ul class="mt-3 max-w-[65ch] list-disc space-y-1.5 pl-5 leading-relaxed">
          <li>
            Disease models for field crops, vegetable crops, cover crops and tree crops, such as tar spot in
            corn
          </li>
          <li>Insect models</li>
          <li>Hourly and daily weather, moving averages and growing degree days, to chart or download</li>
          <li>A forecast for most measures, when the end date is today</li>
        </ul>
      </section>
      <section>
        <h2 class="text-2xl font-bold text-brand-700">Reading the risk</h2>
        <p class="mt-3 max-w-[65ch] leading-relaxed">
          The models use weather only. They say whether conditions have favored a problem, not whether the
          disease or insect is present, so scout before you act. A model applies only while the crop is in the
          field and at a susceptible growth stage; each one says which.
        </p>
        <p class="mt-3 max-w-[65ch] leading-relaxed">
          If you are weighing a fungicide, the
          <a href="/fungicide-roi/" class="text-brand-600 underline">Fungicide ROI Calculator</a> estimates whether
          it is expected to pay.
        </p>
      </section>
    </div>
  </div>
</main>
