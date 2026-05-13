import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/evo-api': {
        target: 'http://77.37.69.146:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/evo-api/, ''),
        secure: false
      }
    }
  }
})
