import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server:{
    host:'0.0.0.0',
    allowedHosts: [
      '192.168.18.1',
    ],
  },
  plugins: [react()],
})
