import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          physics: ['@react-three/rapier'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
})
