import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const escapeXml = (value) =>
  value.replace(/[<>&'"]/g, (char) => {
    const map = { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' };
    return map[char];
  });

function normalizeBase(value) {
  const trimmed = (value || '/').trim();
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
}

/**
 * Adds production-only metadata without hardcoding a domain in the source:
 * - canonical link and absolute social image URLs (when VITE_SITE_URL is set)
 * - robots.txt (always) and sitemap.xml (when VITE_SITE_URL is set)
 */
function portfolioSeo({ siteUrl, pageUrl }) {
  const imageUrl = `${pageUrl}og-image.png`;

  return {
    name: 'portfolio-seo',

    transformIndexHtml() {
      if (!siteUrl) return [];
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: pageUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: pageUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: imageUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/png' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Your Name — Computer Science Student & Developer',
          },
          injectTo: 'head',
        },
        { tag: 'meta', attrs: { name: 'twitter:image', content: imageUrl }, injectTo: 'head' },
      ];
    },

    generateBundle() {
      const allow = 'User-agent: *\nAllow: /\n';
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: siteUrl ? `${allow}\nSitemap: ${siteUrl}/sitemap.xml\n` : allow,
      });

      if (!siteUrl) return;

      const lastModified = new Date().toISOString().slice(0, 10);
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '  <url>',
        `    <loc>${escapeXml(pageUrl)}</loc>`,
        `    <lastmod>${lastModified}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        '    <priority>1.0</priority>',
        '  </url>',
        '</urlset>',
        '',
      ].join('\n');

      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const rawSiteUrl = (env.VITE_SITE_URL || '').trim();
  const base = normalizeBase(env.VITE_BASE_PATH);

  if (!/^\/(?:[A-Za-z0-9._~-]+\/)*$/.test(base)) {
    throw new Error(
      'VITE_BASE_PATH must be a URL path such as / or /my-portfolio/. If you use Git Bash on Windows, set it in a .env file instead of inline.',
    );
  }

  if (rawSiteUrl && !/^https?:\/\//i.test(rawSiteUrl)) {
    throw new Error('VITE_SITE_URL must start with http:// or https:// (for example https://your-domain.com).');
  }

  const siteUrl = rawSiteUrl.replace(/\/+$/, '');
  const pageUrl = siteUrl ? `${siteUrl}/` : '';

  if (command === 'build' && !siteUrl) {
    console.warn(
      '\n[portfolio] VITE_SITE_URL is not set. The build works, but canonical links, absolute social image URLs, and sitemap.xml are skipped. See docs/DEPLOYMENT.md.\n',
    );
  }

  return {
    base,
    plugins: [react(), tailwindcss(), portfolioSeo({ siteUrl, pageUrl })],
  };
});
