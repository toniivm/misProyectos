const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT || 10000);
const root = path.join(__dirname, 'out');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

const OLD_PRODUCT_SLUGS = {
  dry: 'vision', 'dry-duo': 'vision-duo', 'dry-trio': 'vision-trio',
  vapor: 'vision', 'vapor-duo': 'vision-duo', 'vapor-trio': 'vision-trio',
  halo: 'vision', wave: 'vision', 'sleep-headband': 'vision', 'neck-massager': 'vision',
  'sleepband-pro': 'vision', 'white-noise-pro': 'vision', 'weighted-mask-pro': 'vision',
  'weighted-mask': 'vision', calm: 'vision', sleepband: 'vision', rest: 'vision',
  back: 'vision', cervical: 'vision',
};
const OLD_CATEGORY_SLUGS = ['sleep-audio', 'neck-recovery', 'sensory'];

function redirectTarget(requestPath) {
  const raw = requestPath || '/';
  const [pathname, query] = raw.split('?');
  let cleanPath = decodeURIComponent(pathname);
  const suffix = query ? `?${query}` : '';

  if (cleanPath === '/') return { location: `/es${suffix}`, status: 302 };

  const localeMatch = cleanPath.match(/^\/(es|en)\/(.*)$/);
  const locale = localeMatch ? localeMatch[1] : 'es';
  const rest = localeMatch ? localeMatch[2] : cleanPath.replace(/^\//, '');

  const product = rest.match(/^products\/([^/]+)\/?$/);
  if (product && OLD_PRODUCT_SLUGS[product[1]]) {
    return { location: `/${locale}/products/${OLD_PRODUCT_SLUGS[product[1]]}${suffix}`, status: 301 };
  }

  const shop = rest.match(/^shop\/([^/]+)\/?$/);
  if (shop && OLD_CATEGORY_SLUGS.includes(shop[1])) {
    return { location: `/${locale}/shop/vision${suffix}`, status: 301 };
  }

  return null;
}

function resolvePath(requestPath) {
  let cleanPath = decodeURIComponent((requestPath || '/').split('?')[0]);
  // Normaliza la barra final (/es/ → /es): si no, el export estático devuelve 404
  if (cleanPath.length > 1 && cleanPath.endsWith('/')) cleanPath = cleanPath.slice(0, -1);
  const basePath = cleanPath === '/' ? '/index.html' : cleanPath;
  const candidatePaths = [path.join(root, basePath)];

  if (!path.extname(basePath)) {
    candidatePaths.push(path.join(root, basePath, 'index.html'));
    candidatePaths.push(path.join(root, `${basePath}.html`));
  }

  return candidatePaths.find((candidatePath) => {
    try {
      return fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile();
    } catch {
      return false;
    }
  });
}

http
  .createServer((req, res) => {
    const redirect = redirectTarget(req.url);
    if (redirect) {
      res.writeHead(redirect.status, { Location: redirect.location });
      res.end();
      return;
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');

    const filePath = resolvePath(req.url);

    if (!filePath) {
      const notFoundPath = resolvePath('/404.html');
      res.statusCode = 404;
      res.setHeader('Content-Type', mimeTypes['.html']);
      if (notFoundPath) fs.createReadStream(notFoundPath).pipe(res);
      else res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase()
    res.setHeader(
      'Content-Type',
      mimeTypes[ext] || 'application/octet-stream',
    );
    // Cache static assets aggressively, html revalidated
    if (['.js', '.css', '.webp', '.avif', '.png', '.jpg', '.jpeg', '.svg', '.woff2'].includes(ext)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    } else if (ext === '.html') {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
    } else if (ext === '.xml' || ext === '.txt') {
      res.setHeader('Cache-Control', 'public, max-age=3600')
    }

    fs.createReadStream(filePath).pipe(res);
  })
  .listen(port, '0.0.0.0', () => {
    console.log(`Static storefront available on http://0.0.0.0:${port}`);
  });
