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
      // Copies unbundled assets (src/assets and js/) into dist/ so classic script
      // references like "./js/tools-data.js" and "../js/tools-data.js" resolve
      // cleanly in production builds.
      {
        name: 'copy-unbundled-static-assets',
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
          const assetsDir = path.resolve(__dirname, 'assets');
          const distRootAssetsDir = path.resolve(distDir, 'assets');
          if (fs.existsSync(distDir) && fs.existsSync(assetsDir)) {
            fs.cpSync(assetsDir, distRootAssetsDir, {recursive: true, force: true});
          }
          const jsDir = path.resolve(__dirname, 'js');
          const distJsDir = path.resolve(distDir, 'js');
          if (fs.existsSync(distDir) && fs.existsSync(jsDir)) {
            fs.cpSync(jsDir, distJsDir, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          qrCode: path.resolve(__dirname, 'tools/qr-code.html'),
          ocr: path.resolve(__dirname, 'tools/ocr.html'),
          voice: path.resolve(__dirname, 'tools/voice.html'),
          metadata: path.resolve(__dirname, 'tools/metadata.html'),
          currency: path.resolve(__dirname, 'tools/currency.html'),
          compressor: path.resolve(__dirname, 'tools/compressor.html'),
          hasher: path.resolve(__dirname, 'tools/hasher.html'),
          privacy: path.resolve(__dirname, 'docs/privacy.html'),
          terms: path.resolve(__dirname, 'docs/terms.html'),
          about: path.resolve(__dirname, 'docs/about.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
