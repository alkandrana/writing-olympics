import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
    host: true,
    port: 5173,
    devtools: {
        apply: 'serve',
    },
    plugins: [react()],
})
