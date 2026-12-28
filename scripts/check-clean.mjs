import { existsSync, readFileSync } from 'node:fs';

// Build guard: fail the build if known infection markers are present,
// so an infected merge cannot auto-deploy. Vercel keeps the last
// READY deployment live when a build fails.
const bad = [];
if (existsSync('init')) bad.push('root init file');
const pkg = readFileSync('package.json', 'utf8');
if (pkg.includes('node init')) bad.push('node init script');
for (const f of ['next.config.ts', 'next.config.mjs', 'next.config.js']) {
  if (existsSync(f) && readFileSync(f, 'utf8').length > 2000) {
    bad.push(f + ' unusually large');
  }
}
if (existsSync('.gitignore') && readFileSync('.gitignore', 'utf8').includes('config.bat')) {
  bad.push('config.bat in .gitignore');
}
if (bad.length) {
  console.error('BUILD BLOCKED, infection markers:', bad.join(', '));
  process.exit(1);
}
console.log('clean check passed');
