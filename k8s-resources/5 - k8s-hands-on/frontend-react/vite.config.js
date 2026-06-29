import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    proxy: {
      // Cualquier petición que no sea para /app se manda al backend
      '^(?!/app)': {
        target: 'http://backend-fastapi:8000',
        changeOrigin: true,
        // Reescribe la ruta para que el backend reciba siempre /
        rewrite: () => '/',
      }
    }
  }
})