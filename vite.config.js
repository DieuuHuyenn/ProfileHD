import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Chỉ dùng subpath '/ProfileHD/' khi build trên GitHub Actions (GitHub Pages).
  // Trên Vercel và môi trường local dùng root '/'.
  base: process.env.GITHUB_ACTIONS ? '/ProfileHD/' : '/',
  plugins: [react()],
});
