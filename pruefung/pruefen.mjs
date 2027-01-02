// Prüft den Rechenkern ohne Browser. Aufruf: node pruefung/pruefen.mjs, mit XFOIL: node pruefung/pruefen.mjs x
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
for (const f of ['daten.js', 'polar.js', 'engine.js', 'model.js']) vm.runInThisContext(readFileSync(new URL('../quellen/' + f, import.meta.url), 'utf8').replace(/^(const|let) /gm, 'var '), { filename: f });
KERN = process.argv[2] === 'x' ? 'x' : 'n';
if (KERN === 'x') { vm.runInThisContext(readFileSync(new URL('../quellen/xfoil.js', import.meta.url), 'utf8')); XF = await XFoilModul(); }
console.log('Rechenweg:', KERN === 'x' ? 'XFLR5-Verfahren mit XFOIL' : 'bisheriger');
let fehler = 0; const p = (name, ok, ist) => { console.log(ok ? 'ok    ' : 'FEHLER', name, ist); if (!ok) fehler++; };
// 1. Jeder Modelltyp ergibt ein stabiles, flugfähiges Modell
for (const typ of Object.keys(VORLAGEN)) { const z = { typ, over: {} }, F = baueFlugzeug(ableiten(z)), c = F.clmax(0, F.W); p(typ, F.np > F.cg && c.v > 2 && c.v < 25, `Schwerpunkt ${(F.cg * 1e3).toFixed(0)} mm, Neutralpunkt ${(F.np * 1e3).toFixed(0)} mm, fliegt ab ${(c.v * 3.6).toFixed(0)} km/h`); }
// 2. Einfacher Rechteck-Trainer gegen gespeicherte FLZ-Vortex-Werte (Anstellwinkel 0°, Vergleichsmodus)
if (KERN === 'n') {
RECHNE.flz = true;
const over = { span: 2000, m: 2900, cr: 300, ct: 300, xt: 0, inc: 0, twist: 0, vform: 0, tb: 620, tcr: 200, tct: 200, txt: 0, lh: 1000, zh: 0, inch: 0, T: 0, cg: 114.8, klappe: 0, ck: 0 };
const F = baueFlugzeug(ableiten({ typ: 'trainer', over, prof: 'clarky' })), a = F.trimm(0), b = F.trimm(1), cl = -a.de / (b.de - a.de), v = Math.sqrt(2 * F.W / (RHO * F.Sw * cl));
p('FLZ-Vergleich Geschwindigkeit', Math.abs(v / 17.33 - 1) < .05, `${v.toFixed(2)} m/s, FLZ 17,33 m/s`);
p('FLZ-Vergleich Stabilitätsmaß', Math.abs((F.np - F.cg) / F.mac * 100 - 15.7) < 2, `${((F.np - F.cg) / F.mac * 100).toFixed(1)} %, FLZ 15,7 %`);
}
// 3. STL ohne Leitwerk: wird gelesen, kein Leitwerk erfunden, Fläche nicht für einen Rumpf gehalten (Fehler bis 0.11)
const stlFluegel = (span, cr, ct, xt) => { const X = Array.from({ length: 41 }, (_, i) => .5 * (1 - Math.cos(Math.PI * i / 40))), t = x => .5 * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4), P = [...X.slice().reverse().map(x => [x, t(x)]), ...X.slice(1, -1).map(x => [x, -t(x)])], R = [], T = []; for (let i = -40; i <= 40; i++) { const f = Math.abs(i) / 40, c = cr + (ct - cr) * f; R.push(P.map(([x, z]) => [xt * f + c * x, span / 2 * i / 40, c * z])); } for (let i = 0; i < 80; i++) for (let j = 0; j < P.length; j++) { const k = (j + 1) % P.length, A = R[i], B = R[i + 1]; T.push(...A[j], ...B[j], ...B[k], ...A[j], ...B[k], ...A[k]); } return new Float32Array(T); };
for (const [n, a] of [['Brett', [1800, 230, 180, 15]], ['Pfeil', [2000, 280, 170, 370]]]) { let m; try { m = vermesse(stlFluegel(...a)); } catch (x) { p('STL ' + n, false, x.message); continue; } p('STL ' + n, !m.leit && m.o.rw == null && ['span', 'cr', 'ct', 'xt'].every((k, i) => Math.abs(m.o[k] - a[i]) < 3), `Spannweite ${m.o.span}, Tiefe ${m.o.cr} und ${m.o.ct}, Pfeilung ${m.o.xt} mm`); }
console.log(fehler ? fehler + ' Fehler' : 'Alles in Ordnung'); process.exit(fehler ? 1 : 0);
