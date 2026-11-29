import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Dev only: forward API calls to the Flask backend (backend/main.py, port 8080).
  // Production routing is handled by the host, not by Vite.
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
