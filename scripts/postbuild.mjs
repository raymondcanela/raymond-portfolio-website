import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { blogRoutes } from '../src/data/blog.js';
// Reuse Vite's generated HTML for directly accessible page URLs.
const base = await readFile('dist/index.html', 'utf8');
const pages = [['tools', 'Tools', 'Personal software and practical applications.'], ...blogRoutes, ['gallery', 'Gallery', 'Artwork, illustrations and motion experiments.']];
for (const [path, title, description] of pages) {
  // Escapes text inserted into generated HTML metadata.
  const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const name = escapeHtml(`${title} — Raymond Canela`);
  const safeDescription = escapeHtml(description);
  const html = base.replace(/<title>.*?<\/title>/, `<title>${name}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${safeDescription}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${name}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${safeDescription}`);
  await mkdir(`dist/${path}`, { recursive: true });
  await writeFile(`dist/${path}/index.html`, html);
}
// Only generate a sitemap when the actual deployment origin is known.
const configured = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
if (configured) {
  const url = new URL(configured);
  if (!['https:', 'http:'].includes(url.protocol)) throw new Error('SITE_URL must be an HTTP(S) URL');
  const origin = url.origin;
  const routes = ['', ...pages.map(([path]) => path)];
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(path => `  <url><loc>${origin}/${path}</loc></url>`).join('\n')}\n</urlset>\n`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
} else {
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n');
  console.log('Set SITE_URL to your public portfolio URL to generate sitemap.xml.');
}
