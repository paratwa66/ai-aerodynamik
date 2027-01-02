// ===== Rechenkern: Wirbelgitterverfahren (Hufeisenwirbel, symmetrisch) =====
// Achsen: x nach hinten, y nach rechts, z nach oben. Nullpunkt: Nasenleiste der Flächenwurzel.
// Längen in m, Winkel im Kern in rad, Kräfte in N.
const G = 9.81, RHO = 1.225, NU = 1.46e-5, RAD = Math.PI / 180;

// Profile kommen als Polare aus polar.js: a0, cm, clm[Re], cd[Re][Auftriebsbeiwert]
function reLage(re) { const x = Math.log(Math.min(Math.max(re, PRE[0]), PRE[5])); let i = 0; while (i < 4 && x > Math.log(PRE[i + 1])) i++; return [i, (x - Math.log(PRE[i])) / Math.log(PRE[i + 1] / PRE[i])]; }
function ipRe(arr, re) { const [i, t] = reLage(re); return arr[i] + (arr[i + 1] - arr[i]) * t; }
function cdProfil(p, cl, re) {
  const [i, t] = reLage(re), q = (cl - CL0) / DCL, j = Math.min(NCL - 2, Math.max(0, Math.floor(q))), u = Math.min(1, Math.max(0, q - j)), f = r => p.cd[r][j] + (p.cd[r][j + 1] - p.cd[r][j]) * u;
  return f(i) + (f(i + 1) - f(i)) * t + (q > NCL - 1 ? .15 * DCL * (q - NCL + 1) : 0);
}

// Geschwindigkeit eines Hufeisenwirbels (Stärke 1) am Punkt p, Schenkel in +x-Richtung
function seg(p, a, b, rc2) {
  const ax = p[0] - a[0], ay = p[1] - a[1], az = p[2] - a[2], bx = p[0] - b[0], by = p[1] - b[1], bz = p[2] - b[2];
  const cx = ay * bz - az * by, cy = az * bx - ax * bz, cz = ax * by - ay * bx, c2 = cx * cx + cy * cy + cz * cz;
  const la = Math.hypot(ax, ay, az), lb = Math.hypot(bx, by, bz), dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const l2 = dx * dx + dy * dy + dz * dz;
  if (c2 < 1e-14 || la < 1e-9 || lb < 1e-9) return [0, 0, 0];
  const k = (dx * (ax / la - bx / lb) + dy * (ay / la - by / lb) + dz * (az / la - bz / lb)) / (4 * Math.PI * (c2 + rc2 * l2));
  return [cx * k, cy * k, cz * k];
}
function leg(p, a, s, rc2) { // halbunendlicher Wirbel ab a in +x
  const x = p[0] - a[0], y = p[1] - a[1], z = p[2] - a[2], h2 = y * y + z * z;
  if (h2 < 1e-14) return [0, 0, 0];
  const k = s * (1 + x / Math.sqrt(x * x + h2)) / (4 * Math.PI * (h2 + rc2));
  return [0, -z * k, y * k];
}
function horse(p, a, b, rc2) {
  const u = seg(p, a, b, rc2), v = leg(p, b, 1, rc2), w = leg(p, a, -1, rc2);
  return [u[0], u[1] + v[1] + w[1], u[2] + v[2] + w[2]];
}

function lerpSec(secs, y) {
  let i = 0; while (i < secs.length - 2 && y > secs[i + 1].y) i++;
  const a = secs[i], b = secs[i + 1], t = (y - a.y) / (b.y - a.y), o = {};
  for (const k of ['y', 'x', 'z', 'c', 'inc']) o[k] = a[k] + (b[k] - a[k]) * t;
  return o;
}

// Mischt zwei Profile (Übergang zwischen zwei Rippen): alle Beiwerte linear über die Spannweite
function mischeProfil(a, b, t) {
  if (a === b || t <= 0) return a; if (t >= 1) return b;
  const m = (x, y) => x + (y - x) * t, r = (x, y) => x.map((v, i) => Array.isArray(v) ? r(v, y[i]) : m(v, y[i])), o = { n: `Übergang ${a.n.split(',')[0]} zu ${b.n.split(',')[0]}` };
  for (const k of ['a0', 'cm', 'd', 'w', 'xd', 'weich', 'v']) o[k] = m(a[k], b[k]); for (const k of ['k', 'cms', 'clm', 'cd']) if (a[k] && b[k]) o[k] = r(Array.from(a[k]), Array.from(b[k])); return o;
}
function profilBei(L, y) { // L: [{y, p}] von innen nach außen
  if (y <= L[0].y) return L[0].p; for (let i = 0; i < L.length - 1; i++) if (y <= L[i + 1].y) return mischeProfil(L[i].p, L[i + 1].p, (y - L[i].y) / (L[i + 1].y - L[i].y)); return L.at(-1).p;
}
// surfaces: [{name, secs:[{y,x,z,c,inc}], prof, ns, nc, flap:{a,b,E}}] – halbe Spannweite, wird gespiegelt
function baueGitter(surfaces) {
  const P = [], strips = [];
  surfaces.forEach((s, si) => {
    // Streifengrenzen: Feldgrenzen der Geometrie bleiben erhalten, außen feiner
    const ymax = s.secs[s.secs.length - 1].y, y0 = s.secs[0].y;
    let ys = [];
    for (let i = 0; i <= s.ns; i++) { const t = i / s.ns; ys.push(y0 + (ymax - y0) * (.45 * t + .55 * Math.sin(t * Math.PI / 2))); }
    const fest = s.secs.filter(q => !q.bogen).map(q => q.y), belegt = new Set(); for (const q of [s.flap, s.el]) if (q) fest.push(q.a * ymax, q.b * ymax);
    fest.forEach(f => { let k = 0; ys.forEach((y, i) => { if (Math.abs(y - f) < Math.abs(ys[k] - f)) k = i; }); if (belegt.has(k) && Math.abs(ys[k] - f) > 1e-6) ys.push(f); else if (k > 0 && k < ys.length - 1) { ys[k] = f; belegt.add(k); } });
    ys.sort((a, b) => a - b); ys = ys.filter((y, i) => !i || y - ys[i - 1] > 1e-6);
    const paare = ys.slice(1).map((y, i) => [lerpSec(s.secs, ys[i]), lerpSec(s.secs, y), lerpSec(s.secs, (ys[i] + y) / 2), false]);
    if (s.wl) { const [u, o] = s.wl, mix = t => { const q = {}; for (const k of ['y', 'x', 'z', 'c', 'inc']) q[k] = u[k] + (o[k] - u[k]) * t; return q; }; for (let i = 0; i < 6; i++) paare.push([mix(i / 6), mix((i + 1) / 6), mix((i + .5) / 6), true]); } // Winglet am Randbogen
    for (const [A, B, M, wl] of paare) {
      const dy = B.y - A.y, dz = B.z - A.z, ds = Math.hypot(dy, dz), n = [0, -dz / ds, dy / ds];
      const st = { si, y: M.y, x: M.x, z: M.z, c: M.c, inc: M.inc, dy, ds, n, A, B, p0: P.length, nc: s.nc, flap: !!(!wl && s.flap && M.y > s.flap.a * ymax && M.y < s.flap.b * ymax), el: !!(!wl && s.el && M.y > s.el.a * ymax && M.y < s.el.b * ymax), eta: M.y / ymax, wl };
      for (let j = 0; j < s.nc; j++) {
        const f = (j + .25) / s.nc, g = (j + .75) / s.nc;
        P.push({ xr: g, st: strips.length, a: [A.x + f * A.c, A.y, A.z], b: [B.x + f * B.c, B.y, B.z], q: [M.x + g * M.c, M.y, M.z], xb: M.x + f * M.c, n });
      }
      strips.push(st);
    }
  });
  return { P, strips };
}

function lu(A, n) {
  const p = Array.from({ length: n }, (_, i) => i);
  for (let k = 0; k < n; k++) {
    let m = k; for (let i = k + 1; i < n; i++) if (Math.abs(A[p[i]][k]) > Math.abs(A[p[m]][k])) m = i;
    [p[k], p[m]] = [p[m], p[k]]; const rk = A[p[k]];
    for (let i = k + 1; i < n; i++) { const ri = A[p[i]], f = ri[k] /= rk[k]; if (f) for (let j = k + 1; j < n; j++) ri[j] -= f * rk[j]; }
  }
  return b => {
    const x = new Float64Array(n);
    for (let i = 0; i < n; i++) { let s = b[p[i]]; for (let j = 0; j < i; j++) s -= A[p[i]][j] * x[j]; x[i] = s; }
    for (let i = n - 1; i >= 0; i--) { let s = x[i]; for (let j = i + 1; j < n; j++) s -= A[p[i]][j] * x[j]; x[i] = s / A[p[i]][i]; }
    return x;
  };
}

// Löst Grundfälle; alles Weitere ist lineare Überlagerung.
function loeseVLM(surfaces, bRef, spiegel = 1) { // spiegel -1: gegensinnige Last links und rechts (Querruder)
  const { P, strips } = baueGitter(surfaces), n = P.length, A = [];
  const core = (.012 * bRef) ** 2;
  for (let i = 0; i < n; i++) {
    const r = new Float64Array(n), q = P[i].q, nn = P[i].n, si = strips[P[i].st].si;
    for (let j = 0; j < n; j++) {
      const v = P[j], rc = strips[v.st].si === si ? 0 : core;
      const u = horse(q, v.a, v.b, rc), w = horse(q, [v.b[0], -v.b[1], v.b[2]], [v.a[0], -v.a[1], v.a[2]], rc);
      r[j] = (u[1] + spiegel * w[1]) * nn[1] + (u[2] + spiegel * w[2]) * nn[2];
    }
    A.push(r);
  }
  const solve = lu(A, n);
  const fall = f => { // f(strip) = örtlicher Anstellwinkel in rad
    const x = solve(P.map(p => -f(strips[p.st], p) * p.n[2]));
    return strips.map(s => { let g = 0, gx = 0; for (let j = 0; j < s.nc; j++) { g += x[s.p0 + j]; gx += x[s.p0 + j] * P[s.p0 + j].xb; } return { g, gx }; });
  };
  return { strips, fall, core };
}

// Induzierter Widerstand in der Trefftz-Ebene (Γ je Streifen für V = 1) -> D/(ρV²)
function abwind(strips, g, core, spiegel = 1) {
  const W = [];
  for (let i = 0; i < strips.length; i++) {
    const s = strips[i]; let w = 0;
    for (let j = 0; j < strips.length; j++) {
      const t = strips[j], rc = t.si === s.si ? 0 : core;
      for (const [y, z, sg] of [[t.B.y, t.B.z, 1], [t.A.y, t.A.z, -1], [-t.A.y, t.A.z, spiegel], [-t.B.y, t.B.z, -spiegel]]) {
        const dy = s.y - y, dz = s.z - z, h = dy * dy + dz * dz + rc; if (h < 1e-14) continue;
        w += sg * g[j] * (dy * s.n[2] - dz * s.n[1]) / (2 * Math.PI * h);
      }
    }
    W.push(w);
  }
  return W;
}
function trefftz(strips, g, core) { const W = abwind(strips, g, core); return strips.reduce((D, s, i) => D - g[i] * W[i] * s.ds, 0); }

// ===== Flugzeugmodell =====
// d: abgeleitete Daten in SI, siehe ableiten() in app.js
function klappenTau(E) { const t = Math.acos(2 * E - 1); return 1 - (Math.acos(1 - 2 * (1 - E)) - Math.sin(t)) / Math.PI; }
function klappenCm(E) { const t = Math.acos(1 - 2 * (1 - E)); return -.5 * Math.sin(t) * (1 - Math.cos(t)); }
function klappenEta(d) { d = Math.abs(d); return d < 12 ? .8 : d < 45 ? .8 - .3 * (d - 12) / 33 : .5; }
const KF = [.115, .172, .344, .487, .688, .888, 1.146];
function kf(p) { p = Math.min(Math.max(p * 10 - 1, 0), 5.999); const i = Math.floor(p); return KF[i] + (KF[i + 1] - KF[i]) * (p - i); }

function baueFlugzeug(d) {
  const surf = [];
  const w = d.wing;
  surf.push({ name: 'Fläche', secs: w.secs, prof: d.prof, ns: (d.tail ? 22 : 30) + Math.max(0, (d.profs || []).length > 3 || w.secs.filter(q => !q.bogen).length > 3 && !(d.tail == null && w.secs.length === 15) ? 6 : 0), nc: KERN === 'x' ? 8 : 5, flap: w.flap, el: d.elevon, wl: d.winglet });
  if (d.wing2) surf.push({ name: 'Untere Fläche', secs: d.wing2.secs, prof: d.prof, ns: 18, nc: 5 });
  const ti = surf.length;
  if (d.tail) surf.push({ name: 'Höhenleitwerk', secs: d.tail.secs, prof: PROFILE.sym9, ns: 10, nc: 4, tail: true });
  const V = loeseVLM(surf, d.b), S = V.strips;
  let Sw = 0, c2 = 0, xq = 0, St = 0, xt = 0;
  S.forEach(s => { const A = 2 * s.c * s.dy; if (s.si < ti) { Sw += A; c2 += A * s.c; xq += A * (s.x + .25 * s.c); } else { St += A; xt += A * (s.x + .25 * s.c); } });
  const mac = c2 / Sw, xq4 = xq / Sw, xle = xq4 - .25 * mac, eta = d.tail ? d.tail.eta : 1, nur = !d.tail;
  const isW = s => s.si < ti; S.forEach(s => { s.p = isW(s) ? profilBei(d.profs, s.eta * d.b / 2) : PROFILE.sym9; });
  const F = {
    a: V.fall(() => 1),
    o: V.fall((s, p) => s.wl ? 0 : KERN === 'x' ? s.inc - steigung(isW(s) ? s.p.k : PROFILE.sym9.k, p.xr) : isW(s) ? s.inc - s.p.a0 * RAD : s.inc),
    h: V.fall(s => (nur ? s.el : !isW(s)) ? 1 : 0),
    k: V.fall(s => s.flap ? 1 : 0)
  };
  const E = w.flap ? w.flap.E : .25, tauF = klappenTau(E), cmF = klappenCm(E), tauH = klappenTau(nur ? d.elevon.E : d.tail.E) * (d.flz ? 1 : .8);
  // Auftrieb und Moment (um x=0, Bezug Sw*mac) je Grundfall
  const sum = (f, nurW) => {
    let L = 0, M = 0;
    S.forEach((s, i) => { if (nurW && !isW(s)) return; const q = isW(s) ? 1 : eta; L += 4 * f[i].g * s.dy * q; M -= 4 * f[i].gx * s.dy * q; });
    return { L: L / Sw, M: M / (Sw * mac) };
  };
  const cmP = p => p.cms && d.vr ? ipRe(p.cms, d.vr * mac / NU) : p.cm; // Profilmoment bei der Re-Zahl des Reiseflugs
  let cm0 = 0, cmk = 0, cmh = 0;
  S.forEach(s => { if (isW(s)) { cm0 += 2 * cmP(s.p) * s.c * s.c * s.dy; if (s.flap) cmk += 2 * cmF * s.c * s.c * s.dy; if (nur && s.el) cmh += 2 * klappenCm(d.elevon.E) * (d.flz ? 1 : .8) * s.c * s.c * s.dy; } });
  if (KERN === 'x') cm0 = 0; /* Moment der Wölbung steckt bereits in der Lastverteilung */ cm0 /= Sw * mac; cmk /= Sw * mac; cmh /= Sw * mac;
  const C = { a: sum(F.a), o: sum(F.o), h: sum(F.h), k: sum(F.k) };
  const npVLM = -C.a.M / C.a.L * mac, npFl = (() => { const q = sum(F.a, true); return -q.M / q.L * mac; })();
  // Rumpf und Gondeln wirken destabilisierend
  let cmaR = 0;
  if (!d.flz) d.koerper.forEach(k => { cmaR += k.n * kf((k.vorn + .25 * d.cr) / k.l) * k.w * k.w * k.l / (Sw * mac); });
  const np = (npVLM / mac - cmaR / C.a.L) * mac;
  const cg = d.cg == null ? np - d.stab * mac : d.cg;

  // Zustand: CL-Soll, Klappe (Grad) -> Anstellwinkel, Höhenruder, Verteilung
  function trimm(CL, kl = 0) {
    const dk = kl * RAD * tauF * klappenEta(kl), dkM = kl * RAD * klappenEta(kl), xg = cg / mac;
    const m = c => c.M + xg * c.L; // Moment um den Schwerpunkt
    const a11 = C.a.L, a12 = C.h.L * tauH, b1 = CL - C.o.L - C.k.L * dk;
    const a21 = m(C.a) + cmaR, a22 = m(C.h) * tauH + cmh, b2 = -(m(C.o) + cm0 + m(C.k) * dk + cmk * dkM);
    const det = a11 * a22 - a12 * a21, al = (b1 * a22 - a12 * b2) / det, de = (a11 * b2 - a21 * b1) / det;
    const g = S.map((s, i) => F.a[i].g * al + F.o[i].g + F.h[i].g * tauH * de + F.k[i].g * dk);
    return { CL, al: al / RAD, de: de / RAD, g, cl: S.map((s, i) => 2 * g[i] / s.c), kl };
  }
  const dclm = kl => Math.min(.7, .6 * 2 * Math.PI * tauF * klappenEta(kl) * kl * RAD);
  const dEl = (s, de) => nur && s.el ? 2 * Math.PI * tauH * de * RAD : 0; // Ausschlag des Ruders an der Fläche als Auftriebsänderung
  // Höchstauftrieb: erster Streifen, der sein Profilmaximum erreicht
  function clmax(kl, last) {
    const A = trimm(0, kl), B = trimm(1, kl); let CL = 1, wo = 0;
    for (let it = 0; it < 12; it++) {
      const v = Math.sqrt(2 * last / (RHO * Sw * CL)); let best = 9, q0 = 9; const Q = [], deN = A.de + (B.de - A.de) * CL;
      S.forEach((s, i) => {
        if (!isW(s) || s.wl) return;
        const m = ipRe(s.p.clm, v * s.c / NU) + (s.flap ? dclm(kl) : 0) + .6 * dEl(s, deN), st = B.cl[i] - A.cl[i];
        if (st > 0) { const q = (m - A.cl[i]) / st; Q.push([q, s.c * s.dy]); if (q < q0) { q0 = q; wo = i; } }
      });
      // Abriss gilt als erreicht, wenn 12 % der Fläche ihr Profilmaximum überschritten haben
      Q.sort((a, b) => a[0] - b[0]); let sum = 0; for (const [q, f] of Q) { sum += 2 * f; best = q; if (sum > .12 * Sw) break; }
      CL = .5 * CL + .5 * Math.max(.2, best);
    }
    const v = Math.sqrt(2 * last / (RHO * Sw * CL));
    return { CL, v, wo: S[wo].y / (S[wo].si ? d.wing2.secs.at(-1).y : d.b / 2), unten: S[wo].si > 0, grenze: S.map(s => isW(s) ? ipRe(s.p.clm, v * s.c / NU) + (s.flap ? dclm(kl) : 0) + .6 * dEl(s, A.de + (B.de - A.de) * CL) : null) };
  }
  function widerstand(v, last, kl = 0, fw = d.fahrwerk) {
    const q = .5 * RHO * v * v, T = trimm(last / (q * Sw), kl);
    const cdi = 2 * trefftz(S, T.g, V.core) / Sw; let cdp = 0, cdh = 0;
    S.forEach((s, i) => {
      const p = s.p, re = v * s.c / NU, dk = s.flap && kl ? 2 * Math.PI * tauF * klappenEta(kl) * kl * RAD : dEl(s, T.de);
      const c = cdProfil(p, T.cl[i] - dk, re) * 2 * s.c * s.dy / Sw;
      if (isW(s)) cdp += c; else cdh += c;
    });
    const cf = l => .455 / Math.log10(Math.max(v * l / NU, 5e4)) ** 2.58 * 1.25;
    let cdr = 0; if (!d.flz) d.koerper.forEach(k => { const lam = k.l / k.w, ff = 1 + 1.5 / lam ** 1.5 + 7 / lam ** 3; cdr += k.n * cf(k.l) * ff * Math.PI * (k.w + k.h) / 2 * k.l * .75 / Sw; });
    cdr += d.Sfin * 2 * cf(.15) * 1.2 / Sw;
    const Sfl = S.reduce((a, s) => a + (s.flap ? 2 * s.c * s.dy : 0), 0);
    const cdk = kl ? 1.7 * E ** 1.38 * Sfl / Sw * Math.sin(kl * RAD) ** 2 : 0;
    const cdx = (d.cdExtra || 0) + (fw ? d.cdFw : 0);
    const cd0 = (cdp + cdh + cdr) * (d.flz ? 1 : 1.12) + cdx + cdk;
    return { ...T, cd: cd0 + cdi, cdi, cdp, cdh, cdr, cdk, cdx, D: q * Sw * (cd0 + cdi), v };
  }
  const schub = v => d.T0 ? Math.max(0, d.T0 * (1 - v / d.vs)) : 0;
  function gas(v, T) { // nötige Drosselstellung s aus T = T0 s² (1 - v/(vs s))
    if (!d.T0) return null; const k = v / d.vs, s = (k + Math.sqrt(k * k + 4 * T / d.T0)) / 2; return { s, P: d.P0 * s ** 3 };
  }
  // Abwind am Leitwerk und Lastanteile: aus der gegenseitigen Beeinflussung aller Flächen im Wirbelgitter
  function nachlauf(T) {
    let Lt = 0, Lh = 0, o = 0, u = 0; S.forEach((s, i) => { const q = T.g[i] * s.dy; if (s.si === ti) { Lt += q; Lh += F.h[i].g * s.dy; } else if (s.si) u += q; else o += q; });
    if (nur) return { ab: null, oben: 1, hl: 0 };
    const inc = d.tail.secs[0].inc; return { ab: (T.al * RAD + inc + tauH * T.de * RAD - Lt / Lh) / RAD, oben: o / (o + u), hl: Lt / (o + u + Lt) };
  }
  // Giermoment beim Querruderausschlag, bezogen auf das Rollmoment: + dreht in die Kurve (positiv), - dagegen (negatives Wendemoment)
  let Va = null;
  function gieren(T) {
    if (d.winglet) return null; // Seitenkraft der Winglets hätte einen eigenen Hebelarm
    Va ||= loeseVLM(surf, d.b, -1); const ga = Va.fall(s => s.el ? 1 : 0).map(q => q.g), ws = abwind(S, T.g, V.core), wa = abwind(S, ga, V.core, -1); let N = 0, L = 0;
    S.forEach((s, i) => { N += -(T.g[i] * wa[i] + ga[i] * ws[i]) * s.ds * s.y; L += 2 * ga[i] * s.dy * s.y; }); return -N / L;
  }
  // Schränkung (Außenwert und Verlauf y^n), mit der die Auftriebsverteilung am besten zu (1-y²)^(e/2) passt
  function glockenSchraenkung(CL, e = 3) {
    const nul = V.fall(s => s.wl ? 0 : d.wing.secs[0].inc - s.p.a0 * RAD), A = F.a, z = S.map(s => (1 - s.eta ** 2) ** (e / 2)), I = v => S.reduce((q, s, i) => q + 4 * v[i] * s.dy, 0) / Sw, ziel = z.map(v => v * CL / I(z)), la = I(A.map(q => q.g)); let best = null;
    for (let n = 1; n <= 5.01; n += .25) { const p = V.fall(s => s.wl ? 0 : s.eta ** n).map(q => q.g), lp = I(p), b = A.map((q, i) => nul[i].g + q.g * (CL - I(nul.map(q => q.g))) / la), r = p.map((q, i) => q - A[i].g * lp / la); let x = 0, y = 0; S.forEach((s, i) => { x += r[i] * (ziel[i] - b[i]) * s.dy; y += r[i] * r[i] * s.dy; }); const t = x / y, f = Math.sqrt(S.reduce((q, s, i) => q + (b[i] + t * r[i] - ziel[i]) ** 2 * s.dy, 0) / S.reduce((q, s, i) => q + ziel[i] ** 2 * s.dy, 0)); if (!best || f < best.f) best = { n, t: t / RAD, f }; }
    return best;
  }
  function glocke(T, e = 3) { const z = S.map(s => (1 - s.eta ** 2) ** (e / 2)), I = v => S.reduce((q, s, i) => q + v[i] * s.dy, 0), k = I(T.g) / I(z), ziel = z.map(v => v * k); return { ziel, f: Math.sqrt(S.reduce((q, s, i) => q + (T.g[i] - ziel[i]) ** 2 * s.dy, 0) / S.reduce((q, s, i) => q + ziel[i] ** 2 * s.dy, 0)) }; }
  // Biegemoment an der Wurzel (eine Hälfte, obere/Hauptfläche) bei Last n·G
  function biegung(v, last) { const T = trimm(last / (.5 * RHO * v * v * Sw)); let M = 0; S.forEach((s, i) => { if (s.si === 0) M += RHO * v * v * T.g[i] * s.dy * s.y; }); return M; }
  return { S, ti, Sw, St, mac, xle, np, npVLM, npFl, cg, cmaR, CLa: C.a.L, trimm, clmax, widerstand, schub, gas, biegung, nachlauf, V, AR: d.b * d.b / (d.wing2 ? Sw / 2 : Sw), nur, gieren, glocke, glockenSchraenkung, Vh: nur ? null : St * (xt / St - xq4) / (Sw * mac), stab: (np - cg) / mac, W: d.m * G, d };
}


