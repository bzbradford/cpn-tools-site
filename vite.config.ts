import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // SvelteKit lets the dev server read src/ and node_modules/ only; the shared package's logos and font are here
  server: { fs: { allow: ['packages'] } },
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
      // The other tools' pages are not in this build: the router serves them
      prerender: {
        handleHttpError: ({ path, message }) => {
          if (/^\/(seed-treatments|fungicide-roi|trial-summaries)\//.test(path)) return
          throw new Error(message)
        },
      },
    }),
  ],
})
