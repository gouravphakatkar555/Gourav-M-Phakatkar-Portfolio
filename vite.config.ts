import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Required so the built site works from a GitHub Pages repository sub-path.
  base: '/Gourav-M-Phakatkar-Portfolio/',
  plugins: [react(), tailwindcss()],
})
