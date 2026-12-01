import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const FIREBASE_SW_PLACEHOLDERS = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
] as const;

function renderFirebaseSw(template: string, env: Record<string, string>): string {
  return FIREBASE_SW_PLACEHOLDERS.reduce((content, key) => {
    const rawValue = (env[key] ?? process.env[key] ?? '').trim();
    const safeValue = rawValue.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    return content.replaceAll(`__${key}__`, safeValue);
  }, template);
}

function injectFirebaseSwEnv(env: Record<string, string>): Plugin {
  let resolvedConfig: ResolvedConfig;

  return {
    name: 'inject-firebase-sw-env',
    configResolved(config) {
      resolvedConfig = config;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const requestPath = req.url?.split('?')[0];
        if (requestPath !== '/firebase-messaging-sw.js') {
          next();
          return;
        }

        const sourcePath = path.resolve(resolvedConfig.publicDir, 'firebase-messaging-sw.js');
        if (!fs.existsSync(sourcePath)) {
          next();
          return;
        }

        const template = fs.readFileSync(sourcePath, 'utf-8');
        const rendered = renderFirebaseSw(template, env);
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        res.end(rendered);
      });
    },
    closeBundle() {
      const outDir = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir);
      const targetPath = path.join(outDir, 'firebase-messaging-sw.js');
      if (!fs.existsSync(targetPath)) {
        return;
      }

      const template = fs.readFileSync(targetPath, 'utf-8');
      const rendered = renderFirebaseSw(template, env);
      fs.writeFileSync(targetPath, rendered, 'utf-8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      injectFirebaseSwEnv(env),
      VitePWA({
        // generateSW: Workbox otomatik SW üretir — manifest çakışması olmaz
        strategies: 'generateSW',
        // Üretimde SW'yi otomatik güncelle
        registerType: 'autoUpdate',
        // globPatterns zaten tüm png ikonlarını precache ettiği için manifest ikonlarını mükerrer ekleme
        includeManifestIcons: false,
        // Dev modunda da SW'yi etkinleştir (push test için)
        devOptions: {
          enabled: true,
          type: 'module',
        },
        manifest: {
          name: 'FlowDay',
          short_name: 'FlowDay',
          description: 'FlowDay - Kişisel Görev ve Günlük Planlayıcı',
          theme_color: '#16151E',
          background_color: '#16151E',
          display: 'standalone',
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          icons: [
            {
              src: 'icons/icon-192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'icons/icon-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'icons/icon-maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          // firebase-messaging-sw.js ve push-sw.js Workbox tarafından precache edilmemeli
          globIgnores: ['firebase-messaging-sw.js', 'push-sw.js'],
          // Push bildirimi + notificationclick kodunu üretilen /sw.js içine dahil et
          importScripts: ['/push-sw.js'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/.*\.supabase\.co\/.*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'supabase-cache',
                expiration: {
                  maxEntries: 50,
                  maxAgeSeconds: 60 * 60 * 24, // 24 hours
                },
              },
            },
          ],
        },
      }),
    ],
    server: {
      host: true,
      port: 5173,
      open: true,
    },
  };
});
