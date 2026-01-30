import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // React app will run on port 3000
    proxy: {
      // Proxy API requests to Flask backend
      // This solves CORS issues during development
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})