import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On ne met PLUS tailwindcss ici en v3
export default defineConfig({
  plugins: [react()],
})