// Baut aus den Quelldateien die eine HTML-Datei. Aufruf: node quellen/bauen.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const hier = dirname(fileURLToPath(import.meta.url)), lies = f => readFileSync(join(hier, f), 'utf8');
const kern = ['lizenz.js', 'daten.js', 'polar.js', 'engine.js', 'model.js', 'app.js'].map(lies).join('');
const html = lies('kopf.html') + '<script>\n' + lies('xfoil.js') + '</script>\n<script>\n{\n' + kern + '}\n</script></body></html>\n';
const ziel = join(hier, '..', 'dist'); mkdirSync(ziel, { recursive: true });
writeFileSync(join(ziel, 'AI Aerodynamik.html'), html);
console.log('dist/AI Aerodynamik.html,', Math.round(html.length / 1024), 'KB');
