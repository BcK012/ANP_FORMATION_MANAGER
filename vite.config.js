import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5173,          // port local
    open: true,          // ouvre automatiquement le navigateur
    host: 'localhost',   // ou '0.0.0.0' si tu veux tester sur le réseau local
  },
  resolve: {
    alias: {
      '@': '/src',       // raccourci pratique pour importer depuis src
    }
  }
})
