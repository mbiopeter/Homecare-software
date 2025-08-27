import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 4200,
    historyApiFallback: true,
    proxy: {
      '/wss': {
        target: 'https://api.clockincare.com',
        changeOrigin: true,
        ws: true,
        cookieDomainRewrite: 'localhost', // rewrite cookies to localhost
        secure: true,
      },
      '/auth': {
        target: 'https://api.clockincare.com',
        changeOrigin: true,
        secure: false,
      },
      '/Client': {
        target: 'https://api.clockincare.com',
        changeOrigin: true,
        secure: false,
      },
      '/Caregiver': {
        target: 'https://api.clockincare.com',
        changeOrigin: true,
        secure: false,
      },
      '/Custom': {
        target: 'https://api.clockincare.com',
        changeOrigin: true,
        secure: false,
      },
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined 
      }
    }
  },
  define: {
    global: 'window'
  }
})
