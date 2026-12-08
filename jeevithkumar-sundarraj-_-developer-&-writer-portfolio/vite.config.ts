import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so direct asset paths resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const rootPortfolioJson = path.resolve(__dirname, 'portfolio-data.json');
          const distPortfolioJson = path.resolve(distDir, 'portfolio-data.json');
          if (fs.existsSync(distDir) && fs.existsSync(rootPortfolioJson)) {
            fs.copyFileSync(rootPortfolioJson, distPortfolioJson);
          }
          const unusedMediaDir = path.resolve(distDir, 'assets', 'aistudio');
          if (fs.existsSync(unusedMediaDir)) {
            fs.rmSync(unusedMediaDir, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'serve-root-portfolio-json',
        configureServer(server) {
          server.middlewares.use('/portfolio-data.json', (_req, res, next) => {
            const jsonPath = path.resolve(__dirname, 'portfolio-data.json');
            if (fs.existsSync(jsonPath)) {
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.setHeader('Cache-Control', 'no-store');
              res.end(fs.readFileSync(jsonPath, 'utf-8'));
              return;
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // Allow disabling HMR via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
