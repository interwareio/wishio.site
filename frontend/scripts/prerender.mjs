// After `craco build`: renders every public address to static HTML (for search engines and link previews),
// with its title, description, canonical, hreflang, Open Graph and JSON-LD, and writes sitemap.xml and robots.txt.
// The site-specific part (addresses, languages, texts) lives in src/ssr.js.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'build-ssr');
rmSync(out, { recursive: true, force: true });
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k.startsWith('REACT_APP_')).map(([k, v]) => [`process.env.${k}`, JSON.stringify(v)]));
await build({
  entryPoints: [path.join(root, 'src/ssr.js')], outfile: path.join(out, 'ssr.mjs'),
  bundle: true, platform: 'node', format: 'esm', jsx: 'automatic', packages: 'external', logLevel: 'warning',
  loader: { '.js': 'jsx', '.css': 'empty', '.png': 'empty', '.jpg': 'empty', '.svg': 'empty', '.webp': 'empty' },
  alias: { '@': path.join(root, 'src') },
  define: { 'process.env.NODE_ENV': '"production"', ...env },
});
const { site, pages, render } = await import(pathToFileURL(path.join(out, 'ssr.mjs')));
const dist = path.join(root, 'build');
const template = readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = p => site.url + p;
// "/en/…" has the same text as "/…", so it names that address as its canonical and stays out of hreflang and the sitemap.
const defaultPath = page => pages.find(p => p.group === page.group && !p.prefixed).path;
for (const page of pages) if (page.prefixed && page.language === 'en') page.canonical ??= url(defaultPath(page));
const alternatesOf = page => pages.filter(p => p.group === page.group).map(p => (p.prefixed && p.language === 'en' ? { ...p, path: defaultPath(p) } : p));

for (const page of pages) {
  const { html, title, description, image = site.image, jsonLd, appStoreId = site.appStoreId } = render(page);
  const alternates = alternatesOf(page);
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${page.canonical || url(page.path)}" />`,
    ...(alternates.length > 1 && !page.canonical ? alternates.map(a => `<link rel="alternate" hreflang="${a.hreflang}" href="${url(a.path)}" />`) : []),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:url" content="${page.canonical || url(page.path)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:locale" content="${page.ogLocale}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(appStoreId ? [`<meta name="apple-itunes-app" content="app-id=${appStoreId}" />`] : []),
    ...(jsonLd ? [`<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`] : []),
  ].map(t => `    ${t}`).join('\n');
  const doc = template
    .replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${page.language}" dir="${page.language === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/\s*<meta (property="og:|name="twitter:)[^>]*>/g, '')
    .replace('</head>', `${tags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const dir = path.join(dist, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), doc);
}

const listed = pages.filter(p => !p.canonical && !p.noindex);
writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${listed.map(p => `  <url>
    <loc>${url(p.path)}</loc>
${alternatesOf(p).length > 1 ? alternatesOf(p).map(a => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${url(a.path)}" />`).join('\n') + '\n' : ''}  </url>`).join('\n')}
</urlset>
`);
writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
rmSync(out, { recursive: true, force: true });
console.log(`prerendered ${pages.length} pages, ${listed.length} in sitemap`);
