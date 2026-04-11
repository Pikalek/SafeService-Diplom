import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': '/src', // просто указываем относительный путь к папке src
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],

  server: {
    host: true,   // доступ с других устройств в сети
    port: 5173,
  },
})