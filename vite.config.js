import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/reactjs-todolist/', // served from https://nasrm.github.io/reactjs-todolist/
  plugins: [react()],
})
