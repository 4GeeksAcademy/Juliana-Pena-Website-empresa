import { defineConfig } from 'vite'

export default defineConfig({
  root: './',
  build: {
    outDir: 'dist',
    minify: 'terser',
    rollupOptions: {
      input: './index.html'
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: true
  },
  preview: {
    host: '0.0.0.0',
    port: 5173
  }
})
