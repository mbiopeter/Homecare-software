import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      corePlugins: {
        // Disable the oxide binary (as a fallback to JS build)
        oxide: false
      }
    })
  ],
  server: {
    historyApiFallback: true // Ensures that routes fallback to index.html in development
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined // Ensures optimal chunking for SPAs
      }
    }
  }
})
