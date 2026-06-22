import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/worldcup': {
        target: 'https://apis.juhe.cn/fapigw/worldcup2026',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/worldcup/, '')
      }
    }
  }
})
