/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    proxy: {
      // The backend API routes don't use an /api prefix, so we proxy the actual paths
      '/mortgage-deals': {
        target: 'http://web:80',
        changeOrigin: true,
        secure: false,
      },
      '/login': {
        target: 'http://web:80',
        changeOrigin: true,
        secure: false,
      },
      '/logout': {
        target: 'http://web:80',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  test: {
    environment: 'jsdom',
    globals: true,
  }
})
