import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/shopdash-loading-error-empty-states/' : '/',
  plugins: [react()],
  server: {
    allowedHosts: true,
  },
})
