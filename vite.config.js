import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works on GitHub Pages under /spur-onboarding-redesign/
export default defineConfig({
  plugins: [react()],
  base: './',
})
