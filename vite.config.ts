import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/armandom.io/', // Should match your GitHub repo name
  plugins: [react()],
  build: {
    outDir: 'dist'
  }
})
