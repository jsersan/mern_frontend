import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Elimina o comenta la línea base si despliegas en la raíz
  // O ajústala según tu estructura de hosting
  base: './', // Usar rutas relativas para mayor compatibilidad
})