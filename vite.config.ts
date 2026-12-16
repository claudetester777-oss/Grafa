import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

function resolveSiteOrigin(): string {
  const rawOrigin =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    process.env.APP_URL ||
    'https://grafa-doc.vercel.app';
  return rawOrigin.replace(/\/+$/, '');
}

export default defineConfig(() => {
  const siteOrigin = resolveSiteOrigin();

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'grafa-seo-origin-inject',
        transformIndexHtml(html: string): string {
          return html.replace(/__SITE_ORIGIN__/g, siteOrigin);
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) return;

          for (const seoFile of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) {
            const targetPath = path.resolve(distDir, seoFile);
            if (fs.existsSync(targetPath)) {
              const content = fs.readFileSync(targetPath, 'utf-8');
              fs.writeFileSync(
                targetPath,
                content.replace(/__SITE_ORIGIN__/g, siteOrigin),
                'utf-8'
              );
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
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
