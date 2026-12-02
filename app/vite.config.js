import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // On GitHub Pages the site lives at https://hannahlee08.github.io/stitch-codespace/
  base: command === 'build' ? '/stitch-codespace/' : '/',
  server: { host: true, port: 5173, allowedHosts: true },
}))
