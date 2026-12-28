// Baut die Windows-Fassung nach dist/AI Aerodynamik-win32-x64. Aufruf: npm install, dann npm run windows
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const hier = dirname(fileURLToPath(import.meta.url)), wurzel = join(hier, '..'), dist = join(wurzel, 'dist'), app = join(dist, 'app');
const { version } = JSON.parse(readFileSync(join(wurzel, 'package.json'), 'utf8')), plattform = process.argv[2] || 'win32', arch = process.argv[3] || 'x64';
execFileSync(process.execPath, [join(wurzel, 'quellen', 'bauen.mjs')], { stdio: 'inherit' });
rmSync(app, { recursive: true, force: true }); mkdirSync(app, { recursive: true });
cpSync(join(dist, 'AI Aerodynamik.html'), join(app, 'index.html')); cpSync(join(hier, 'main.js'), join(app, 'main.js')); cpSync(join(wurzel, 'LICENSE'), join(app, 'LICENSE'));
writeFileSync(join(app, 'package.json'), JSON.stringify({ name: 'ai-aerodynamik', productName: 'AI Aerodynamik', version, description: 'AI Aerodynamik', author: 'Thomas Koriath', main: 'main.js' }));
const { packager } = await import('@electron/packager');
const [ziel] = await packager({ dir: app, out: dist, name: 'AI Aerodynamik', platform: plattform, arch, electronVersion: '45.8.2', asar: true, overwrite: true, icon: join(hier, 'icon.ico'), appCopyright: 'Copyright 2026 Thomas Koriath, GPL ab Version 2' });
for (const f of readdirSync(join(ziel, 'locales'))) if (!/^(de|en-US)\.pak$/.test(f)) rmSync(join(ziel, 'locales', f));
cpSync(join(wurzel, 'LICENSE'), join(ziel, 'LIZENZ-GPL.txt')); cpSync(join(wurzel, 'HERKUNFT.md'), join(ziel, 'HERKUNFT.txt')); cpSync(join(hier, 'HINWEIS.txt'), join(ziel, 'BITTE LESEN.txt'));
console.log('Fertig:', ziel);
