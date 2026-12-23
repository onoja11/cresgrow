import { execFileSync } from 'node:child_process';
import process from 'node:process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');

function run(args) {
  execFileSync(process.execPath, args, { cwd: projectRoot, stdio: 'inherit' });
}

console.log('1/4 Building client bundle...');
run([viteBin, 'build']);

console.log('2/4 Building SSR bundle for static pre-rendering...');
run([
  viteBin,
  'build',
  '--ssr',
  'src/entry-server.jsx',
  '--outDir',
  'dist-server',
]);

console.log('3/4 Pre-rendering routes, sitemap and robots.txt...');
run(['scripts/prerender.js']);

console.log('4/4 Validating generated SEO output...');
run(['scripts/validate-seo.js']);

fs.rmSync(path.join(projectRoot, 'dist-server'), {
  recursive: true,
  force: true,
});
console.log('Build complete. Static site is in dist/.');
