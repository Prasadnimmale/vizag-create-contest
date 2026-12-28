import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { formatSsrHtml } from './formatSsrHtml.mjs';
import { applyRouteSeo } from './seo.mjs';

/**
 * Lightweight Vite Dev SSR Plugin
 * Renders React components into index.html on the server during `npm run dev`
 * so `view-source:http://localhost:5173/` contains the full rendered HTML.
 */
function viteDevSsrPlugin() {
  return {
    name: 'vite-dev-ssr',
    configureServer(server) {
      return () => {
        server.middlewares.use(async (req, res, next) => {
          const url = req.originalUrl || req.url || '/';
          const pathname = url.split('?')[0];

          // Only SSR-render document routes (skip assets, HMR, Vite internals)
          if (
            req.method !== 'GET' ||
            pathname.startsWith('/@') ||
            pathname.startsWith('/src/') ||
            pathname.startsWith('/node_modules/') ||
            path.extname(pathname) !== ''
          ) {
            return next();
          }

          try {
            const templatePath = path.resolve(process.cwd(), 'index.html');
            let template = fs.readFileSync(templatePath, 'utf-8');
            template = await server.transformIndexHtml(url, template);

            const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
            const { html: appHtml } = render(pathname);
            const formattedHtml = formatSsrHtml(appHtml, 6);
            const seoTemplate = applyRouteSeo(template, pathname);

            const finalHtml = seoTemplate.replace('<!--ssr-outlet-->', formattedHtml);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(finalHtml);
          } catch (err) {
            server.ssrFixStacktrace(err);
            next(err);
          }
        });
      };
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), viteDevSsrPlugin()],
});
