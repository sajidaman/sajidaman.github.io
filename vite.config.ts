import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Keep root-relative source assets and direct route entry points
      // available in the static Pages artifact.
      {
        name: 'prepare-static-pages-output',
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
          const indexFile = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexFile)) {
            const routeDirectories = [
              'home',
              'about',
              'experience',
              'awards',
              'publication',
              'publications',
              'news',
              'archive',
              'projects',
              'fun',
              'contact',
              'contact-me',
            ];
            for (const route of routeDirectories) {
              const routeDirectory = path.resolve(distDir, route);
              fs.mkdirSync(routeDirectory, {recursive: true});
              fs.copyFileSync(indexFile, path.resolve(routeDirectory, 'index.html'));
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
