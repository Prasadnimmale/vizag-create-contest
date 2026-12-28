/**
 * Single source of truth for production SEO metadata.
 * Used by both the Vite dev SSR middleware and the production prerender script
 * so every rendered HTML document gets consistent, route-specific head tags.
 */
export const SITE_ORIGIN = 'https://vizagcreatorscontest.akuveeratech.com';

export const SEO_ROUTES = {
  '/': {
    canonical: `${SITE_ORIGIN}/`,
    title: 'Vizag Creator Contest | My City Coupons × Akuveera Technologies',
    description:
      'My City Coupons Vizag Creator Contest, with Akuveera Technologies Pvt Ltd as official technology partner. One city. Countless creators. Showcase your creativity and get recognized.',
    ogImage: `${SITE_ORIGIN}/images/hero-vizag.jpg`,
    ogImageAlt: 'Vizag Creator Contest — My City Coupons × Akuveera Technologies',
  },
  '/creator-kit': {
    canonical: `${SITE_ORIGIN}/creator-kit/`,
    title: 'Creator Kit & Registration | Vizag Creator Contest',
    description:
      'Get the official Creator Kit guidelines and register for the My City Coupons Vizag Creator Contest, powered by Akuveera Technologies Pvt Ltd.',
    ogImage: `${SITE_ORIGIN}/images/hero-vizag.jpg`,
    ogImageAlt: 'Vizag Creator Contest Creator Kit and Registration',
  },
};

export function normalizeSeoRoute(url = '/') {
  const clean = String(url).split('?')[0].split('#')[0];
  const withoutTrailingSlash = clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
  return SEO_ROUTES[withoutTrailingSlash] ? withoutTrailingSlash : '/';
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function stripManagedTags(html) {
  return html
    .replace(/[ \t]*<title>[\s\S]*?<\/title>\r?\n?/g, '')
    .replace(/[ \t]*<meta\s+name="description"[^>]*\/?>\r?\n?/gi, '')
    .replace(/[ \t]*<link\s+rel="canonical"[^>]*\/?>\r?\n?/gi, '')
    .replace(/[ \t]*<meta\s+name="robots"[^>]*\/?>\r?\n?/gi, '')
    .replace(/[ \t]*<meta\s+(?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*\/?>\r?\n?/gi, '');
}

/**
 * Replaces the <head> SEO tags in an HTML template with the tags for `route`.
 * Idempotent: safe to call on either raw index.html or an already-rendered page.
 */
export function applyRouteSeo(html, route = '/') {
  const seo = SEO_ROUTES[normalizeSeoRoute(route)];
  const meta = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Vizag Creator Contest" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`,
  ].join('\n    ');

  const cleaned = stripManagedTags(html);
  return cleaned.replace('</head>', `    ${meta}\n  </head>`);
}
