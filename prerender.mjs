import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { formatSsrHtml } from './formatSsrHtml.mjs';
import { applyRouteSeo } from './seo.mjs';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SSR_DIR = path.resolve(process.cwd(), 'dist-ssr');
const ROUTES = ['/', '/creator-kit'];

async function prerender() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  // Locate compiled SSR entry bundle
  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of ROUTES) {
    const { html: appHtml } = render(route);
    const formattedHtml = formatSsrHtml(appHtml, 6);
    const seoTemplate = applyRouteSeo(template, route);
    const renderedHtml = seoTemplate.replace('<!--ssr-outlet-->', formattedHtml);

    if (route === '/') {
      fs.writeFileSync(templatePath, renderedHtml, 'utf-8');
      console.log(`Prerendered: dist/index.html (${(renderedHtml.length / 1024).toFixed(1)} KB)`);
    } else {
      const routeDir = path.join(DIST_DIR, route.replace(/^\//, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      const outPath = path.join(routeDir, 'index.html');
      fs.writeFileSync(outPath, renderedHtml, 'utf-8');
      console.log(`Prerendered: dist${route}/index.html (${(renderedHtml.length / 1024).toFixed(1)} KB)`);
    }
  }

  // Clean up temporary SSR build output
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
