// ===== Vorlagen und abgeleitete Daten =====
// Längen in mm, Winkel in Grad, Masse und Schub in g. Alle Längen wachsen mit der Spannweite mit.
const BASIS = { ck: 0, kpos: 50, xk: 0, inc: 1, twist: -1, vform: 1, klappe: 0, flA: 10, flB: 55, flE: 25, klL: 35, zh: 20, inch: 0, tE: 35, gn: 0, gl: 0, gw: 0, gv: 0, bi: 0, b2: 90, c2: 95, gap: 0, stag: 0, dek: 0, rb: 0, rbf: 0, stab: 10, sfin: 9, zellen: 3, fw: 1, start: 'boden', ttail: 0, nur: 0, eA: 45, eB: 97, eE: 22, twn: 1, fin: 1 };
const VORLAGEN = {
  trainer: { n: 'Trainer', t: 'Hochdecker, gutmütig', span: 1400, m: 1500, T: 1700, vs: 75, mah: 2600, vr: 50, prof: 'clarky', cr: 225, ct: 215, xt: 5, vform: 3, twist: -1, inc: 2, tb: 480, tcr: 160, tct: 130, txt: 20, lh: 700, zh: -40, rl: 1080, rn: 270, rw: 105, rh: 125, stab: 13 },
  kunst: { n: 'Kunstflug', t: 'klassisch, neutral', span: 1500, m: 2300, T: 4200, vs: 130, mah: 3300, zellen: 6, vr: 95, prof: 'sym12', cr: 310, ct: 190, xt: 60, vform: 0, twist: 0, inc: 0, tb: 610, tcr: 200, tct: 130, txt: 45, lh: 860, zh: 0, tE: 45, rl: 1480, rn: 390, rw: 130, rh: 170, stab: 6, sfin: 11 },
  k3d: { n: '3D-Kunstflug', t: 'leicht, riesige Ruder', span: 1400, m: 1750, T: 3600, vs: 85, mah: 2600, zellen: 6, vr: 60, prof: 'sym15', cr: 420, ct: 235, xt: 90, vform: 0, twist: 0, inc: 0, tb: 640, tcr: 230, tct: 170, txt: 40, lh: 800, zh: 0, tE: 55, rl: 1420, rn: 330, rw: 125, rh: 180, stab: 3, sfin: 14 },
  doppel: { n: 'Doppeldecker', t: 'zwei Flächen, viel Auftrieb', span: 1200, m: 2200, T: 3400, vs: 80, mah: 3300, zellen: 4, vr: 65, prof: 'n2412', cr: 200, ct: 200, xt: 0, vform: 1.5, twist: 0, inc: 0, tb: 440, tcr: 170, tct: 130, txt: 30, lh: 690, zh: -60, tE: 45, rl: 1050, rn: 260, rw: 125, rh: 155, bi: 1, gap: 210, stag: 50, dek: 0, stab: 9 },
  combat: { n: 'Aircombat', t: 'WW II, 1:12, 0,85 bis 1,4 m', span: 1000, m: 950, T: 1500, vs: 165, mah: 2200, zellen: 3, vr: 105, prof: 'db:naca/NACA2410', cr: 215, ct: 115, xt: 35, vform: 3, twist: -1.5, inc: .5, tb: 380, tcr: 120, tct: 70, txt: 25, lh: 520, zh: 25, tE: 38, rl: 830, rn: 200, rw: 85, rh: 105, stab: 8, sfin: 8, fw: 0, start: 'hand' },
  warbird: { n: 'Warbird', t: 'Tiefdecker, Propeller', span: 1400, m: 2200, T: 3000, vs: 105, mah: 3700, zellen: 4, vr: 80, prof: 'n2412', cr: 290, ct: 145, xt: 50, vform: 4, twist: -2, inc: 1, klappe: 1, flA: 12, flB: 55, flE: 22, tb: 500, tcr: 160, tct: 90, txt: 35, lh: 740, zh: 50, rl: 1200, rn: 300, rw: 130, rh: 170, fw: 2, sfin: 8 },
  jet: { n: 'Impeller-Jet', t: 'Pfeilflügel, ein Impeller', span: 1000, m: 2000, T: 2400, vs: 270, mah: 4000, zellen: 6, vr: 110, prof: 'db:naca/NACA2410', cr: 330, ct: 140, xt: 210, vform: 0, twist: -2, inc: .5, klappe: 1, flA: 15, flB: 55, flE: 22, tb: 440, tcr: 170, tct: 90, txt: 100, lh: 640, zh: 20, tE: 100, rl: 1250, rn: 440, rw: 120, rh: 140, fw: 2, sfin: 12, stab: 9 },
  f3k: { n: 'Wurfgleiter F3K', t: 'Schleuderstart, 1,5 m', span: 1500, m: 250, T: 0, vs: 60, mah: 300, zellen: 1, vr: 30, prof: 'db:naca/NACA2406', cr: 175, ck: 160, kpos: 55, ct: 90, xk: 6, xt: 40, vform: 6, twist: 0, inc: 1, klappe: 1, flA: 3, flB: 92, flE: 25, klL: 40, tb: 330, tcr: 75, tct: 45, txt: 12, lh: 680, zh: 10, tE: 40, rl: 1050, rn: 250, rw: 30, rh: 35, stab: 7, sfin: 7, fw: 0, start: 'dlg' },
  f3l: { n: 'RES F3L', t: 'Holz, 2 m, Zweiachs', span: 2000, m: 480, T: 0, vs: 60, mah: 500, zellen: 2, vr: 30, prof: 'db:naca/n9', cr: 195, ck: 185, kpos: 55, ct: 110, xk: 5, xt: 35, vform: 6, twist: 0, inc: 1.5, tb: 480, tcr: 95, tct: 75, txt: 10, lh: 780, zh: 15, tE: 35, rl: 1180, rn: 300, rw: 40, rh: 48, stab: 10, sfin: 8, fw: 0, start: 'gummi' },
  f3j: { n: 'Thermik F3J', t: 'Winde, um 3,7 m', span: 3700, m: 2200, T: 0, vs: 60, mah: 2000, zellen: 2, vr: 40, prof: 'db:naca/n9', cr: 240, ck: 215, kpos: 55, ct: 105, xk: 8, xt: 55, vform: 4, twist: -.5, inc: 1.5, klappe: 1, flA: 2, flB: 58, flE: 23, klL: 50, tb: 640, tcr: 115, tct: 70, txt: 18, lh: 1130, zh: 20, tE: 35, rl: 1750, rn: 480, rw: 55, rh: 62, stab: 8, sfin: 7, fw: 0, start: 'winde' },
  f5j: { n: 'Elektro-Thermik F5J', t: '30 s Motor, bis 4 m', span: 3800, m: 1450, T: 1900, vs: 65, mah: 900, zellen: 3, vr: 35, prof: 'db:naca/n9', cr: 240, ck: 220, kpos: 55, ct: 105, xk: 7, xt: 55, vform: 4, twist: 0, inc: 1.5, klappe: 1, flA: 2, flB: 58, flE: 23, klL: 50, tb: 660, tcr: 115, tct: 65, txt: 20, lh: 1150, zh: 20, tE: 35, rl: 1750, rn: 480, rw: 48, rh: 55, stab: 8, sfin: 7, fw: 0, start: 'hand' },
  f3f: { n: 'Hang F3F und F3B', t: 'schnell, um 3 m', span: 3000, m: 2400, T: 0, vs: 60, mah: 2000, zellen: 2, vr: 80, prof: 'db:naca/NACA2408', cr: 245, ck: 215, kpos: 50, ct: 105, xk: 10, xt: 60, vform: 2.5, twist: -.5, inc: 0, klappe: 1, flA: 2, flB: 58, flE: 23, klL: 55, tb: 560, tcr: 115, tct: 70, txt: 25, lh: 1000, zh: 40, tE: 30, rl: 1500, rn: 430, rw: 52, rh: 62, stab: 6, sfin: 6, fw: 0, start: 'hang' },
  f5b: { n: 'Hotliner F5B', t: 'extrem steil, um 1,9 m', span: 1900, m: 1650, T: 6500, vs: 210, mah: 1800, zellen: 10, vr: 120, prof: 'db:naca/NACA1408', cr: 185, ck: 165, kpos: 50, ct: 95, xk: 8, xt: 45, vform: 2, twist: -.5, inc: 0, klappe: 1, flA: 3, flB: 58, flE: 22, klL: 50, tb: 420, tcr: 95, tct: 60, txt: 18, lh: 690, zh: 30, tE: 30, rl: 1050, rn: 330, rw: 48, rh: 52, stab: 7, sfin: 7, fw: 0, start: 'hand' },
  scale: { n: 'Großsegler', t: 'vorbildähnlich, 4 m', span: 4000, m: 5500, T: 0, vs: 60, mah: 4000, zellen: 2, vr: 55, prof: 'usa35b', cr: 240, ck: 205, kpos: 55, ct: 90, xk: 6, xt: 40, vform: 3, twist: -1.5, inc: 2, klappe: 1, flA: 4, flB: 55, flE: 20, klL: 40, tb: 660, tcr: 130, tct: 75, txt: 25, lh: 1100, zh: 220, tE: 30, rl: 1780, rn: 440, rw: 150, rh: 195, stab: 12, sfin: 8, fw: 2, start: 'schlepp', ttail: 1 },
  segler: { n: 'Elektrosegler', t: 'Allround, 2,6 m', span: 2600, m: 1700, T: 1500, vs: 70, mah: 2200, vr: 40, prof: 'clarky', cr: 215, ck: 190, kpos: 55, ct: 110, xk: 8, xt: 45, vform: 3, twist: -.5, inc: 1.5, klappe: 1, flA: 4, flB: 55, flE: 23, klL: 45, tb: 480, tcr: 105, tct: 70, txt: 20, lh: 890, zh: 130, tE: 30, rl: 1330, rn: 340, rw: 58, rh: 65, stab: 10, sfin: 6, fw: 0, start: 'hand', ttail: 1 },
  pfeil: { n: 'Pfeil-Nurflügel', t: 'Elektro, Winglets, 2 m', nur: 1, fin: 2, span: 2000, m: 1350, T: 1500, vs: 75, mah: 2200, zellen: 3, vr: 50, prof: 'db:naca/naca23110f', cr: 280, ct: 170, xt: 370, vform: 1, twist: -4, inc: 3.7, eA: 45, eB: 97, eE: 22, rl: 620, rn: 190, rw: 75, rh: 85, stab: 6, sfin: 9, fw: 0, start: 'hand' },
  brett: { n: 'Brett-Nurflügel', t: 'ohne Pfeilung, 1,8 m', nur: 1, fin: 1, span: 1800, m: 850, T: 0, vs: 60, mah: 1000, zellen: 2, vr: 40, prof: 'db:m/M5', cr: 260, ct: 205, xt: 12, vform: 2, twist: 0, inc: 2.9, eA: 25, eB: 97, eE: 22, rl: 640, rn: 230, rw: 55, rh: 65, stab: 4, sfin: 9, fw: 0, start: 'hang' },
  horten: { n: 'Horten', t: 'Auftriebsglocke, 3 m', nur: 1, fin: 0, span: 3000, m: 2300, T: 0, vs: 60, mah: 2000, zellen: 2, vr: 45, prof: 'db:naca/naca23112f', cr: 430, ct: 110, xt: 560, vform: 3, twist: -6.1, twn: 2.25, inc: 3.6, eA: 55, eB: 98, eE: 25, rl: 520, rn: 60, rw: 170, rh: 90, stab: 6, sfin: 0, fw: 0, start: 'hang' },

  ar234: { n: 'Arado Ar 234', t: 'zwei Impeller, 1,8 m', span: 1796, m: 5000, T: 5000, vs: 288, mah: 8000, zellen: 6, vr: 130, prof: 'n2412', cr: 329, ck: 223, kpos: 56.4, ct: 93, xk: 64, xt: 133, vform: 1.1, twist: -3, twk: -1.15, inc: .3, klappe: 1, flA: 11, flB: 62, flE: 22, klL: 40, tb: 641, tcr: 142, tct: 60, txt: 65, lh: 840, zh: 55, inch: 0, tE: 35, rl: 1515, rn: 527, rw: 182, rh: 190, gn: 2, gl: 480, gw: 119, gv: 117, fw: 2, sfin: 8, stab: 10 },
  me262: { n: 'Me 262', t: 'zwei Impeller, 1,2 m', span: 1200, m: 1900, T: 1900, vs: 250, mah: 4000, zellen: 4, vr: 100, prof: 'n2412', cr: 278, ck: 189, kpos: 46, ct: 129, xk: 51, xt: 143, vform: 1.2, twist: -1.5, inc: .5, klappe: 1, flA: 12, flB: 60, flE: 22, tb: 360, tcr: 110, tct: 60, txt: 40, lh: 560, zh: 70, rl: 1005, rn: 350, rw: 110, rh: 120, gn: 2, gl: 360, gw: 72, gv: 80, fw: 0, start: 'flitsche', sfin: 8, stab: 10 }
};
const GRUPPEN = [['Motorflug', ['trainer', 'kunst', 'k3d', 'doppel', 'warbird', 'combat', 'jet']], ['Segelflug', ['f3k', 'f3l', 'f3j', 'f5j', 'f3f', 'f5b', 'scale', 'segler']], ['Nurflügel', ['pfeil', 'brett', 'horten']], ['Beispielrechnungen', ['ar234', 'me262']]];
const SEGEL = GRUPPEN[1][1];
// Klassenregeln: FAI Sporting Code (F3 Ausgabe 2026, F5J Ausgabe 2025, F5B laut FAI-Klassenseite).
// Belastung bezieht sich auf Fläche + Höhenleitwerk.
const REGELN = {
  f3k: { span: 1500, m: 600, z: 'Geworfen wird am Randbogen aus der Drehung. Danach zählt jede Sekunde in schwacher Luft.', w: 'geringes Gewicht, große Wurfhöhe, wenig Sinken' },
  f3l: { span: 2000, z: 'Gesteuert wird nur mit Seite, Höhe und Störklappe. Der Flügel ist überwiegend aus Holz gebaut. Gestartet wird am Gummiseil: 15 m Gummi und 100 m Leine.', w: 'wenig Sinken, gutmütiges Kreisen, genug V-Form' },
  f3j: { A: 150, m: 5000, lmin: 20, lmax: 75, z: 'Start an Handleine oder Winde, danach möglichst lange fliegen und genau landen.', w: 'hohe Festigkeit im Start, wenig Sinken, gute Landeklappen' },
  f5j: { span: 4000, A: 150, m: 5000, lmin: 12, lmax: 75, z: 'Der Motor läuft einmal, höchstens 30 Sekunden. Je niedriger die Ausgangshöhe, desto besser die Wertung.', w: 'sehr leicht, wenig Sinken' },
  f3f: { A: 150, m: 5000, lmax: 75, z: 'F3F: zehn Strecken am Hang auf Zeit, Start aus der Hand. F3B: Dauer, Strecke und Speed, Start an der Winde. Gewicht wird mit Ballast an den Wind angepasst.', w: 'wenig Widerstand bei hoher Fahrt, hohe Festigkeit in der Wende' },
  f5b: { Amin: 26.66, zellen: 10, z: 'Kurze, sehr steile Steigflüge und schnelle Strecken, dazu Dauerflug und Landung.', w: 'hoher Schub, wenig Widerstand, hohe Festigkeit' },
  scale: { z: 'Hier gibt es keine einheitliche Klassenregel. Gestartet wird meist im Flugzeugschlepp oder am Hang.', w: 'Schränkung gegen Abkippen, stabile Bremsklappen, Festigkeit bei hohem Gewicht' },
  segler: { z: 'Keine Wettbewerbsklasse, sondern der übliche Freizeitsegler mit Klapppropeller.', w: 'gutmütig, vielseitig' }
};
const RECHNE = { flz: false }; // true: Annahmen wie in FLZ Vortex (nur Flächen, Leitwerk und Ruder voll wirksam), nur zum Vergleichen
const LAENGEN = ['cr', 'ck', 'ct', 'xk', 'xt', 'tb', 'tcr', 'tct', 'txt', 'lh', 'zh', 'rl', 'rn', 'rw', 'rh', 'gl', 'gw', 'gv', 'gap', 'stag'];
// Bekannte Profile aus der Sammlung; alle übrigen über die Suche
const BEKANNT = { sym12: ['naca/naca0012', 'NACA 0012, symmetrisch'], sym9: ['naca/naca0009', 'NACA 0009, symmetrisch'], sym15: ['naca/naca0015', 'NACA 0015, symmetrisch dick'], n2412: [null, 'NACA 2412'], clarky: ['clark/clarky', 'Clark Y'], usa35b: ['usa/USA35B', 'USA 35 B, Segler'], goe387: ['goe/GOE387', 'Göttingen 387, dick'], n22: ['naca/n22', 'Navy N-22'], m6: ['m/m6', 'NACA M-6, Nurflügel'] };
const DBI = (() => { const b = atob(DBK), n = b.length / 2, a = new Int16Array(n); for (let i = 0; i < n; i++) a[i] = b.charCodeAt(2 * i) | b.charCodeAt(2 * i + 1) << 8; return a; })();
const dbK = i => Array.from(DBI.subarray(i * 18, i * 18 + 18), v => v / 8192);
const schoen = n => DBS[DBN.indexOf(n)] || n;
function naca4(m, p, t) { const P = [], U = []; for (let i = 0; i <= 60; i++) { const x = .5 * (1 - Math.cos(Math.PI * i / 60)), y = 5 * t * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4), c = !p ? 0 : x < p ? m / p / p * (2 * p * x - x * x) : m / (1 - p) ** 2 * (1 - 2 * p + 2 * p * x - x * x), s = !p ? 0 : x < p ? 2 * m / p / p * (p - x) : 2 * m / (1 - p) ** 2 * (p - x), h = Math.atan(s); P.push([x - y * Math.sin(h), c + y * Math.cos(h)]); U.push([x + y * Math.sin(h), c - y * Math.cos(h)]); } return P.reverse().concat(U.slice(1)); }
const PC = { x: new Map(), n: new Map() }; let PCACHE = PC[KERN] || PC.x; // je Rechenweg eigene Profilwerte
function profilVon(key) { // Kurzname oder 'db:ordner/name'
  if (PCACHE.has(key)) return PCACHE.get(key); let p = null; const b = BEKANNT[key];
  if (b && !b[0]) p = polare(b[1], punkteZuKulfan(naca4(.02, .4, .12))); else { const n = b ? b[0] : key.startsWith('db:') ? key.slice(3) : null, i = n ? DBN.findIndex(q => q.toLowerCase() === n.toLowerCase()) : -1; if (i >= 0) p = polare(b ? b[1] : schoen(DBN[i]), dbK(i)); }
  const q = /^naca:(\d)(\d)(\d\d)$/.exec(key); if (q) p = polare('NACA ' + key.slice(5), punkteZuKulfan(naca4(+q[1] / 100, +q[2] / 10, +q[3] / 100)));
  if (p) PCACHE.set(key, p); return p;
}
const PROFILE = { get sym9() { return profilVon('sym9'); } };
const rund = (x, s) => Math.round(x / s) * s;

// Zustand z: {typ, over:{}, prof, eigen:{name,...}}; wert() liefert Vorschlag oder eigene Eingabe
function wert(z, k) {
  if (z.over[k] != null) return z.over[k];
  const v = { ...BASIS, ...VORLAGEN[z.typ] };
  if (k === 'span') return v.span;
  const f = wert(z, 'span') / v.span;
  if (LAENGEN.includes(k)) return Math.round(v[k] * f * 10) / 10;
  if (k === 'm') return rund(v.m * f ** 2.7, v.m * f ** 2.7 < 1000 ? 10 : 50);
  if (k === 'T') return rund(v.T / v.m * wert(z, 'm'), 50);
  if (k === 'mah') return Math.max(300, rund(v.mah * f ** 2.5, 100));
  if (k === 'vr') return rund(v.vr * Math.sqrt(f), 5);
  if (k === 'cg' || k === 'twk' && v.twk == null) return null;
  return v[k];
}
function profilAus(key, eigen) { if (key === 'eigen' && eigen) { const k = 'eigen' + eigen.k.join(); if (!PCACHE.has(k)) PCACHE.set(k, polare(eigen.n, eigen.k)); return PCACHE.get(k); } return key ? profilVon(key) : null; }
function profil(z) { return profilAus(z.prof || wert(z, 'prof'), z.eigen) || profilVon('n2412'); }
// Trennstellen zwischen Mitte und Randbogen, je Seite: [{y, c, x, tw, p, e}] in mm und Grad.
// tw leer = Schränkung gleichmäßig zwischen den Nachbarn, p leer = Profil geht gleichmäßig über.
// Ohne eigene Liste gilt der Knick aus der Vorlage.
function stationen(z) {
  if (Array.isArray(z.over.seg)) return z.over.seg;
  return wert(z, 'ck') > 0 ? [{ y: Math.round(wert(z, 'span') / 2 * wert(z, 'kpos')) / 100, c: wert(z, 'ck'), x: wert(z, 'xk'), tw: wert(z, 'twk') ?? null, p: null, e: null }] : [];
}
const randbogen = z => wert(z, 'rbf') && !(wert(z, 'nur') && wert(z, 'fin') === 2) ? Math.max(0, Math.min(wert(z, 'rb'), wert(z, 'span') / 2 * .4)) : 0; // mm je Seite
const geradeBis = z => wert(z, 'span') / 2 - randbogen(z); // Ende des gerade geschnittenen Flügels, mm ab Mitte
const gueltig = z => stationen(z).map((s, i) => ({ ...s, i })).filter(s => s.y > 2 && s.y < geradeBis(z) - 2 && s.c > 0).sort((a, b) => a.y - b.y); // außerhalb liegende zählen nicht

function ableiten(z, extra = {}) {
  const w = k => extra[k] != null ? extra[k] : wert(z, k), mm = k => w(k) / 1000, h = mm('span') / 2, rad = Math.PI / 180;
  const cr = mm('cr'), ct = mm('ct'), tv = Math.tan(w('vform') * rad), secs = [{ y: 0, x: 0, z: 0, c: cr, inc: w('inc') * rad }];
  const hg = h - randbogen(z) / 1000, st = gueltig(z), tws = w('twist');
  { const fest = [{ y: 0, t: 0 }, ...st.filter(s => s.tw != null).map(s => ({ y: s.y / 1000, t: s.tw })), { y: hg, t: tws }];
    for (const s of st) { const y = s.y / 1000; let i = 0; while (i < fest.length - 2 && y > fest[i + 1].y) i++; const a = fest[i], b = fest[i + 1]; secs.push({ y, x: s.x / 1000, z: y * tv, c: s.c / 1000, inc: (w('inc') + (s.tw ?? a.t + (b.t - a.t) * (y - a.y) / (b.y - a.y))) * rad }); } }
  secs.push({ y: hg, x: mm('xt'), z: hg * tv, c: ct, inc: (w('inc') + tws) * rad });
  // Schränkungsverlauf y^n (Horten): viele Schnitte, damit die Krümmung der Schränkung erhalten bleibt
  if (w('nur') && w('twn') > 1) { const g = [...secs], s = []; for (let i = 0; i <= 14; i++) { const y = hg * i / 14, q = lerpSec(g, y); q.inc = (w('inc') + w('twist') * (i / 14) ** w('twn')) * rad; s.push(q); } secs.splice(0, secs.length, ...s); }
  // Elliptischer Randbogen: Nase und Endleiste laufen als Viertelellipsen aus
  if (hg < h - 1e-6) { const a = secs.at(-1); for (const u of [.3, .55, .73, .86, .94, .985, 1]) { const f = Math.max(.08, Math.sqrt(1 - u * u)), y = hg + (h - hg) * u; secs.push({ y, x: a.x + a.c * (1 - f) / 2, z: y * tv, c: a.c * f, inc: a.inc, bogen: 1 }); } }
  // Profile von innen nach außen. Beim Rechnen eines Vorschlags wird nur das Profil an der gewählten Stelle getauscht.
  const po = z.pos || 0, stp = st.map(s => ({ y: s.y / 1000, p: extra.prof && po === s.i + 1 ? extra.prof : profilAus(s.p, s.e) })).filter(s => s.p), pa = extra.prof && po === -1 ? extra.prof : profilAus(z.over.profA, z.over.eigenA), p0 = extra.prof && !po ? extra.prof : profil(z);
  const profs = [{ y: 0, p: p0 }, ...stp, { y: hg, p: pa || (stp.length ? stp.at(-1).p : p0) }];
  let wing2 = null;
  if (w('bi') && !w('nur')) { const s = w('b2') / 100, q = w('c2') / 100; wing2 = { secs: secs.map(a => ({ y: a.y * s, x: a.x * q + mm('stag'), z: a.z * s - mm('gap'), c: a.c * q, inc: a.inc + w('dek') * rad })) }; }
  const th = mm('tb') / 2, ti = w('inch') * rad, koerper = [{ n: 1, l: mm('rl'), w: mm('rw'), h: mm('rh'), vorn: mm('rn') }];
  if (w('gn')) koerper.push({ n: w('gn'), l: mm('gl'), w: mm('gw'), h: mm('gw'), vorn: mm('gv') });
  const fw = +w('fw'), T0 = w('T') / 1000 * 9.81, vs = w('vs') / 3.6;
  let A = 0; for (let i = 0; i < secs.length - 1; i++) A += (secs[i + 1].y - secs[i].y) * (secs[i].c + secs[i + 1].c);
  // Zwei Seitenflossen außen (Winglets): zusammen so groß wie das eingegebene Seitenleitwerk
  let winglet = null; if (w('nur') && w('fin') === 2 && w('sfin') > 0) { const a = secs.at(-1), H = A * w('sfin') / 200 / (.675 * ct); winglet = [{ y: h, x: a.x + .15 * ct, z: a.z, c: .85 * ct, inc: 0 }, { y: h, x: a.x + .15 * ct + .45 * H, z: a.z + H, c: .5 * ct, inc: 0 }]; }
  return {
    flz: RECHNE.flz, vr: w('vr') / 3.6, winglet, b: 2 * h, cr, hg, prof: p0, profs, wing: { secs, flap: w('klappe') && !w('nur') ? { a: w('flA') / 100, b: Math.min(w('flB') / 100, hg / h), E: w('flE') / 100 } : null }, wing2,
    elevon: w('nur') ? { a: w('eA') / 100, b: Math.min(w('eB') / 100, hg / h), E: w('eE') / 100 } : null,
    tail: w('nur') ? null : { E: Math.min(1, w('tE') / 100), eta: RECHNE.flz ? 1 : w('ttail') ? .97 : .9, secs: [{ y: 0, x: mm('lh'), z: mm('zh'), c: mm('tcr'), inc: ti }, { y: th, x: mm('lh') + mm('txt'), z: mm('zh'), c: mm('tct'), inc: ti }] },
    koerper, Sfin: A * w('sfin') / 100, m: w('m') / 1000, stab: w('stab') / 100, cg: w('cg') == null ? null : w('cg') / 1000,
    T0, vs, P0: .5 * T0 * vs / .55, Wh: w('mah') / 1000 * w('zellen') * 3.7, fahrwerk: fw === 1, cdFw: fw && !RECHNE.flz ? .01 : 0, cdExtra: w('bi') && !RECHNE.flz ? .009 : 0
  };
}

// ===== Eigenes Profil aus Koordinaten =====
function leseDat(text, datei) {
  const z = text.split(/\r?\n/), pts = []; let name = '';
  z.forEach((l, i) => { const p = l.trim().replace(/,/g, '.').split(/[\s;]+/).map(Number); if (p.length === 2 && p.every(isFinite) && Math.abs(p[0]) <= 101 && Math.abs(p[1]) <= 101) pts.push(p); else if (!name && l.trim()) name = l.trim().slice(0, 40); });
  while (pts.length && pts[0][0] > 1.5 && pts[0][1] > 1.5 && pts[0][0] % 1 === 0) pts.shift(); // Lednicer-Kopf (Punktzahlen)
  if (pts.length < 12) throw new Error('In der Datei stehen keine lesbaren Profilpunkte.');
  // Lednicer-Format: zwei Läufe, beide von der Nase aus -> ersten umdrehen
  let sp = -1; for (let i = 2; i < pts.length - 2; i++) if (pts[i][0] < pts[i - 1][0] - .5 * Math.max(...pts.map(p => p[0]))) sp = i;
  const P = sp > 0 && pts[0][0] < .1 * Math.max(...pts.map(p => p[0])) ? pts.slice(0, sp).reverse().concat(pts.slice(sp)) : pts;
  return { n: name || datei.replace(/\.\w+$/, ''), k: punkteZuKulfan(P) };
}

// ===== 3D-Modell (STL) vermessen =====
function leseSTL(buf) {
  const dv = new DataView(buf), n = buf.byteLength >= 84 ? dv.getUint32(80, true) : 0;
  if (n && buf.byteLength >= 84 + n * 50 && buf.byteLength < 84 + n * 50 + 512) {
    const T = new Float32Array(n * 9); for (let i = 0; i < n; i++) for (let j = 0; j < 9; j++) T[i * 9 + j] = dv.getFloat32(84 + i * 50 + 12 + j * 4, true); return T;
  }
  const t = new TextDecoder().decode(buf), a = [], re = /vertex\s+(\S+)\s+(\S+)\s+(\S+)/g; let m; while (m = re.exec(t)) a.push(+m[1], +m[2], +m[3]);
  if (a.length < 90) throw new Error('Das ist keine lesbare STL-Datei.'); return new Float32Array(a);
}
function vermesse(T, opt = {}) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < T.length; i++) { const k = i % 3; if (T[i] < lo[k]) lo[k] = T[i]; if (T[i] > hi[k]) hi[k] = T[i]; }
  const ext = k => hi[k] - lo[k];
  // Spannweitenachse: um ihre Mitte spiegelsymmetrisch. Gewichtete Dreiecksschwerpunkte vergleichen.
  const schief = k => { const mid = (lo[k] + hi[k]) / 2; let s = 0, g = 0; const o = [0, 1, 2].filter(q => q !== k), H = new Map(); for (let i = 0; i < T.length; i += 9) { const p = [0, 1, 2].map(q => (T[i + q] + T[i + 3 + q] + T[i + 6 + q]) / 3), u = [0, 1, 2].map(q => T[i + 3 + q] - T[i + q]), v = [0, 1, 2].map(q => T[i + 6 + q] - T[i + q]); const A = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]); const key = Math.floor((p[o[0]] - lo[o[0]]) / ext(o[0]) * 11.99) + '|' + Math.floor(Math.abs(p[k] - mid) / ext(k) * 11.99); H.set(key, (H.get(key) || 0) + Math.sign(p[k] - mid) * A); g += A; } H.forEach(v => s += Math.abs(v)); return s / g; };
  let ay = opt.ay, az = opt.az;
  if (ay == null) { const s = [0, 1, 2].map(schief); az = [0, 1, 2].reduce((a, k) => ext(k) < ext(a) ? k : a, 0); const r = [0, 1, 2].filter(k => k !== az); ay = s[r[0]] < s[r[1]] ? r[0] : r[1]; }
  const ax = 3 - ay - az, ym = (lo[ay] + hi[ay]) / 2, b = ext(ay), L = ext(ax);
  const schnitt = y => {
    const S = []; const Y = ym + y;
    for (let i = 0; i < T.length; i += 9) {
      const a = T[i + ay] - Y, c = T[i + 3 + ay] - Y, e = T[i + 6 + ay] - Y; if ((a > 0) === (c > 0) && (c > 0) === (e > 0)) continue;
      const P = []; for (const [p, q, u, v] of [[0, 3, a, c], [3, 6, c, e], [6, 0, e, a]]) if ((u > 0) !== (v > 0)) { const t = u / (u - v); P.push([T[i + p + ax] + t * (T[i + q + ax] - T[i + p + ax]), T[i + p + az] + t * (T[i + q + az] - T[i + p + az])]); }
      if (P.length === 2) S.push(P);
    }
    S.sort((p, q) => Math.min(p[0][0], p[1][0]) - Math.min(q[0][0], q[1][0])); const C = [];
    for (const s of S) { const a = Math.min(s[0][0], s[1][0]), e = Math.max(s[0][0], s[1][0]), l = C.at(-1); if (l && a < l.x1 + .004 * L) { l.x1 = Math.max(l.x1, e); l.s.push(s); } else C.push({ x0: a, x1: e, s: [s] }); }
    return C.filter(c => c.x1 - c.x0 > .01 * L).map(c => { let z0 = 1e9, z1 = -1e9; c.s.forEach(s => s.forEach(p => { z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); })); return { ...c, y, c: c.x1 - c.x0, z0, z1, d: (z1 - z0) / (c.x1 - c.x0) }; });
  };
  const kurz = L < .4 * b, N = 60, alle = []; for (let i = 0; i < N; i++) alle.push(schnitt(b / 2 * (i + .5) / N * .995));
  // Tragfläche von außen nach innen verfolgen
  let ref = null; const W = [], R = [];
  for (let i = N - 2; i >= 0; i--) {
    const c = alle[i]; let best = null;
    c.forEach(k => { if (ref && (k.x1 < ref.x0 || k.x0 > ref.x1)) return; if (!best || k.c > best.c) best = k; });
    if (!best) continue;
    if (best.d < .2 && best.c < (kurz ? 1.01 : .7) * L && (!ref || best.c < 1.35 * ref.c)) { W.push(best); ref = best; }
    c.forEach(k => { if (k !== best && k.d < .2 && k.y < .4 * b) R.push(k); });
  }
  if (W.length < 6) throw new Error('Keine durchgehende Tragfläche gefunden. Bitte das Modell mit Fläche in einem Stück exportieren.');
  W.reverse(); R.reverse();
  // Flugrichtung: dicke Seite des Profils ist vorn
  const m = W[Math.floor(W.length * .5)]; let zl = 0, zr = 0;
  const hoehe = x => { let u = -1e9, l = 1e9; m.s.forEach(([a, e]) => { if ((a[0] - x) * (e[0] - x) <= 0 && a[0] !== e[0]) { const z = a[1] + (e[1] - a[1]) * (x - a[0]) / (e[0] - a[0]); u = Math.max(u, z); l = Math.min(l, z); } }); return u > l ? u - l : 0; };
  [.1, .15, .2, .25, .3].forEach(f => { zl += hoehe(m.x0 + f * m.c); zr += hoehe(m.x1 - f * m.c); });
  const dir = zl >= zr ? 1 : -1, up = opt.kopf ? -1 : 1;
  const messen = k => {
    const segs = k.s.map(s => s.map(p => [dir * p[0], up * p[1]])); let le = [1e9, 0], x1 = -1e9; segs.forEach(s => s.forEach(p => { if (p[0] < le[0]) le = p; if (p[0] > x1) x1 = p[0]; }));
    let a = 1e9, e = -1e9; segs.forEach(s => s.forEach(p => { if (p[0] > x1 - .002 * k.c) { a = Math.min(a, p[1]); e = Math.max(e, p[1]); } })); const te = [x1, (a + e) / 2];
    return { y: k.y, x: le[0], z: le[1], c: k.c, inc: Math.atan2(le[1] - te[1], k.c) * 180 / Math.PI, segs, le, te };
  };
  const w = W.map(messen);
  const grad = (A, f) => { const n = A.length; let sy = 0, sv = 0, yy = 0, yv = 0; A.forEach(a => { sy += a.y; sv += f(a); yy += a.y * a.y; yv += a.y * f(a); }); const q = n * yy - sy * sy, s = q ? (n * yv - sy * sv) / q : 0, o = (sv - s * sy) / n; return y => o + s * y; };
  const h = b / 2, innen = w.filter(a => a.y < .93 * h); // Randbogen ausnehmen
  // bester Knick: kleinster Fehler zweier Geraden durch die Tiefe
  const fehler = (A, g) => A.reduce((s, a) => s + (g(a.y) - a.c) ** 2, 0); let k = null, eg = fehler(innen, grad(innen, a => a.c));
  for (let i = 4; i < innen.length - 4; i++) { const A = innen.slice(0, i), B = innen.slice(i), e = fehler(A, grad(A, a => a.c)) + fehler(B, grad(B, a => a.c)); if (!k || e < k.e) k = { e, i }; }
  const knick = k && k.e < .4 * eg && Math.sqrt(eg / innen.length) > .006 * innen[0].c, A = knick ? innen.slice(0, k.i) : innen, B = knick ? innen.slice(k.i) : innen;
  const f = (X, q, y) => grad(X, a => a[q])(y), yk = knick ? (A.at(-1).y + B[0].y) / 2 : 0, x0 = f(A, 'x', 0), z0 = f(A, 'z', 0), i0 = f(innen, 'inc', 0), r = v => Math.round(v * 10) / 10;
  const o = { span: r(b), cr: r(f(A, 'c', 0)), ct: r(f(B, 'c', h)), xt: r(f(B, 'x', h) - x0), ck: knick ? r((f(A, 'c', yk) + f(B, 'c', yk)) / 2) : 0, kpos: knick ? r(yk / h * 100) : 50, xk: knick ? r((f(A, 'x', yk) + f(B, 'x', yk)) / 2 - x0) : 0, inc: r(i0), twist: r(f(innen, 'inc', h) - i0), vform: r(Math.atan((f(innen, 'z', h) - z0) / h) * 180 / Math.PI) };
  const nase = dir > 0 ? lo[ax] : -hi[ax]; o.rl = r(L); o.rn = r(x0 - nase);
  // Höhenleitwerk: Schnitte, die nicht zur Fläche gehören; größte zusammenhängende Gruppe hinten
  const rr = R.map(messen).filter(a => a.x > x0 + .6 * o.cr); let leit = null;
  if (rr.length >= 3) { const yt = Math.max(...rr.map(a => a.y)) + b / 2 / N, rest = rr.filter(a => a.y < .93 * yt || rr.length < 6); const tx = f(rest, 'x', 0); leit = 1; Object.assign(o, { tb: r(2 * yt), tcr: r(f(rest, 'c', 0)), tct: r(Math.max(5, f(rest, 'c', yt))), lh: r(tx - x0), txt: r(f(rest, 'x', yt) - tx), zh: r(f(rest, 'z', 0) - z0), inch: r(f(rest, 'inc', 0)) }); }
  // Schränkung: innen konstant, außen linear bis zur Spitze
  { const ii = (X, q) => { const v = X.map(q).sort((a, b) => a - b); return v[v.length >> 1]; }, n = knick ? Math.max(3, k.i) : innen.length; const vorn = innen.slice(0, Math.max(3, Math.floor(innen.length * .15))), hint = innen.slice(Math.floor(innen.length * .6)); o.inc = r(ii(vorn, a => a.inc)); const g = grad(hint, a => a.inc); o.twist = r(g(h) - o.inc); if (knick) { const nah = innen.slice(Math.max(0, n - 3), n + 3); o.twk = r(ii(nah, a => a.inc) - o.inc); } }
  // Rumpfbreite: innere Schnitte, die viel höher sind als ein Profil oder länger als die Fläche
  let rw = 0; for (let i = 0; i < N; i++) { if (alle[i].some(c => c.c > .5 * L && !kurz || c.d > .22 && c.c > .3 * L)) rw = alle[i][0].y * 2 + b / N; else break; } if (rw) o.rw = r(rw);
  // Gondeln: dicke Schnitte zwischen brauchbaren Flächenschnitten
  { const gs = []; for (let i = 0; i < N; i++) { const y = alle[i][0]?.y; if (y == null || y < rw / 2 + b / N * 1.5 || y > .8 * h) continue; const c = alle[i].find(c => c.d > .17 && c.c > 1.1 * o.cr && c.c < .7 * L); if (c) gs.push(c); } if (gs.length >= 2) { const c = gs.reduce((a, c) => c.c > a.c ? c : a), vo = dir > 0 ? c.x0 : -c.x1; o.gn = 2; o.gl = r(c.c); o.gw = r(gs.at(-1).y - gs[0].y + b / N); o.gv = r(x0 - vo); } else o.gn = 0; }
  // Profil: Hüllkurve aus mehreren Schnitten, Ausreißer (Fugen, Spalte) über den Median entfernt
  const GX = Array.from({ length: 41 }, (_, i) => Math.min(.995, Math.max(.0015, .5 * (1 - Math.cos(Math.PI * i / 40))))), hu = [.3, .4, .5, .6, .7].map(q => { const a = innen[Math.floor(innen.length * q)], c = Math.hypot(a.te[0] - a.le[0], a.te[1] - a.le[1]), ux = (a.te[0] - a.le[0]) / c, uz = (a.te[1] - a.le[1]) / c, S = a.segs.map(s => s.map(p => [((p[0] - a.le[0]) * ux + (p[1] - a.le[1]) * uz) / c, ((p[1] - a.le[1]) * ux - (p[0] - a.le[0]) * uz) / c])); return GX.map(x => { let u = -9, l = 9; for (const [p, e] of S) if ((p[0] - x) * (e[0] - x) <= 0 && p[0] !== e[0]) { const z = p[1] + (e[1] - p[1]) * (x - p[0]) / (e[0] - p[0]); u = Math.max(u, z); l = Math.min(l, z); } return [u, l]; }); });
  const med = v => { v = v.filter(q => Math.abs(q) < 1).sort((a, b) => a - b); return v.length ? v[v.length >> 1] : null; }; let O = [[0, 0]], U = [[0, 0]]; GX.forEach((x, i) => { const u = med(hu.map(q => q[i][0])), l = med(hu.map(q => q[i][1])); if (u == null || u - l < .003 && x > .03 && x < .9) return; O.push([x, u]); U.push([x, l]); });
  let kk = kulfan(O, U); for (let t = 0; t < 2; t++) { O = O.filter(p => Math.abs(p[1] - formZ(kk, p[0], true)) < .006); U = U.filter(p => Math.abs(p[1] - formZ(kk, p[0], false)) < .006); if (O.length > 14 && U.length > 14) kk = kulfan(O, U); }
  const ge = geometrie(kk), p = { n: 'Profil aus dem 3D-Modell', k: kk, d: ge.d, w: ge.w };
  if (opt.roh) return innen.map(a => [a.y, a.x - x0, a.c, a.inc].map(v => +v.toFixed(2)));
  return { o, prof: p, leit, knick, dreiecke: T.length / 9, schnitte: w.length };
}


// ===== Anforderungen und Ziel je Modelltyp =====
// g: Gewichte der Bewertung (vs Mindestgeschwindigkeit, weich sanfter Abriss, vm Höchstgeschwindigkeit, e Gleitzahl, si Sinken, sch Widerstand bei Reiseflug, cm Moment, rue Rückenflug, wurf Widerstand beim Wurf)
// d, w: erlaubte Dicke und Wölbung in %. Erfahrungswerte, keine Norm.
const ZIEL = {
  trainer: { t: 'langsam, gutmütig, sanfter Abriss', d: [11, 16], w: [1.2, 5], g: { vs: 3, weich: 3, sch: .5, cm: .5 } },
  kunst: { t: 'gleiches Verhalten in Normal- und Rückenlage, neutral, wenig Widerstand', d: [9.5, 16], w: [-.35, .35], g: { vs: 1.5, sch: 1.5, weich: 1, rue: 2 } },
  k3d: { t: 'langsam und steuerbar bis in den Abriss, Rückenlage gleich Normallage', d: [11, 18], w: [-.35, .35], g: { vs: 3, weich: 3, rue: 2 } },
  doppel: { t: 'ruhig und langsam, gutmütiger Abriss', d: [9.5, 15], w: [.8, 4.5], g: { vs: 2.5, weich: 2, sch: 1, cm: .5 } },
  combat: { t: 'wenig Fahrtverlust in engen Kurven, später Abriss, 100 bis 150 km/h', d: [7.5, 12], w: [.8, 2.8], g: { kurve: 3, vs: 2, vm: 1.5, weich: .7 } },
  warbird: { t: 'kein Abkippen bei hoher Flächenbelastung, zügiger Reiseflug', d: [10, 14.5], w: [.8, 3.5], g: { vs: 2, weich: 2.5, sch: 1, vm: 1 } },
  jet: { t: 'schnell bei noch brauchbarer Landegeschwindigkeit', d: [7, 11], w: [.5, 2.8], g: { vm: 2.5, sch: 1, vs: 2, weich: .7 } },
  f3k: { min: 12, max: 0.45, t: 'hoher Wurf und wenig Sinken', d: [4.5, 8.2], w: [1, 3.5], g: { si: 3, wurf: 2.5, vs: .5 } },
  f3l: { min: 13, max: 0.45, t: 'wenig Sinken, langsames Kreisen', d: [6.5, 10], w: [1.5, 4.5], g: { si: 4, vs: 1.5, e: .7, weich: .5 } },
  f3j: { min: 20, max: 0.45, t: 'wenig Sinken, gutes Gleiten, dick genug für den Windenstart', d: [7.5, 10.5], w: [1.5, 4], g: { si: 3, e: 2, vs: .7 } },
  f5j: { min: 18, max: 0.4, t: 'möglichst wenig Sinken', d: [6.5, 10], w: [1.5, 4], g: { si: 4, e: 1.3, vs: .7 } },
  f3f: { min: 18, max: 0.6, t: 'wenig Widerstand bei hoher Fahrt, Auftrieb für die Wende', d: [7, 9.8], w: [1, 2.8], g: { sch: 4, vs: 1.5, e: .5 } },
  f5b: { min: 16, max: 0.8, t: 'wenig Widerstand im Steig- und Schnellflug', d: [6.5, 9.5], w: [.7, 2.5], g: { sch: 3, vm: 2, si: 1 } },
  scale: { min: 19, max: 0.7, t: 'gutes Gleiten ohne Abkippen, dick genug für den Holm', d: [10, 15], w: [1.5, 4.5], g: { e: 2.5, weich: 2, si: 1, vs: 1 } },
  segler: { min: 16, max: 0.6, t: 'gutmütig und vielseitig', d: [7.5, 12], w: [1.5, 4], g: { si: 2, e: 2, vs: 1, weich: 1 } },
  pfeil: { min: 14, max: .7, cm: -.022, t: 'kleines Profilmoment, damit das Ruder kaum ausgeschlagen werden muss, kein Abriss am Außenflügel', d: [7.5, 11.5], w: [.6, 2.4], g: { e: 2, si: 1.5, vs: 1.5, weich: 1.5, sch: 1 } },
  brett: { min: 13, max: .6, cm: -.004, t: 'S-Schlag-Profil, das sich ohne Leitwerk selbst im Gleichgewicht hält', d: [7.5, 12], w: [.6, 2.6], g: { si: 2, e: 2, vs: 1, weich: 1.5 } },
  horten: { min: 18, max: .7, cm: -.022, t: 'Auftriebsglocke, kleines Profilmoment, dick genug für den Holm', d: [9.5, 15], w: [.4, 2.8], g: { e: 2.5, si: 1.5, weich: 1.5, vs: 1 } },
  ar234: { t: 'kein Abkippen bei hoher Flächenbelastung, dick genug für die Steckung', d: [11, 14], w: [1, 3.2], g: { vs: 2, weich: 2, vm: 1.5, sch: 1 } },
  me262: { t: 'kein Abkippen bei hoher Flächenbelastung, dick genug für die Steckung', d: [10.5, 14], w: [1, 3.2], g: { vs: 2, weich: 2, vm: 1.5, sch: 1 } }
};

// Die üblichen Verdächtigen je Typ: [Schlüssel, Anzeigename, wofür]
const D_ = (o, n, t) => ['db:' + o, n, t], N_ = (n, t) => ['naca:' + n, 'NACA ' + n, t];
const UEBLICH = {
  trainer: [['clarky','Clark Y','der Klassiker'], ['db:naca/naca2415','NACA 2415','dick, robust'], ['db:naca/naca4412f','NACA 4412','viel Auftrieb'], ['n2412','NACA 2412','etwas schneller'], ['usa35b','USA 35 B','langsam, gutmütig'], ['n22','Navy N-22','langsam']],
  kunst: [['sym12','NACA 0012','Standard'], ['db:naca/naca0010','NACA 0010','schneller'], ['sym15','NACA 0015','langsamer'], ['db:naca/n64012a','NACA 64A012','dünne Nase']],
  k3d: [['sym15','NACA 0015','Standard'], ['db:naca/NACA0018','NACA 0018','noch dicker'], ['sym12','NACA 0012','schneller']],
  doppel: [['n2412','NACA 2412','Standard'], ['clarky','Clark Y','langsam'], ['db:naca/NACA2410','NACA 2410','schlank'], ['db:naca/naca4412f','NACA 4412','viel Auftrieb'], ['sym12','NACA 0012','für Kunstflug'], ['db:raf/RAF15','RAF 15','dünn, aus der Doppeldeckerzeit']],
  combat: [['db:naca/NACA2410','NACA 2410','Standard'], ['db:naca/NACA2409','NACA 2409','schneller'], ['n2412','NACA 2412','gutmütiger'], ['db:naca/NACA2301','NACA 23012','wenig Moment']],
  warbird: [['n2412','NACA 2412','Standard'], ['db:naca/naca2415','NACA 2415','gutmütig'], ['db:naca/naca3413f','NACA 3413','langsamer'], ['db:naca/NACA2301','NACA 23012','vorbildnah'], ['clarky','Clark Y','leichte Modelle']],
  jet: [['db:naca/NACA2410','NACA 2410','Standard'], ['db:na/NA23010','NACA 23010','langsamer bei der Landung'], ['db:naca/NACA2409','NACA 2409','schneller'], ['db:naca/n64110','NACA 64-110','schnell'], ['db:naca/n9','Navy N-9','mehr Auftrieb']],
  f3k: [['db:naca/NACA2406','NACA 2406','Standard'], ['db:naca/NACA1408','NACA 1408','hoher Wurf'], ['db:naca/NACA2408','NACA 2408','langsamer'], ['db:m/M10','NACA M-10','dünn']],
  f3l: [['db:naca/n9','Navy N-9','Standard'], ['db:naca/naca3408f','NACA 3408','Thermik'], ['db:naca/NACA2409','NACA 2409','schneller'], ['db:naca/NACA2408','NACA 2408','dünn']],
  f3j: [['db:naca/n9','Navy N-9','Standard'], ['db:naca/naca3410f','NACA 3410','Thermik'], ['db:naca/naca3408f','NACA 3408','dünn'], ['db:naca/NACA2410','NACA 2410','schneller']],
  f5j: [['db:naca/n9','Navy N-9','Standard'], ['db:naca/naca3408f','NACA 3408','Thermik'], ['db:naca/naca3409f','NACA 3409','etwas dicker'], ['db:naca/NACA2409','NACA 2409','schneller']],
  f3f: [['db:naca/NACA2408','NACA 2408','Standard'], ['db:naca/NACA1408','NACA 1408','schnell'], ['db:na/NA23009','NACA 23009','Allround'], ['db:naca/NACA2409','NACA 2409','mehr Auftrieb']],
  f5b: [['db:naca/NACA1408','NACA 1408','Standard'], ['db:naca/NACA2408','NACA 2408','mehr Auftrieb'], ['db:m/m11','NACA M-11','Allround'], ['db:naca/NACA2409','NACA 2409','dicker']],
  scale: [['usa35b','USA 35 B','Standard'], ['db:naca/n10','Navy N-10','gutes Gleiten'], ['clarky','Clark Y','einfach zu bauen'], ['goe387','Göttingen 387','dick, für die Wurzel'], ['db:naca/naca4415','NACA 4415','dick, viel Auftrieb']],
  segler: [['clarky','Clark Y','Standard, einfach zu bauen'], ['db:naca/n10','Navy N-10','gutes Gleiten'], ['db:naca/n9','Navy N-9','zügig'], ['db:naca/naca3410f','NACA 3410','Allround'], ['usa35b','USA 35 B','langsam']],
  pfeil: [['db:naca/naca23110f','NACA 23110','Standard'], ['db:na/NA23010','NACA 23010','langsamer'], ['db:m/M5','NACA M-5','dünner'], ['db:naca/naca23108f','NACA 23108','schneller']],
  brett: [['db:m/M5','NACA M-5','Standard, kleines Moment'], ['m6','NACA M-6','dicker, mehr Moment'], ['db:naca/naca23115f','NACA 23115','dick, sehr kleines Moment']],
  horten: [['db:naca/naca23112f','NACA 23112','Standard'], ['db:naca/naca23110f','NACA 23110','dünner'], ['db:naca/naca23114f','NACA 23114','dicker']],
  ar234: [['n2412','NACA 2412','Standard'], ['db:naca/naca3413f','NACA 3413','mehr Auftrieb'], ['db:naca/NACA2301','NACA 23012','zügig'], ['db:naca/n2414','NACA 2414','dicker, gutmütig']],
  me262: [['n2412','NACA 2412','Standard'], ['db:naca/naca3413f','NACA 3413','mehr Auftrieb'], ['db:naca/NACA2301','NACA 23012','zügig'], ['db:naca/n2414','NACA 2414','dicker, gutmütig']]
};

// Profilmoment nach der Theorie dünner Profile, schnell genug für die Vorauswahl
function cmDuenn(k) { let A1 = 0, A2 = 0; const c = x => (formZ(k, x, true) + formZ(k, x, false)) / 2, N = 40; for (let i = 0; i < N; i++) { const a = Math.PI * (i + .5) / N, x0 = .5 * (1 - Math.cos(Math.PI * i / N)), x1 = .5 * (1 - Math.cos(Math.PI * (i + 1) / N)), s = (c(x1) - c(x0)) / (x1 - x0), d = Math.PI / N; A1 += 2 / Math.PI * s * Math.cos(a) * d; A2 += 2 / Math.PI * s * Math.cos(2 * a) * d; } return Math.PI / 4 * (A2 - A1); }

