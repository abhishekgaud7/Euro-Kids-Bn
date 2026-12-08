import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/programs',
  '/admissions',
  '/campus',
  '/gallery',
  '/feedbacks',
  '/contact'
];

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceTagContent(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Pre-render template tag missing for pattern: ${regex}`);
  }
  return html.replace(regex, replacement);
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');
  const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { renderRoute } = await import(serverEntryUrl);

  for (const route of PUBLIC_ROUTES) {
    const { html: appHtml, meta, canonicalUrl } = renderRoute(route);

    const escapedTitle = escapeHtmlText(meta.title);
    const escapedTitleAttr = escapeHtmlAttr(meta.title);
    const escapedDescAttr = escapeHtmlAttr(meta.description);
    const escapedKeywordsAttr = escapeHtmlAttr(meta.keywords);
    const escapedRobotsAttr = escapeHtmlAttr(meta.robots);
    const escapedCanonical = escapeHtmlAttr(canonicalUrl);

    let pageHtml = template;
    pageHtml = replaceTagContent(pageHtml, /<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`);
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta name="title" content="[^"]*"\s*\/>/,
      `<meta name="title" content="${escapedTitleAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapedDescAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta name="keywords" content="[^"]*"\s*\/>/,
      `<meta name="keywords" content="${escapedKeywordsAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta name="robots" content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${escapedRobotsAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapedCanonical}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapedCanonical}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapedTitleAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapedDescAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta name="twitter:url" content="[^"]*"\s*\/>/,
      `<meta name="twitter:url" content="${escapedCanonical}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapedTitleAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapedDescAttr}" />`
    );
    pageHtml = replaceTagContent(
      pageHtml,
      /<div id="root"><\/div>/,
      `<div id="root" data-prerendered-route="${escapeHtmlAttr(route)}">${appHtml}</div>`
    );

    const outFile =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${route.slice(1)}.html`);

    await fs.writeFile(outFile, pageHtml, 'utf-8');
    console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outFile)}`);
  }

  await fs.rm(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
