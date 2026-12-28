// Prüft den Rechenkern ohne Browser. Aufruf: node pruefung/pruefen.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
for (const f of ['daten.js', 'polar.js', 'engine.js', 'model.js']) vm.runInThisContext(readFileSync(new URL('../quellen/' + f, import.meta.url), 'utf8').replace(/^(const|let) /gm, 'var '), { filename: f });
let fehler = 0; const p = (name, ok, ist) => { console.log(ok ? 'ok    ' : 'FEHLER', name, ist); if (!ok) fehler++; };
// 1. Jeder Modelltyp ergibt ein stabiles, flugfähiges Modell
for (const typ of Object.keys(VORLAGEN)) { const z = { typ, over: {} }, F = baueFlugzeug(ableiten(z)), c = F.clmax(0, F.W); p(typ, F.np > F.cg && c.v > 2 && c.v < 25, `Schwerpunkt ${(F.cg * 1e3).toFixed(0)} mm, Neutralpunkt ${(F.np * 1e3).toFixed(0)} mm, fliegt ab ${(c.v * 3.6).toFixed(0)} km/h`); }
// 2. Einfacher Rechteck-Trainer gegen gespeicherte FLZ-Vortex-Werte (Anstellwinkel 0°, Vergleichsmodus)
RECHNE.flz = true;
const over = { span: 2000, m: 2900, cr: 300, ct: 300, xt: 0, inc: 0, twist: 0, vform: 0, tb: 620, tcr: 200, tct: 200, txt: 0, lh: 1000, zh: 0, inch: 0, T: 0, cg: 114.8, klappe: 0, ck: 0 };
const F = baueFlugzeug(ableiten({ typ: 'trainer', over, prof: 'clarky' })), a = F.trimm(0), b = F.trimm(1), cl = -a.de / (b.de - a.de), v = Math.sqrt(2 * F.W / (RHO * F.Sw * cl));
p('FLZ-Vergleich Geschwindigkeit', Math.abs(v / 17.33 - 1) < .05, `${v.toFixed(2)} m/s, FLZ 17,33 m/s`);
p('FLZ-Vergleich Stabilitätsmaß', Math.abs((F.np - F.cg) / F.mac * 100 - 15.7) < 2, `${((F.np - F.cg) / F.mac * 100).toFixed(1)} %, FLZ 15,7 %`);
console.log(fehler ? fehler + ' Fehler' : 'Alles in Ordnung'); process.exit(fehler ? 1 : 0);
