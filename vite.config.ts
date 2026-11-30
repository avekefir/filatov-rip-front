import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Все запросы, начинающиеся с /api, будут перенаправляться на бэкенд
      '/api': {
        target: 'http://localhost:3000', // Адрес твоего бэкенда
        changeOrigin: true, // Меняет заголовок Host на адрес таргета (важно для NestJS)[reference:3]
        secure: false, // Для локальной разработки
        // Если в NestJS глобальный префикс /api, то rewrite не нужен.
        // Если бы префикса не было, мы бы использовали:
        // rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})