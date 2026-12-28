// ===== Profilpolaren: NeuralFoil (Peter Sharpe, MIT-Lizenz), nach JavaScript übertragen =====
const NETZ = (() => {
  const h = Uint8Array.from(atob(NETZDATEN.b), c => c.charCodeAt(0)), u = new Uint16Array(h.buffer), v = new Float32Array(u.length);
  for (let i = 0; i < u.length; i++) { const s = u[i] >> 15 ? -1 : 1, e = u[i] >> 10 & 31, m = u[i] & 1023; v[i] = e ? s * 2 ** (e - 15) * (1 + m / 1024) : s * 2 ** -14 * (m / 1024); }
  const L = [], n = NETZDATEN.n, w = NETZDATEN.w; let p = 0;
  for (let i = 0; i < n; i++) { const a = i ? w : 26, z = i === n - 1 ? 6 : w; L.push({ a, z, W: v.subarray(p, p + a * z), B: v.subarray(p + a * z, p + a * z + z) }); p += a * z + z; }
  return L;
})();
const FLIP = [[8, -1], [9, -1], [10, -1], [11, -1], [12, -1], [13, -1], [14, -1], [15, -1], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1], [5, -1], [6, -1], [7, -1], [16, -1], [17, 1], [18, -1], [19, 1], [20, 1], [21, 1], [22, 1], [23, 1], [25, 1], [24, 1]];
const linear = (l, x) => { const y = new Float64Array(l.z); for (let i = 0, k = 0; i < l.z; i++) { let s = l.B[i]; for (let j = 0; j < l.a; j++, k++) s += l.W[k] * x[j]; y[i] = s; } return y; };
const sqp = x => { const y = new Float64Array(x.length); for (let i = 0; i < x.length; i++) y[i] = .5 * (x[i] + Math.sqrt(1 + x[i] * x[i])); return y; };
function netz(x) { let h = sqp(linear(NETZ[0], x)); for (let i = 1; i < NETZ.length - 1; i += 2) { const b = linear(NETZ[i + 1], sqp(linear(NETZ[i], i === 1 ? h : sqp(h)))); for (let j = 0; j < h.length; j++) h[j] += b[j]; } return linear(NETZ[NETZ.length - 1], h); }
function beiwerte(k, al, re, nc = 8) { // k: 8 oben, 8 unten, Nase, Endleiste
  const a = al * Math.PI / 180, x = [...k.slice(0, 17), Math.max(0, k[17]) * 50, Math.sin(2 * a), Math.cos(a), 1 - Math.cos(a) ** 2, (Math.log(re) - 12.5) / 3.5, 0, (nc - 9) / 4.5, 1, 1];
  const y = netz(x), z = netz(FLIP.map(([i, s]) => x[i] * s)); let d = NETZDATEN.o;
  for (let i = 0; i < 26; i++) { let s = 0; for (let j = 0; j < 26; j++) s += NETZDATEN.r[i * 26 + j] * (x[j] - NETZDATEN.m[j]); d += s * s; }
  return { cl: (y[1] - z[1]) / 4, cd: Math.exp(((y[2] + z[2]) / 2 - 2) * 2), cm: (y[3] - z[3]) / 40, v: 1 / (1 + Math.exp(-((y[0] + z[0]) / 2 - d / 52))) };
}
// Kulfan-Beiwerte aus Punkten (kleinste Quadrate). seg: ober = [[x,z]], unter = [[x,z]], auf Tiefe 1 normiert
const BIN = [1, 7, 21, 35, 35, 21, 7, 1];
function kulfan(ob, un) {
  const A = [], y = []; const f = (p, o) => { const x = Math.min(1, Math.max(0, p[0])), r = new Array(18).fill(0), s = Math.sqrt(x) * (1 - x); for (let i = 0; i < 8; i++) r[i + (o ? 0 : 8)] = s * BIN[i] * x ** i * (1 - x) ** (7 - i); r[16] = x * (1 - x) ** 8.5; r[17] = o ? x / 2 : -x / 2; A.push(r); y.push(p[1]); };
  ob.forEach(p => f(p, true)); un.forEach(p => f(p, false));
  const solve = fest => { const N = 18, M = Array.from({ length: N }, () => new Float64Array(N + 1)); A.forEach((r, i) => { for (let a = 0; a < N; a++) { for (let b = 0; b < N; b++) M[a][b] += r[a] * r[b]; M[a][N] += r[a] * y[i]; } }); for (let a = 0; a < N; a++) M[a][a] += 1e-7 * A.length; if (fest) { for (let b = 0; b <= N; b++) M[17][b] = 0; M[17][17] = 1; } for (let k = 0; k < N; k++) { let m = k; for (let i = k + 1; i < N; i++) if (Math.abs(M[i][k]) > Math.abs(M[m][k])) m = i; [M[k], M[m]] = [M[m], M[k]]; for (let i = 0; i < N; i++) if (i !== k) { const q = M[i][k] / M[k][k]; for (let j = k; j <= N; j++) M[i][j] -= q * M[k][j]; } } return M.map((r, i) => r[N] / r[i]); };
  let w = solve(false); if (w[17] < 0) w = solve(true); return w;
}
function punkteZuKulfan(P) { // umlaufend, beginnend an der Endleiste
  let F = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; F += p[0] * q[1] - q[0] * p[1]; }); if (F < 0) P = [...P].reverse();
  const te = [(P[0][0] + P.at(-1)[0]) / 2, (P[0][1] + P.at(-1)[1]) / 2]; let n = 0, m = -1; P.forEach((p, i) => { const d = (p[0] - te[0]) ** 2 + (p[1] - te[1]) ** 2; if (d > m) { m = d; n = i; } });
  const le = P[n], c = Math.sqrt(m), ux = (te[0] - le[0]) / c, uz = (te[1] - le[1]) / c, T = P.map(p => [((p[0] - le[0]) * ux + (p[1] - le[1]) * uz) / c, ((p[1] - le[1]) * ux - (p[0] - le[0]) * uz) / c]);
  if (n < 4 || n > P.length - 5) throw new Error('Die Profilpunkte sind unvollständig.'); return kulfan(T.slice(0, n + 1), T.slice(n));
}
const formZ = (k, x, o) => { const s = Math.sqrt(x) * (1 - x); let z = 0; for (let i = 0; i < 8; i++) z += k[i + (o ? 0 : 8)] * s * BIN[i] * x ** i * (1 - x) ** (7 - i); return z + k[16] * x * (1 - x) ** 8.5 + (o ? 1 : -1) * k[17] * x / 2; };
function geometrie(k) { let d = 0, xd = 0, w = 0, xw = 0; for (let i = 1; i < 50; i++) { const x = i / 50, u = formZ(k, x, true), l = formZ(k, x, false); if (u - l > d) { d = u - l; xd = x; } if (Math.abs(u + l) / 2 > Math.abs(w)) { w = (u + l) / 2; xw = x; } } return { d: d * 100, w: w * 100, xd, xw }; }
const PRE = [40e3, 70e3, 120e3, 200e3, 400e3, 1e6], CL0 = -.6, DCL = .1, NCL = 23;
function polare(name, k) { // vollständiges Profil für den Rechenkern
  const g = geometrie(k), clm = [], cd = [], cms = []; let a0 = 0, cm = 0, weich = 0, v = 1;
  PRE.forEach((re, ri) => {
    const P = []; for (let a = -9; a <= 17; a++) { const b = beiwerte(k, a, re); P.push([a, b.cl, b.cd, b.cm, b.v]); }
    let i0 = P.findIndex(p => p[1] > 0); if (i0 < 1) i0 = 9; let im = i0; while (im < P.length - 1 && P[im + 1][1] > P[im][1]) im++;
    let lo = i0; while (lo > 0 && P[lo - 1][1] < P[lo][1]) lo--;
    const mx = P[im][1]; clm.push(.93 * mx); // XFOIL überschätzt den Höchstauftrieb leicht
    const B = P.slice(lo, im + 1); cd.push(Array.from({ length: NCL }, (_, i) => { const c = CL0 + i * DCL; if (c <= B[0][1]) return B[0][2] + .12 * (B[0][1] - c); if (c >= mx) return B.at(-1)[2] + .15 * (c - mx); let j = 0; while (B[j + 1][1] < c) j++; return B[j][2] + (B[j + 1][2] - B[j][2]) * (c - B[j][1]) / (B[j + 1][1] - B[j][1]); }));
    { // Moment als Mittel über cl -0,05 bis 0,75: einzelne Punkte springen, wenn die Umschlagstelle wandert
      let s = 0, n = 0; for (let j = lo; j < im; j++) for (let t = 0; t < 1; t += .1) { const c = P[j][1] + (P[j + 1][1] - P[j][1]) * t; if (c >= -.05 && c <= .75) { const g = P[j + 1][1] - P[j][1]; s += (P[j][3] + (P[j + 1][3] - P[j][3]) * t) * g; n += g; } } cms.push(n ? s / n : P[i0][3]); }
    if (ri === 3) { const p = P[i0 - 1], q = P[i0]; a0 = p[0] - p[1] / (q[1] - p[1]); cm = cms[3]; }
    if (ri === 2 || ri === 3) weich += .5 * Math.max(0, 1 - P[Math.min(P.length - 1, im + 3)][1] / mx); v = Math.min(v, P[i0 + 4][4]);
  });
  return { n: name, k, a0, cm, cms, d: g.d, w: g.w, xd: g.xd, clm, cd, weich, v, clo: 0 };
}
