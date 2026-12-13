import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' => rutas relativas: funciona tanto en https://usuario.github.io
// como en https://usuario.github.io/portafolio/ sin tocar nada.
// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
})
