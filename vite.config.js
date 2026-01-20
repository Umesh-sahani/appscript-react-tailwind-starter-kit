import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile()
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: true, // Keep this true to keep file size small
    sourcemap: 'inline' // <--- ADD THIS LINE!
  }
})
