import { defineConfig } from 'vite'

// Loopback only: neither server should be reachable from the network.
// GitHub Pages serves the built site from /funny-tiny-town/; `npm run dev` stays at /.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/funny-tiny-town/' : '/',
  server: { host: 'localhost' },
  preview: { host: 'localhost' },
}))
