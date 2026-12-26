import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Đường dẫn tương đối để bản build chạy được trên mọi host tĩnh.
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1100 },
  test: { environment: 'node' },
})
