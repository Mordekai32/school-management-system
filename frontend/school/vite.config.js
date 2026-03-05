import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),   // Tailwind CSS v4 plugin
  ],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000'   // backend proxy
    }
  }
})