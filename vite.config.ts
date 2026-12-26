import { defineConfig } from 'vite'

// Loopback only: neither server should be reachable from the network.
export default defineConfig({
  server: { host: 'localhost' },
  preview: { host: 'localhost' },
})
