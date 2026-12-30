import fs from 'node:fs';
import path from 'node:path';

const distPath = path.resolve('dist');
const indexPath = path.join(distPath, 'index.html');
const notFoundPath = path.join(distPath, '404.html');

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html not found. Run Vite build first.');
}

fs.copyFileSync(indexPath, notFoundPath);

console.log('GitHub Pages SPA fallback created: dist/404.html');