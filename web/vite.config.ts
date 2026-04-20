import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// When deployed to GitHub Pages the site lives at /albaraduae/.
// Locally we want /. The GH Actions workflow sets BUILD_BASE=/albaraduae/.
const base = process.env.BUILD_BASE || '/'

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) return 'gsap-vendor';
            if (id.includes('react-router')) return 'router-vendor';
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor';
            if (id.includes('react-hook-form') || id.includes('zod') || id.includes('@hookform')) return 'form-vendor';
            if (id.includes('lenis')) return 'lenis-vendor';
          }
        },
      },
    },
    chunkSizeWarningLimit: 700,
  },
})
