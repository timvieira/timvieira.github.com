// ---------- one act per blog post (120 x 90, floor at 80); the ones not here are in stage.js ----------
mini('rewards', s => { // running along, collecting what is coming; tokens further off look smaller
  const k = s.add({ x: 28, y: G, w: 25, h: 26, c: B, shape: 'half', run: true }); let o = 0, got = 0, v = 1, P = []; s.auto = [1.6, 3]; s.floor = 0; const gap = 31; let id = 0; for (let i = 0; i < 5; i++) P.push({ x: 62 + i * gap, h: i % 3 === 2 ? 1 : 0 });
  s.act = p => { k.hop(26); if (p) { v = 2.4; s.after(1.2, () => { v = 1; }); } };
  s.pre = (dt, p, nap) => { if (nap) return; const d = 38 * v * dt; o += d; P.forEach(q => { q.x -= d; if (q.h && q.x < 50 && q.x > 44 && !k.air && !q.got) k.hop(26); if (!q.got && Math.abs(q.x - k.x) < 10 && (!q.h || k.z > 12)) { q.got = 1; got = 1; k.glad = 0.7; } if (q.got) q.got += dt * 4; }); if (P[0].x < -14) { P.shift(); P.push({ x: P[P.length - 1].x + gap, h: Math.random() < 0.4 ? 1 : 0 }); } k.rot = 0.07; };
  s.under = (c, t, nap) => { for (let i = 0; i < 6; i++) { const x = ((i * 26 - o) % 156 + 156) % 156 - 18; line(c, [[clamp(x, 2, 118), G], [clamp(x + 15, 2, 118), G]], K, 2); } P.forEach(q => { const f = clamp(Math.pow(0.82, Math.max(0, q.x - 30) / gap), 0.3, 1), r = 7.5 * f, y = (q.h ? 34 : 64) - (q.got ? q.got * 14 - 14 : 0); if (q.x > 118 || q.got > 2.2 || q.x < 4) return; const w = nap || q.got ? 1 : Math.abs(Math.cos(t * 2.2 + q.x * 0.03)); c.beginPath(); c.ellipse(q.x, y, Math.max(1, r * w), r, 0, 0, TAU); c.fillStyle = Y; c.fill(); c.strokeStyle = K; c.lineWidth = 1.6; c.stroke(); }); };
});
mini('balance', s => { // steering a vector: keep it up there
  const k = s.add({ x: 60, y: G, w: 32, h: 30, c: B }), a = { v: 0.12, w: 0 }; let fall = 0; s.auto = [2.6, 4.4]; s.act = () => { a.w += any([-1, 1]) * rnd(2, 3); };
  s.pre = (dt, p, nap) => { if (nap) { a.v *= 0.99; a.w = 0; return; } k.tx = clamp(60 + a.v * 58 + a.w * 7, 28, 92); a.w += (-17 * a.v - 1.15 * a.w) * dt; a.v = clamp(a.v + a.w * dt, -0.85, 0.85); if (Math.abs(a.v) < 0.09 && Math.abs(a.w) < 0.3) k.glad = 0.25; k.eye = { x: k.x + 40 * Math.sin(a.v), y: 10 }; };
  s.over = c => { const y = topOf(k), x = k.x, L = 38; arrowTo(c, [x, y], [x + L * Math.sin(a.v), y - L * Math.cos(a.v)], R, 4.4); };
});
mini('bungee', s => { // with replacement: everyone you pick bounces right back
  const cr = [R, B, Y, K].map((c, i) => s.add({ x: 21 + i * 26, y: 28, w: 19, h: 18, c, shape: ['circ', 'rect', 'half', 'circ'][i] })); let j = null; s.floor = 0; s.auto = [1.7, 2.6]; s.act = () => { if (j) return; const i = pick([4, 3, 2, 1]); j = { i, y: 0, v: -90 }; };
  s.pre = (dt, p, nap) => { if (!j) return; j.v += (430 - Math.max(0, j.y - 16) * 26) * dt; j.y += j.v * dt; const c = cr[j.i]; if (j.y > 30) c.glad = 0.4; c.z = -j.y; if (j.y < 0 && j.v < 0 && j.deep) { c.z = 0; c.v_sq = -4; j = null; } else if (j.y > 34) j.deep = true; }; s.under = c => { line(c, [[4, 29], [116, 29]], K, 3); if (j && j.y > 4) { const x = cr[j.i].x, y = 29 + j.y - 20, P = []; for (let q = 0; q <= 10; q++) P.push([x + (q % 2 ? 3 : -3) * (y > 30 ? 1 : 0), 29 + (Math.max(29, y) - 29) * q / 10]); line(c, P, R, 1.8); } };
});
mini('boat', s => { // exactly three seats, no more and no fewer
  const X = [14, 36, 60, 84, 106], cr = X.map((x, i) => s.add({ x, y: 34, w: [20, 17, 14, 18, 12][i], h: [20, 17, 14, 18, 12][i], c: FOUR[i % 4] })), b = s.val(0, 40, 7); let on = [], away = false; s.floor = 0; s.auto = [2.6, 3.8];
  const e2 = w => { let best = [], ww = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) { best.push([i, j, k]); ww.push(w[i] * w[j] * w[k]); } return best[pick(ww)]; };
  s.act = () => { if (on.length) { on.forEach(i => cr[i].jumpTo(X[i], 34, 12)); on = []; return; } on = e2([5, 3, 1.5, 4, 1]); on.forEach((i, k) => s.after(k * 0.25, () => { const c = cr[i]; c.jumpTo(38 + k * 22, 73, 10); c.onland = () => { b.v_v = 34; c.glad = 1.4; }; })); };
  s.pre = (dt, p, nap) => on.forEach(i => { const c = cr[i]; if (!c.air) c.y = 73 + b.v + (nap ? 0 : Math.sin(s.t * 2) * 1.5); }); s.under = c => line(c, [[2, 34], [118, 34]], K, 2); s.over = (c, t, nap) => { const y = 68 + b.v + (nap ? 0 : Math.sin(t * 2) * 1.5); poly(c, [[18, y], [102, y], [90, y + 13], [30, y + 13]], R); const P = []; for (let x = 2; x <= 118; x += 3) P.push([x, 82 + 2 * Math.sin(x * 0.17 + (nap ? 0 : t * 2.4))]); c.fillStyle = B; c.beginPath(); c.moveTo(2, 90); P.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(118, 90); c.fill(); };
});
mini('twohump', s => { // one bell, two humps: cover both, or snuggle into one
  const g = (x, m, w) => Math.exp(-(((x - m) / w) ** 2) / 2), T = x => 36 * g(x, 34, 10) + 27 * g(x, 84, 11), k = new Crit({ c: B }), m = s.val(56, 30, 8), w = s.val(29, 30, 8), h = s.val(20, 30, 8); let st = 0; s.auto = [2.4, 3.6]; s.act = () => { st = (st + 1) % 3; [m.to, w.to, h.to] = [[56, 29, 20], [34, 9, 38], [84, 10, 30]][st]; k.glad = st ? 1 : 0.4; }; s.pre = (dt, p) => { k.x = m.v; k.y = 70; k.step(dt, p); };
  s.under = (c, t, nap) => { const area = (f, col) => { c.beginPath(); c.moveTo(3, G); for (let x = 3; x <= 117; x += 2) c.lineTo(x, G - f(x)); c.lineTo(117, G); c.closePath(); if (col) { c.fillStyle = col; c.fill(); } }; area(T, Y); area(x => h.v * g(x, m.v, w.v)); c.save(); c.globalAlpha = 0.86; c.fillStyle = B; c.fill(); c.restore(); area(T); c.strokeStyle = K; c.lineWidth = 1.8; dashed(c, () => c.stroke()); face(c, m.v, G - h.v * 0.5, clamp(w.v * 0.3, 3, 5), k, nap); };
});
mini('race', s => { // who comes in first, second, third?
  const cr = [R, B, Y].map((c, i) => s.add({ x: 13, y: 38 + i * 21, w: 16, h: 16, c, shape: ['circ', 'rect', 'half'][i] })); let V = null, O = []; s.floor = 0; s.auto = [3.6, 4.8]; s.act = () => { O = []; cr.forEach(c => { c.x = c.tx = 13; c.rot = 0; c.run = true; }); V = [1.25, 1, 0.85].map(m => m * rnd(20, 46)); };
  s.pre = (dt, p, nap) => { if (!V) return; cr.forEach((c, i) => { if (O.includes(i)) return; const v = V[i] * (1 + 0.4 * Math.sin(s.t * 3 + i * 2)); c.x += v * dt; c.tx = c.x; if (c.x > 97) { O.push(i); c.run = false; c.tx = 99; if (O.length === 1) c.glad = 2; c.hop(6); } }); if (O.length === 3) V = null; }; s.under = c => { [38, 59, 80].forEach(y => line(c, [[4, y], [86, y]], K, 1.6)); for (let j = 0; j < 15; j++) [0, 1].forEach(i => { if ((i + j) % 2) { c.fillStyle = K; c.fillRect(86 + i * 4, 20 + j * 4, 4, 4); } }); }; s.over = c => O.forEach((i, r) => say(c, r + 1 + '', 113, cr[i].y - 5, 14));
});
mini('lineup', s => { // sort them, then ask about the k-th
  const X = [16, 45, 74, 103], H = [40, 18, 32, 25], cr = H.map((h, i) => s.add({ x: X[i], y: G, w: 19, h, c: FOUR[i], shape: 'rect' })), f = s.val(16, 60, 11); let k = 0, st = 0; s.auto = [1.4, 2.2];
  s.act = () => { if (st === 0) { const o = cr.slice().sort((a, b) => a.th - b.th); o.forEach((c, i) => { if (Math.abs(c.tx - X[i]) > 3) c.jumpTo(X[i], G, 8 + i * 6); }); st = 1; k = -1; } else if (st < 4) { k = st - 1 + (st > 1 ? 1 : 0); f.to = X[k]; const o = cr.find(c => Math.abs(c.tx - X[k]) < 3); if (o) { o.glad = 1; o.v_sq = 3; } st++; } else { st = 0; cr.forEach(c => { c.th = rnd(15, 44); }); const p = shuffle(X); cr.forEach((c, i) => c.jumpTo(p[i], G, 10)); } }; s.over = c => { if (st > 1) poly(c, [[f.v, 23], [f.v - 6, 13], [f.v + 6, 13]], R); };
});
mini('cdf', s => { // pick a height, walk over to the curve, drop
  const F = x => 1 / (1 + Math.exp(-(x - 62) / 11)), yy = u => 68 - 54 * u, k = s.add({ x: 10, y: 40, w: 14, h: 14, c: R, legs: false }), N = []; let st = 0, u = 0.5; s.floor = 0; s.auto = [2, 2.8]; s.act = () => { if (st) return; u = rnd(0.05, 0.95); k.x = k.tx = 11; k.y = yy(u) + 7; st = 1; };
  s.pre = (dt, p, nap) => { if (st === 1) { k.x += 62 * dt; k.tx = k.x; if (F(k.x) >= u) { st = 2; k.jumpTo(k.x, 80, 3); k.onland = () => { N.push(k.x); if (N.length > 26) N.shift(); k.glad = 0.8; st = 0; }; } } }; s.under = c => { line(c, [[8, 10], [8, 82], [118, 82]], K, 2); const P = []; for (let x = 12; x <= 116; x += 3) P.push([x, yy(F(x))]); line(c, P, B, 3); if (st === 1) dashed(c, () => line(c, [[8, k.y - 7], [k.x, k.y - 7]], K, 1.3), [2, 3]); N.forEach(x => line(c, [[x, 83], [x, 88]], R, 1.6)); };
});
mini('curtains', s => { // only what lands between the curtains counts
  const a = s.val(34, 60, 10), b = s.val(88, 60, 10), k = s.add({ x: 60, y: G, w: 64, h: 44, c: Y }); let D = []; s.auto = [2, 3.2]; s.act = () => { a.to = rnd(14, 52); b.to = a.to + rnd(26, 104 - a.to - 6); k.glad = 0.8; }; k.eye = null;
  SHAPE.bell = (c, w, h) => { c.moveTo(-w * 0.8, 0); for (let x = -w * 0.8; x <= w * 0.8; x += 3) c.lineTo(x, -h * Math.exp(-((x / w * 3.4) ** 2) / 2)); c.lineTo(w * 0.8, 0); c.closePath(); }; EYE.bell = 0.42; k.shape = 'bell'; k.legs = false; s.post = (dt, p, nap) => { if (!nap && Math.random() < dt * 5) D.push({ x: clamp(60 + 17 * (Math.random() + Math.random() + Math.random() - 1.5) * 1.7, a.to + 4, b.to - 4), y: 4, v: 0 }); D.forEach(d => { d.v += 260 * dt; d.y += d.v * dt; }); D = D.filter(d => d.y < 78); };
  s.over = c => { D.forEach(d => disc(c, d.x, d.y, 2.6, K)); [[2, a.v], [b.v, 118]].forEach(q => { if (q[1] - q[0] < 2) return; c.fillStyle = R; c.fillRect(q[0], 8, q[1] - q[0], 72); for (let x = q[0] + 6; x < q[1] - 1; x += 7) line(c, [[x, 10], [x, 78]], '#a81c14', 1.4); }); line(c, [[2, 8], [118, 8]], K, 3); };
});
mini('toss', s => { // throw at random, then lean toward whatever paid off
  const k = s.add({ x: 28, y: G, w: 26, h: 26, c: B, shape: 'half' }), m = s.val(52, 26, 9); let b = null, bx = 95, n = 0; s.auto = [1.1, 1.6]; s.act = () => { if (b) return; b = { u: 0, x: clamp(m.v + rnd(-26, 26), 44, 114) }; k.v_sq = -3; };
  s.pre = dt => { if (b) { b.u += dt * 1.9; if (b.u >= 1) { const hit = Math.abs(b.x - bx) < 13; if (hit) { k.glad = 1; k.hop(8); n++; } m.to += (b.x - m.to) * (hit ? 0.55 : 0.08 * Math.sign(-1)); m.to = clamp(m.to, 50, 108); if (n > 5) { n = 0; bx = bx > 80 ? 60 : 98; } b = null; } } k.eye = { x: bx, y: 70 }; };
  s.under = c => { line(c, [[bx - 11, G - 15], [bx - 8, G - 1], [bx + 8, G - 1], [bx + 11, G - 15]], K, 2.6); poly(c, [[m.v, 13], [m.v - 5, 5], [m.v + 5, 5]], R); dashed(c, () => line(c, [[m.v - 22, 14], [m.v + 22, 14]], R, 1.8)); if (b) { const x0 = 38, y0 = 55; disc(c, x0 + (b.x - x0) * b.u, y0 + (G - 8 - y0) * b.u - 130 * b.u * (1 - b.u) * 0.9, 4.4, R); } };
});
mini('normball', s => { // steepest, but in what space? it depends on the shape of your box
  const p = s.val(2, 50, 12), k = s.add({ x: 60, y: 54, w: 17, h: 17, c: R, legs: false }); let i = 0, a = 0.35; s.floor = 0; s.auto = [1.9, 2.8]; const S = [1, 2, 9]; s.act = () => { i = (i + 1) % 3; p.to = S[i]; if (i === 0) a = any([0.35, 1.2, 2, 2.8, -0.4]); k.glad = 0.5; }; const at = q => { const c = Math.cos(q), d = Math.sin(q), P = clamp(p.v, 1, 9), n = Math.pow(Math.abs(c) ** P + Math.abs(d) ** P, 1 / P); return [60 + 33 * c / n, 46 - 33 * d / n]; };
  const best = () => { let b = -1e9, z = [0, 0]; for (let q = 0; q < TAU; q += 0.05) { const e = at(q), v = (e[0] - 60) * Math.cos(a) - (e[1] - 46) * Math.sin(a); if (v > b) { b = v; z = e; } } return z; }; const X = s.val(60, 70, 11), Z = s.val(46, 70, 11); s.pre = () => { const z = best(); X.to = 60 + (z[0] - 60) * 0.78; Z.to = 46 + (z[1] - 46) * 0.78; k.x = k.tx = X.v; k.y = Z.v + 8.5; k.eye = { x: 60 + 90 * Math.cos(a), y: 46 - 90 * Math.sin(a) }; };
  s.under = c => { const P = []; for (let q = 0; q <= TAU; q += 0.08) P.push(at(q)); poly(c, P, Y); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); arrowTo(c, [60, 46], [60 + 44 * Math.cos(a), 46 - 44 * Math.sin(a)], K, 1.8); };
});
mini('blackbox', s => { // no peeking: poke it and see what comes out
  const k = s.add({ x: 20, y: G, w: 20, h: 22, c: R, shape: 'half' }), b = s.add({ x: 74, y: G, w: 46, h: 42, c: K, shape: 'rect', legs: false }), n = s.val(0, 90, 10); let v = 3; s.auto = [1.8, 2.8]; b.blind = true; s.act = () => { n.to = 0; k.tx = 40; s.seq([0.45, () => { b.v_sq = -5; k.hop(5); k.tx = 24; }], [0.8, () => { v = 1 + Math.floor(Math.random() * 9); n.to = 1; b.blind = false; b.glad = 0; if (v > 6) k.glad = 1.2; }], [1.7, () => { b.blind = true; }]); };
  s.over = c => { const y = topOf(b); if (n.v > 0.05) { line(c, [[74, y], [74, y - 14 * n.v]], K, 2); disc(c, 74, y - 14 * n.v - 8, 10 * clamp(n.v, 0, 1.2), Y); if (n.v > 0.6) say(c, '' + v, 74, y - 14 * n.v - 3.4, 14); } if (b.blind) say(c, '?', 74, G - 13, 25, W); };
});
mini('jar', s => { // a finite jar: every marble you take out settles the average a little more
  const V = Array.from({ length: 9 }, () => rnd(0, 1)), mu = V.reduce((a, b) => a + b, 0) / 9, k = s.add({ x: 98, y: G, w: 22, h: 23, c: B }); let o = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]), n = 0; const e = s.val(0.5, 60, 10), M = o.map(() => 0); s.auto = [0.8, 1.2]; const Q = i => [16 + (i % 3) * 12 + (Math.floor(i / 3) % 2 ? 3 : 0), G - 8 - Math.floor(i / 3) * 10];
  s.act = () => { if (n === 9) { n = 0; o = shuffle(o); M.fill(0); e.to = 0.5; return; } M[o[n]] = 0.01; n++; e.to = o.slice(0, n).reduce((a, i) => a + V[i], 0) / n; if (n === 9) { k.glad = 1.5; k.hop(10); } }; s.pre = dt => { M.forEach((m, i) => { if (m) M[i] = Math.min(1, m + dt * 2.2); }); k.eye = { x: 66, y: 60 - e.v * 40 }; };
  s.under = c => { line(c, [[9, 34], [9, G - 1], [47, G - 1], [47, 34]], K, 2.4); V.forEach((v, i) => { const q = Q(i), m = M[i]; if (m >= 1) return; disc(c, q[0] + 45 * m, q[1] - 60 * m * (1.6 - m), 5, v > 0.66 ? R : v > 0.33 ? Y : B); }); line(c, [[68, 14], [68, 74]], K, 2.2); dashed(c, () => line(c, [[60, 74 - 60 * mu], [76, 74 - 60 * mu]], K, 1.8)); disc(c, 68, 74 - 60 * e.v, 5.5, R); };
});
mini('straddle', s => { // one foot either side, and compare with what the gradient says
  const f = x => 70 - 20 * Math.sin((x - 8) / 30), w = s.val(24, 40, 9), X = s.val(46, 40, 11), k = s.add({ x: 46, y: 40, w: 27, h: 25, c: R, shape: 'nabla', deco: nablaInk, legs: false }); s.floor = 0; let st = 0; s.auto = [1.5, 2.4]; s.act = () => { st = (st + 1) % 3; w.to = [24, 12, 4][st]; if (!st) X.to = rnd(32, 88); if (st === 2) k.glad = 1; }; s.pre = () => { const y = (f(X.v - w.v) + f(X.v + w.v)) / 2; k.x = k.tx = X.v; k.y = y - 17; k.rot = Math.atan2(f(X.v + w.v) - f(X.v - w.v), 2 * w.v) * 0.5; };
  s.under = c => { const P = []; for (let x = 4; x <= 116; x += 3) P.push([x, f(x)]); line(c, P, B, 3); const a = [X.v - w.v, f(X.v - w.v)], b = [X.v + w.v, f(X.v + w.v)], sl = (b[1] - a[1]) / (b[0] - a[0]); line(c, [[X.v, k.y - 3], [a[0], a[1] - 1]], K, 2.4); line(c, [[X.v, k.y - 3], [b[0], b[1] - 1]], K, 2.4); line(c, [[a[0] - 10, a[1] - 10 * sl], [b[0] + 10, b[1] + 10 * sl]], K, 1.8); disc(c, a[0], a[1], 3, K); disc(c, b[0], b[1], 3, K); };
});
mini('whatif', s => { // what if I had taken the other road?
  const k = s.add({ x: 14, y: G - 18, w: 19, h: 19, c: B }), g = s.add({ x: 14, y: G - 18, w: 0, h: 0, c: DIM }); let i = 1; s.floor = 0; s.auto = [3.2, 4.4]; const up = [98, 40], dn = [98, G]; s.act = () => { i = -i; [k, g].forEach(q => { q.x = q.tx = 14; q.y = G - 18; }); g.size(0); k.tx = 50; s.seq([0.6, () => { g.x = g.tx = 50; g.size(19); const a = i > 0 ? up : dn, b = i > 0 ? dn : up; k.jumpTo(a[0], a[1], 8); g.jumpTo(b[0], b[1], 8); }], [1.4, () => { g.glad = 1.4; k.eye = { x: g.x, y: g.y }; }], [2.8, () => { k.eye = null; }]); };
  s.under = c => { curve(c, [2, G - 18], [44, G - 18], [58, G - 18], K, 2); curve(c, [54, G - 18], [72, 42], [118, 40], K, 2); dashed(c, () => curve(c, [54, G - 18], [72, G], [118, G], K, 2)); if (g.w > 12 && g.x > 80) { say(c, '?', g.x + 1, topOf(g) - 4, 13); star(c, 112, (g.y) - 9, 4.5); } };
});
mini('heaptree', s => { // change one leaf and only its ancestors need to know
  const P = [[60, 24], [34, 50], [86, 50], [18, 78], [48, 78], [72, 78], [102, 78]], w = [0, 0, 0, 3, 5, 2, 6]; const z = v => 9 + v * 0.75, sum = () => { for (let i = 2; i >= 0; i--) w[i] = w[2 * i + 1] + w[2 * i + 2]; }; sum(); const cr = P.map((q, i) => s.add({ x: q[0], y: q[1], w: z(w[i]), h: z(w[i]), c: i ? (i < 3 ? B : R) : K, legs: false })); let hot = -1; s.floor = 0; s.auto = [1.8, 2.6];
  s.act = () => { let i = 3 + Math.floor(rnd(0, 4)), d = 0; w[i] = Math.floor(rnd(1, 9)); sum(); while (true) { const j = i; s.after(d, () => { hot = j; cr[j].size(z(w[j])); cr[j].hop(4).glad = 0.6; }); d += 0.28; if (!i) break; i = (i - 1) >> 1; } s.after(d, () => { hot = -1; }); }; s.under = c => { for (let i = 1; i < 7; i++) { const p = P[(i - 1) >> 1]; line(c, [[P[i][0], P[i][1] - 6], [p[0], p[1] - 6]], hot >= 0 && (hot === (i - 1) >> 1) ? Y : K, hot === (i - 1) >> 1 ? 3.6 : 2); } };
});
mini('checkpoint', s => { // leave a flag now and then, and you can always walk backwards
  const X = i => 12 + i * 12, k = s.add({ x: 12, y: G, w: 17, h: 17, c: R }); let i = 0, F = [], b = 9, st = 0; s.auto = [0.22, 0.34]; const lit = []; s.act = () => { if (st === 0) { if (i % 3 === 0) F.push(i); if (i === 8) { st = 1; b = 8; lit.push(8); k.glad = 0.8; return; } i++; } else { if (i === b) { lit.push(b); k.v_sq = 2; b--; if (b < 0) { st = 0; i = 0; F = []; lit.length = 0; k.jumpTo(12, G, 20); k.glad = 1; return; } if (b % 3 === 0 || i > b) i = b - b % 3; } else i++; } k.tx = X(i); }; for (let q = 0; q < 6; q++) s.act();
  s.under = c => { F.forEach(f => { line(c, [[X(f), G], [X(f), 44]], K, 1.8); poly(c, [[X(f), 44], [X(f) + 11, 48.5], [X(f), 53]], Y); }); for (let q = 0; q < 9; q++) disc(c, X(q), 26, 3.8, lit.includes(q) ? B : DIM); if (st) arrowTo(c, [104, 14], [84, 14], K, 1.8); };
});
mini('twins', s => { // the function and its gradient, neck and neck
  const a = s.add({ x: 12, y: 42, w: 18, h: 18, c: B }), b = s.add({ x: 105, y: G, w: 23, h: 21, c: R, shape: 'nabla', deco: nablaInk }); let u = 0, v = 0, d = 1; s.auto = [2.6, 3.8]; s.act = () => { v = 0.62; d = u > 0.5 ? -1 : 1; [a, b].forEach(k => { k.run = true; }); }; s.pre = dt => { if (!v) return; u = clamp(u + d * v * dt, 0, 1); a.x = a.tx = 12 + 96 * u; b.x = b.tx = 105 - 90 * u; if (u === 0 || u === 1) { v = 0; [a, b].forEach(k => { k.run = false; k.hop(8).glad = 1.1; }); } };
  s.under = c => { line(c, [[2, 42], [118, 42]], K, 2); line(c, [[2, 14], [2, 80]], K, 2.4); line(c, [[118, 14], [118, 80]], K, 2.4); [22, 60].forEach((y, i) => { for (let j = 0; j < 9; j++) if (Math.abs(12 + j * 12 - (i ? b.x : a.x)) > 11) disc(c, 12 + j * 12, y + 11, 1.3, K); }); };
});
mini('chef', s => { // looking for one recipe with no memory of where you already looked
  const X = [46, 72, 98], L = X.map(() => s.val(0, 110, 11)), k = s.add({ x: 18, y: G, w: 23, h: 23, c: R }); let hid = 1, i = 0; s.auto = [1.2, 1.8]; s.act = () => { L.forEach(l => { l.to = 0; }); i = pick([Math.sqrt(5), Math.sqrt(3), 1]); k.tx = X[i] - 20; s.after(0.45, () => { L[i].to = 1; k.hop(5); if (i === hid) { k.glad = 1.4; s.after(0.9, () => { hid = pick([5, 3, 1]); }); } }); }; k.deco = (c, o) => { const y = -o.h; box(c, 0, y + 5, 17, 5, W, K); [[-6, 0], [6, 0], [0, -3]].forEach(q => { disc(c, q[0], y - 3 + q[1], 5.6, W); }); c.beginPath(); c.arc(-6, y - 3, 5.6, 2.2, 4.8); c.arc(0, y - 6, 5.6, 3.6, 5.8); c.arc(6, y - 3, 5.6, 4.7, 7.2); c.strokeStyle = K; c.lineWidth = 1.5; c.stroke(); };
  s.under = c => X.forEach((x, j) => { box(c, x, G - 1, 20, 15, K); line(c, [[x - 13, G - 12], [x + 13, G - 12]], K, 2.6); if (L[j].v > 0.4 && j === hid) star(c, x, G - 23, 6.5); const y = G - 17 - L[j].v * 20; line(c, [[x - 11, y], [x + 11, y]], B, 3.4); disc(c, x, y - 4, 2.4, B); });
});
mini('notp', s => { // standing where p is highest is not the best place to stand
  const p = x => 30 * Math.exp(-(((x - 40) / 17) ** 2) / 2), F = x => 4 + 30 / (1 + Math.exp(-(x - 74) / 7)), q = x => p(x) * F(x) / 5.4, k = s.add({ x: 40, y: G - 30, w: 17, h: 17, c: R }); let good = false; s.auto = [1.8, 2.8]; let pk = 40; for (let x = 40; x < 100; x++) if (q(x) > q(pk)) pk = x; s.act = () => { good = !good; const x = good ? pk : 40; k.jumpTo(x, G - (good ? q(pk) : p(40)), 12); k.onland = () => { if (good) k.glad = 1.2; else k.v_sq = -5; }; };
  s.under = c => { const A = (f, col) => { c.beginPath(); c.moveTo(3, G); for (let x = 3; x <= 117; x += 2) c.lineTo(x, G - f(x)); c.lineTo(117, G); c.closePath(); c.fillStyle = col; c.fill(); }; A(good ? q : p, good ? B : DIM); const P = []; for (let x = 3; x <= 117; x += 3) P.push([x, G - F(x)]); line(c, P, Y, 3.2); const D = []; for (let x = 3; x <= 117; x += 3) D.push([x, G - p(x)]); dashed(c, () => line(c, D, K, 1.6)); }; s.over = (c, t) => { if (!good && !k.air) say(c, 'p?', k.x + 17, topOf(k) + 2, 12); };
});
mini('peg', s => { // the units do not match, so you need something in between
  const k = s.add({ x: 24, y: 40, w: 20, h: 20, c: R, shape: 'rect', legs: false }), ad = s.val(0, 80, 10); let st = 0; s.auto = [1.3, 1.9]; s.act = () => { st = (st + 1) % 4; if (st === 1) { k.jumpTo(74, 57, 18); k.onland = () => { k.v_sq = -8; k.jumpTo(24, 40, 22); }; } else if (st === 2) ad.to = 1; else if (st === 3) { k.jumpTo(74, 70, 26); k.onland = () => { k.glad = 1.4; }; } else { k.jumpTo(24, 40, 14); ad.to = 0; } };
  s.floor = 0; s.under = c => { line(c, [[8, 41], [40, 41]], K, 2); c.fillStyle = B; c.fillRect(50, 57, 48, 28); c.beginPath(); c.arc(74, 57, 13, 0, Math.PI); c.fillStyle = PAPER; c.fill(); const y = 57 - (1 - ad.v) * 60; if (ad.v > 0.05) { c.beginPath(); c.arc(74, y, 12.6, 0, Math.PI); c.lineTo(74 - 12.6, y); c.closePath(); c.fillStyle = Y; c.fill(); c.fillStyle = PAPER; c.fillRect(63.6, y - 0.5, 20.8, 7); } }; const d = k.draw.bind(k); k.draw = (c, t, n) => { c.save(); if (st === 3 && !k.air) { k.y = 63; } d(c, t, n); c.restore(); };
});
mini('puppet', s => { // move the outer one and the inner one follows
  const o = s.val(60, 40, 9), k = s.add({ x: 60, y: 28, w: 26, h: 20, c: K, shape: 'half', legs: false }), p = s.add({ x: 60, y: 74, w: 19, h: 20, c: R }); let a = 0; s.auto = [1.3, 2.2]; s.act = () => { o.to = rnd(28, 92); s.after(0.35, () => { p.hop(7).glad = 0.7; }); }; s.pre = () => { k.x = k.tx = o.v; p.tx = o.v; k.eye = { x: p.x, y: 80 }; p.rot = clamp((o.v - p.x) * 0.02, -0.4, 0.4); p.y = 76 + 0; };
  s.floor = 82; p.y = 82; s.under = c => { const y = 34, t = p.y - p.z - p.lift - p.h; line(c, [[k.x - 16, y], [k.x + 16, y]], K, 3); [[-14, -8], [0, 0], [14, 8]].forEach(q => line(c, [[k.x + q[0], y], [p.x + q[1], t + (q[1] ? 9 : 1)]], K, 1.3)); };
});
mini('unroll', s => { // a grid is a line, folded
  const o = s.val(0, 38, 9); let on = false; const k = new Crit({ c: K }); s.auto = [2.2, 3.2]; s.act = () => { on = !on; o.to = on ? 1 : 0; k.glad = 0.8; }; s.pre = (dt, p) => { k.x = 60; k.y = 50; k.step(dt, p); };
  s.under = (c, t, nap) => { for (let i = 0; i < 9; i++) { const u = clamp(o.v * 1.6 - (2 - Math.floor(i / 3)) * 0.3, 0, 1.05), x0 = 44 + (i % 3) * 16, y0 = 44 + Math.floor(i / 3) * 16, x1 = 11 + i * 12.2, y1 = 74, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(Math.min(1, u) * Math.PI) * 10, z = 14 - 3 * u; box(c, x, y + z / 2, z, z, COL[Math.floor(i / 3)]); if (i % 4 === 0) face(c, x, y - 1, 2.2, k, nap); else disc(c, x, y, 1.4, K); } };
});
mini('duck', s => { // the product of everyone but me
  const X = [16, 38, 60, 82, 104], cr = X.map((x, i) => s.add({ x, y: G, w: 18, h: 30, c: FOUR[i % 4], shape: 'rect' })); let i = 0; s.auto = [0.55, 0.85]; s.act = () => { cr[i].th = 30; i = (i + 1) % 5; cr[i].th = 9; }; cr[0].th = 9;
  s.over = c => { const y = 30, g = (a, b, col) => { if (b > a) { line(c, [[a, y + 5], [a, y], [b, y], [b, y + 5]], col, 2.6); } }; g(7, X[i] - 13, R); g(X[i] + 13, 113, B); };
});
mini('costume', s => { // take off the disguise and it is the same critter
  const a = s.add({ x: 32, y: G, w: 30, h: 30, c: B }), b = s.add({ x: 86, y: G, w: 30, h: 30, c: B }), m = s.val(1, 60, 8); let on = true; s.auto = [2, 3.2]; s.act = () => { on = !on; m.to = on ? 1 : 0; [a, b].forEach(k => { k.v_sq = on ? -2 : 3; if (!on) k.glad = 1.4; }); if (!on) s.after(0.4, () => { a.hop(8); b.hop(8); }); };
  s.over = c => { const u = 1 - clamp(m.v, 0, 1.1), x = b.x + u * 18, y = topOf(b) - u * 26; c.save(); c.globalAlpha = clamp(1.4 - u, 0, 1); box(c, x, y + 3, 30, 4, K); box(c, x, y, 19, 15, K); box(c, x, y, 19, 4, R); const q = topOf(b) + 19 + u * 14; [-1, 1].forEach(i => curve(c, [b.x - u * 14, q], [b.x - u * 14 + i * 6, q + 5], [b.x - u * 14 + i * 11, q - 2], K, 3.6)); c.restore(); say(c, '=', 59, G - 13, 19); };
});
mini('trenchcoat', s => { // definitely one deep network and not three layers of inference
  const w = s.val(0, 60, 5), k = [0, 1, 2].map(i => new Crit({ c: [R, B, Y][i], w: 23, h: 21, legs: false, shape: i ? 'rect' : 'circ' })), o = s.val(0, 60, 9); let x = 60, d = 1; s.auto = [2.6, 4]; s.act = () => { w.v_v = any([-26, 26]); o.to = 1; s.after(1.3, () => { o.to = 0; }); };
  s.pre = (dt, p, nap) => { if (!nap) x += d * 9 * dt; if (x > 78) d = -1; if (x < 42) d = 1; k.forEach((q, i) => { q.x = q.tx = x + w.v * (2 - i) * 0.55 + (nap ? 0 : Math.sin(s.t * 2.4) * (2 - i) * 1.2); q.y = G - 6 - (2 - i) * 19; q.step(dt, p); if (o.to && i) q.blink = 1; }); };
  s.under = (c, t, nap) => { const g = Math.sin(t * 7) * 3 * (nap ? 0 : 1), a = k[2], b = k[0]; line(c, [[a.x - 6, G - 7], [a.x - 6 + g, G - 1]], K, 2.6); line(c, [[a.x + 6, G - 7], [a.x + 6 - g, G - 1]], K, 2.6); k.slice().reverse().forEach(q => q.draw(c, t, nap)); const u = 13 * clamp(o.v, 0, 1), m = k[1]; [-1, 1].forEach(i => poly(c, [[b.x + i * 2, b.y - 5], [b.x + i * 11, b.y - 6], [m.x + i * 15, m.y - 10], [a.x + i * 17, a.y + 1], [a.x + i * (1 + u), a.y + 1], [m.x + i * (0.5 + u), m.y - 10]], '#8a7a5c')); if (u < 5) [0.3, 0.6].forEach(f => disc(c, m.x + (a.x - m.x) * f + 4, m.y - 8 + 22 * f, 1.6, K)); box(c, b.x, topOf(b) + 3, 28, 3.4, K); box(c, b.x, topOf(b) + 1, 17, 9, K); };
});
mini('mirror', s => { // one extra bit for the sign, and below zero is no trouble at all
  const u = s.val(1, 60, 9), z = s.val(15, 60, 10), k = new Crit({ c: R }); let sg = 1; s.floor = 0; s.auto = [1.3, 2]; s.act = () => { if (Math.random() < 0.6) { sg = -sg; u.to = sg; } else z.to = any([7, 14, 22, 27]); k.glad = 0.6; }; s.pre = (dt, p) => { k.x = 60; k.y = 45 - 20 * u.v; k.c = u.v > 0 ? R : B; k.step(dt, p); };
  s.under = (c, t, nap) => { line(c, [[6, 45], [96, 45]], K, 2); const v = Math.abs(u.v) < 0.12 ? 0.12 * Math.sign(u.v || 1) : u.v; c.save(); c.translate(52, 45); c.scale(1, v); const h = z.v, w = z.v; line(c, [[-w * 0.2, -5], [-w * 0.2, -1]], K, 2.2); line(c, [[w * 0.2, -5], [w * 0.2, -1]], K, 2.2); c.beginPath(); c.ellipse(0, -5 - h / 2 * 1.2, w * 0.6, h * 0.6, 0, 0, TAU); c.fillStyle = k.c; c.fill(); face(c, 0, -5 - h * 0.7, clamp(h * 0.16, 1.6, 4), k, nap); c.restore(); say(c, u.v > 0 ? '+' : '\u2212', 107, 51, 21, u.v > 0 ? R : B); };
});
mini('reweigh', s => { // draw from the wrong hill, then fix it with weights
  const g = (x, m) => Math.exp(-(((x - m) / 17) ** 2) / 2), D = []; let grown = false; s.auto = [0.9, 1.3]; s.act = () => { if (D.length === 6 && !grown) { grown = true; D.forEach(d => { const w = clamp(g(d.tx, 78) / g(d.tx, 46), 0.12, 6); d.size(clamp(11 * Math.sqrt(w), 5, 25)); if (w > 1) d.glad = 1.4; }); return; } if (grown) { grown = false; D.forEach(d => d.size(0)); s.after(0.5, () => { D.length = 0; s.cr = []; }); return; } for (let i = 0; i < 2; i++) { const x = clamp(46 + 21 * (Math.random() + Math.random() + Math.random() - 1.5) * 1.5, 12, 104); const d = s.add({ x, y: G, w: 11, h: 11, c: COL[D.length % 3], z: 60 + i * 20, air: true }); D.push(d); } };
  s.under = c => { const P = m => { const L = []; for (let x = 3; x <= 117; x += 3) L.push([x, 56 - 40 * g(x, m)]); return L; }; line(c, P(46), B, grown ? 1.4 : 3); dashed(c, () => line(c, P(78), R, grown ? 3 : 1.8)); };
});
mini('balloon', s => { // too big to square, so let some air out first
  const k = s.add({ x: 60, y: G, w: 26, h: 26, c: R }); let st = 0; s.auto = [1.1, 1.6]; s.act = () => { st = (st + 1) % 5; if (st < 4) { k.size(26 + st * 14); k.v_sq = 2; } else { k.size(26); k.glad = 1.4; k.hop(16); } }; s.post = (dt, p, nap) => { if (st === 3 && !nap) k.rot = Math.sin(s.t * 40) * 0.03; else k.rot = 0; };
  s.over = c => { if (st === 3) [-1, 1].forEach(i => [0, 1].forEach(j => { const x = 60 + i * 41; line(c, [[x, 34 + j * 16], [x + i * 8, 31 + j * 16]], K, 2); })); if (st === 4 && k.w > 32) [-5, 0, 5].forEach(y => line(c, [[60 + k.w / 2 + 6, 52 + y], [60 + k.w / 2 + 17, 52 + y * 2]], K, 1.8)); };
});
mini('umbrella', s => { // inclusive keeps everybody dry; exclusive picks a favorite
  const a = s.add({ x: 36, y: G, w: 22, h: 22, c: R }), b = s.add({ x: 84, y: G, w: 20, h: 20, c: B, shape: 'half' }), x = s.val(60, 50, 10), w = s.val(48, 50, 9); let st = 0, D = []; s.auto = [2.2, 3.4]; s.act = () => { st = (st + 1) % 3; x.to = [60, 36, 84][st]; w.to = [48, 19, 19][st]; [a, b].forEach((k, i) => { const dry = !st || st === i + 1; k.th = k.tw = dry ? 22 : 18; if (dry) k.glad = 1; k.wet = !dry; }); };
  const roof = X => { const d = (X - x.v) / w.v; return Math.abs(d) < 1 ? 38 - 15 * Math.sqrt(1 - d * d) : 200; }; s.post = (dt, p, nap) => { if (!nap && Math.random() < dt * 34) D.push({ x: rnd(3, 117), y: 0 }); D.forEach(d => { d.y += 105 * dt; }); D = D.filter(d => d.y < Math.min(G, roof(d.x)) && !(Math.abs(d.x - a.x) < 10 && d.y > topOf(a)) && !(Math.abs(d.x - b.x) < 10 && d.y > topOf(b))); };
  s.under = c => { D.forEach(d => line(c, [[d.x, d.y], [d.x, d.y + 5]], B, 1.4)); line(c, [[x.v, 26], [x.v, 60]], K, 2.4); c.beginPath(); c.ellipse(x.v, 38, w.v, 17, 0, Math.PI, TAU); c.closePath(); c.fillStyle = Y; c.fill(); c.strokeStyle = K; c.lineWidth = 1.8; c.stroke(); [-0.35, 0.35].forEach(q => curve(c, [x.v, 21], [x.v + w.v * q * 1.2, 24], [x.v + w.v * q, 38], K, 1.3)); };
});
mini('sidestep', s => { // one small step off the real line tells you the slope
  const o = s.val(0, 70, 10), k = s.add({ x: 44, y: 66, w: 21, h: 22, c: B, shape: 'half' }); let on = false; s.floor = 0; s.auto = [1.5, 2.4]; s.act = () => { on = !on; o.to = on ? 1 : 0; k.hop(8); if (on) s.after(0.5, () => { k.glad = 1; }); }; s.pre = () => { k.x = k.tx = 44 + 19 * o.v; k.y = 69 - 21 * o.v; k.tw = 21 - 3 * o.v; };
  s.under = c => { poly(c, [[4, 70], [96, 70], [117, 34], [25, 34]], DIM); line(c, [[2, 70], [100, 70]], K, 2.4); arrowTo(c, [12, 70], [36, 28], R, 2.2); say(c, 'i', 26, 28, 14, R); if (o.v > 0.1) dashed(c, () => line(c, [[44, 70], [44 + 19 * o.v, 70 - 21 * o.v]], K, 1.6)); c.beginPath(); c.ellipse(44, 70, 8, 2.6, 0, 0, TAU); c.fillStyle = K; c.fill(); };
});
mini('throne', s => { // a stream of challengers, and one seat
  let king = s.add({ x: 92, y: 60, w: 20, h: 20, c: R }), best = 1.2, W0 = 1; s.auto = [1.7, 2.5]; s.act = () => { const u = s.add({ x: -8, tx: 58, y: G, w: 18, h: 18, c: any(FOUR), shape: any(['circ', 'rect', 'half']) }), g = gumbel(); s.after(0.75, () => { u.v_sq = -5; const win = g > best; s.after(0.15, () => { if (win) { best = g; const o = king; king = u; u.jumpTo(92, 60, 26); u.glad = 1.5; o.jumpTo(132, G, 24); s.after(1, () => { s.cr = s.cr.filter(q => q !== o); }); } else { best -= 0.12; u.hop(clamp(8 + g * 6, 3, 26)); s.after(0.5, () => { u.tx = -20; }); s.after(1.3, () => { s.cr = s.cr.filter(q => q !== u); }); } }); }); };
  s.under = c => { box(c, 92, G, 32, 19, Y); line(c, [[108, G - 18], [108, 28]], Y, 5); disc(c, 108, 27, 4, R); }; s.over = c => { const y = topOf(king) + 1, x = king.x; poly(c, [[x - 7, y], [x - 8, y - 9], [x - 3, y - 5], [x, y - 10], [x + 3, y - 5], [x + 8, y - 9], [x + 7, y]], Y); c.strokeStyle = K; c.lineWidth = 1.2; c.stroke(); };
});
mini('rant', s => { // neat rows, and half of them wasted
  const k = s.add({ x: 20, y: G, w: 26, h: 28, c: R, shape: 'half' }), P = Array.from({ length: 16 }, (_, i) => { const gx = 56 + (i % 4) * 16, gy = 24 + Math.floor(i / 4) * 14; return { gx, gy, x: s.val(gx, 50, 8), y: s.val(gy, 50, 8) }; }); let mad = true; s.auto = [2, 3.2]; s.act = () => { if (mad) { k.v_sq = -5; k.hop(16); k.onland = () => { mad = false; k.glad = 1.2; P.forEach(q => { q.x.to = rnd(50, 112); q.y.to = rnd(18, 70); }); }; } else { mad = true; P.forEach(q => { q.x.to = q.gx; q.y.to = q.gy; }); } }; s.post = (dt, p, nap) => { k.tx = 20 + (mad && !nap ? Math.sin(s.t * 26) * 1.2 : 0); k.eye = { x: 80, y: 50 }; };
  s.under = c => { P.forEach(q => { disc(c, q.x.v, q.y.v, 2.8, B); line(c, [[q.x.v, G + 2], [q.x.v, G + 7]], K, 1.6); }); }; s.over = (c, t, nap) => { if (!mad || k.air) return; const y = topOf(k); [-1, 1].forEach(i => line(c, [[k.x + i * 10, y + 5.5], [k.x + i * 2.5, y + 8.5]], K, 2.6)); if (!nap) [-1, 1].forEach(i => { const u = (t * 1.4 + (i + 1) * 0.25) % 1; curve(c, [k.x + i * 8, y - 2 - u * 8], [k.x + i * 13, y - 6 - u * 8], [k.x + i * 9, y - 10 - u * 8], K, 1.7); }); c.beginPath(); c.ellipse(k.x, k.y - k.lift - 6, 4.4, 2.6 + Math.abs(Math.sin(t * 13)) * 1.6, 0, 0, TAU); c.fillStyle = K; c.fill(); };
});
mini('hug', s => { // near enough, everything is a parabola
  const f = x => 46 + 13 * Math.sin(x / 13) + 7 * Math.sin(x / 7.3 + 1), d1 = x => Math.cos(x / 13) + 7 / 7.3 * Math.cos(x / 7.3 + 1), d2 = x => -Math.sin(x / 13) / 13 - 7 / 53.3 * Math.sin(x / 7.3 + 1), X = s.val(40, 26, 9), k = s.add({ x: 40, y: 40, w: 17, h: 17, c: R, legs: false }); s.floor = 0; s.auto = [1.3, 2.2]; s.act = p => { X.to = p ? clamp(p.x, 14, 106) : rnd(16, 104); k.glad = 0.5; }; s.pre = () => { k.x = k.tx = X.v; k.y = f(X.v) - 1; };
  s.under = c => { const P = [], Q = [], a = X.v; for (let x = 3; x <= 117; x += 2) { P.push([x, f(x)]); const y = f(a) + d1(a) * (x - a) + d2(a) * (x - a) ** 2 / 2; if (Math.abs(x - a) < 27 && y > 4 && y < 88) Q.push([x, y]); } line(c, P, B, 3); if (Q.length > 1) line(c, Q, Y, 4); };
});
mini('section', s => { // slice a mountain of a function and look at the cut face
  const make = () => { const a = []; let v = 16; for (let i = 0; i < 24; i++) { if (Math.random() < 0.45) v += rnd(-13, 13); a.push(clamp(v + 17 * Math.exp(-(((i - 11) / 5) ** 2)), 7, 48)); } return a; }, sm = a => a.map((_, i) => { let u = 0, w = 0; a.forEach((h, j) => { const q = Math.exp(-(((i - j) / 3.4) ** 2) / 2); u += q * h; w += q; }); return u / w * 0.86; }); let A = make(), S = sm(A), cut = 1, i = 0; const k = s.add({ x: 8, y: G - A[0], w: 13, h: 13, c: R }), a = s.val(-0.5, 50, 9); s.auto = [4, 5.4]; let N = null;
  s.act = () => { cut = 0; N = [make()]; N.push(sm(N[0])); a.to = rnd(-0.9, 0.9); }; let walk = 0, dir = 1; s.pre = (dt, p, nap) => { if (cut < 1) { const o = Math.floor(cut * 24); cut = Math.min(1, cut + dt * 1.1); for (let j = o; j < Math.floor(cut * 24); j++) { A[j] = N[0][j]; } if (cut === 1) { A = N[0]; S = N[1]; } } if (nap) return; walk -= dt; if (walk < 0) { walk = 0.24; i += dir; if (i >= 23) dir = -1; if (i <= 0) dir = 1; k.tx = 6 + i * 4.7; const y = G - A[i]; if (Math.abs(y - k.y) > 1) k.jumpTo(k.tx, y, 4); if (A[i] === Math.max(...A)) { k.glad = 0.8; walk = 0.9; } } };
  s.under = c => { A.forEach((h, j) => { c.fillStyle = K; c.fillRect(3.6 + j * 4.75, G - h, 5, h); }); const e = cut < 1 ? 3 + cut * 114 : 118; c.save(); c.beginPath(); c.rect(0, 0, e, 90); c.clip(); line(c, S.map((h, j) => [6 + j * 4.75, G - h]), '#4b93e6', 3.2); c.restore(); if (cut < 1) { line(c, [[e, 10], [e, G]], Y, 3.4); line(c, [[e, 2], [e, 12]], R, 5); } ring(c, 107, 13, 9, K, 1.6); line(c, [[107 - 9 * Math.cos(a.v), 13 - 9 * Math.sin(a.v)], [107 + 9 * Math.cos(a.v), 13 + 9 * Math.sin(a.v)]], R, 2.4); };
});
mini('ceiling', s => { // everybody down by the height of the tallest, and nobody bumps their head
  const X = [22, 47, 73, 98], d = s.val(0, 40, 9), cr = X.map((x, i) => s.add({ x, y: G, w: 20, h: 30, c: FOUR[i], shape: 'rect', legs: false })); let H = [30, 50, 22, 38], low = false; s.floor = 0; s.auto = [1.8, 2.8]; const top = 30; s.act = () => { low = !low; if (low) { d.to = Math.max(...H) + 20 - 78 + 28; cr.forEach(c => { c.glad = 1; }); } else { d.to = 0; H = H.map(() => rnd(22, 50)); const i = Math.floor(rnd(0, 4)); H[i] = 52; cr.forEach((c, j) => { c.th = H[j] + 14; }); s.after(0.4, () => { cr[i].v_sq = -7; }); } }; cr.forEach((c, j) => { c.th = c.h = H[j] + 14; c.eyeAt = 0.8; }); s.pre = () => cr.forEach(c => { c.y = 84 + d.v; });
  s.under = c => {}; s.over = c => { c.fillStyle = PAPER; c.fillRect(0, 84.5, 120, 10); line(c, [[2, 84], [118, 84]], K, 2); line(c, [[2, 24], [118, 24]], K, 3.4); for (let x = 8; x < 118; x += 10) line(c, [[x, 23], [x + 5, 17]], K, 1.5); };
});
mini('shadow', s => { // push along any direction; the shadow on the gradient is what counts
  const a = s.val(0.9, 40, 8), k = s.add({ x: 20, y: 80, w: 27, h: 25, c: R, shape: 'nabla', deco: nablaInk, legs: false }); s.floor = 0; s.auto = [1.2, 2]; s.act = () => { a.to = rnd(0.12, 1.45); k.glad = 0.4; }; s.pre = (dt, p) => { if (p && p.x > 20 && p.x < 125 && p.y > -5 && p.y < 74) a.to = clamp(Math.atan2(66 - p.y, p.x - 22), 0.05, 1.5); k.eye = { x: 22 + 60 * Math.cos(a.v), y: 66 - 60 * Math.sin(a.v) }; };
  s.under = c => { const L = 62, x = 22 + L * Math.cos(a.v), y = 66 - L * Math.sin(a.v); arrowTo(c, [22, 66], [116, 66], K, 2); line(c, [[22, 71], [x, 71]], Y, 6); dashed(c, () => line(c, [[x, y], [x, 66]], K, 1.6)); arrowTo(c, [22, 66], [x, y], B, 4); };
});

// ---------- the drafts ----------
mini('oneanswer', s => { // everybody has a guess, but only the one you ask gets corrected (by the miss over the chance of asking him); the others sleep on
  const X = [24, 60, 96], C = [26, 24, 28], Q = [32, 20, 32], pr = [0.5, 0.3, 0.2], cr = X.map((x, i) => s.add({ x, y: G, w: 23, h: C[i], c: [B, K, B][i], shape: 'rect', sleep: true })), a = s.add({ x: 24, y: 40, w: 15, h: 15, c: R }); let on = 0, told = false; s.auto = [2.4, 3.2];
  s.act = () => { cr.forEach((k, i) => { k.th = C[i]; k.sleep = true; }); told = false; let i = pick(pr); if (i === on) i = pick(pr); on = i; a.jumpTo(X[i], topOf(cr[i]), clamp(a.y - 24, 2, 13)); a.onland = () => { told = true; const k = cr[i]; k.sleep = false; k.v_sq = -4; k.th = C[i] + (Q[i] - C[i]) / pr[i]; if (Q[i] > C[i]) { k.glad = a.glad = 1.2; } }; };
  s.post = () => { if (!a.air) a.y = topOf(cr[on]) + 1; };
  s.over = c => { if (told) { const x = X[on], y = G - 5.5 - Q[on]; line(c, [[x - 17, y], [x - 12, y]], Y, 4); line(c, [[x + 12, y], [x + 17, y]], Y, 4); } };
});
mini('plusequals', s => { // the same value was used twice, so its gradient comes back down both ways and adds up
  const N = [[60, 77], [22, 48], [98, 42], [60, 13]], k = s.add({ x: 60, y: 84, w: 25, h: 23, c: R, shape: 'nabla', deco: nablaInk, legs: false }); s.floor = 0; let M = [], lit = 1; s.auto = [4.4, 5.4]; const F = N.slice(1).map((q, i) => s.add({ x: q[0], y: q[1] + 9, w: 18, h: 18, c: i < 2 ? Y : R, legs: false })); s.cr.push(s.cr.shift());
  const go = (path, speed, up, end) => M.push({ path, u: 0, speed, up, end, at: 0 });
  s.act = () => { M = []; s.q = []; k.size(0); lit = 0; go([0, 1, 3], 1.5, true); go([0, 2, 3], 1.5, true, () => { lit = 1; F[2].v_sq = -5; F[2].glad = 0.8; go([3, 1, 0], 1.5, false, () => { k.tw = 17; k.th = 16; k.v_sq = -3; }); go([3, 2, 0], 0.95, false, () => { k.tw = 25; k.th = 23; k.v_sq = -4; k.glad = 1.4; }); }); };
  s.pre = dt => { M.slice().forEach(m => { m.u += dt * m.speed; if (m.u >= 1 && !m.at) { m.at = 1; F[m.path[1] - 1].v_sq = -4; F[m.path[1] - 1].glad = 0.5; } if (m.u >= 2) { M.splice(M.indexOf(m), 1); if (m.end) m.end(); } }); };
  s.under = c => { F[2].c = lit ? R : B; [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(e => line(c, [N[e[0]], N[e[1]]], K, 2.2)); disc(c, N[0][0], N[0][1], 6, B); };
  s.over = c => M.forEach(m => { const i = Math.min(1, Math.floor(m.u)), f = m.u - i, p = N[m.path[i]], q = N[m.path[i + 1]], x = p[0] + (q[0] - p[0]) * f, y = p[1] + (q[1] - p[1]) * f; if (m.up) disc(c, x, y, 4.6, B); else { c.save(); c.translate(x, y + 8); c.beginPath(); SHAPE.nabla(c, 17, 16); c.fillStyle = R; c.fill(); nablaInk(c, { w: 17, h: 16 }); c.restore(); } });
});
mini('mixmatch', s => { // the teacher's halves always go together; the student picks each half by itself, until somebody buckles them up
  const two = x => [s.add({ x, y: G, w: 25, h: 21, c: R, shape: 'circ', blind: true }), s.add({ x, y: 54, w: 23, h: 21, c: R, shape: 'circ', legs: false })], T = two(30), S = two(88), wear = (k, v) => { k.c = v ? B : R; k.shape = v ? 'rect' : 'circ'; k.v_sq = 3; }, coin = () => Math.random() < 0.5 ? 1 : 0; let n = 0, tied = false; s.auto = [1.5, 2]; wear(S[0], 1);
  T[1].deco = (c, o) => { const y = -o.h; box(c, 0, y + 4, 15, 5, K); poly(c, [[-15, y - 2], [0, y - 7], [15, y - 2], [0, y + 3]], K); line(c, [[12, y - 2], [13, y + 6]], Y, 1.8); };
  s.act = () => { n++; tied = n % 8 >= 4; const t = coin(); T.forEach(k => wear(k, t)); T[0].hop(5); s.after(0.5, () => { const a = coin(), b = tied ? a : coin(); wear(S[0], a); wear(S[1], b); S[0].hop(5); if (a === b) S[1].glad = 0.9; }); };
  s.post = () => [T, S].forEach((P, i) => { P[1].y = topOf(P[0]) + (i && !tied ? -4 : 1); });
  s.over = c => { if (tied) { const y = topOf(S[0]); [-7, 7].forEach(d => { line(c, [[88 + d, y - 5], [88 + d, y + 6]], K, 5); line(c, [[88 + d, y - 5], [88 + d, y + 6]], Y, 2.6); }); } };
});
mini('fillin', s => { // you only know which crate each one is in: guess where, move the hill to fit, guess again
  const g = (x, m) => Math.exp(-(((x - m) / 15) ** 2) / 2), BX = [[4, 55], [60, 116]], m = s.val(54, 34, 9), k = new Crit({ c: Y }); let n = 5; s.auto = [1.5, 1.9];
  const cr = [0, 0, 1, 1].map((b, i) => s.add({ x: [26, 45, 67, 82][i], y: G, w: 12, h: 11, c: i % 2 ? B : R, b })), guess = q => { const P = []; for (let x = BX[q.b][0] + 9; x <= BX[q.b][1] - 9; x++) P.push(x); return P[pick(P.map(x => g(x, m.to) + 1e-12))]; };
  s.act = () => { if (n++ > 4) { n = 0; m.to = any([20, 100]); return; } const to = cr.map(guess); cr.forEach((q, i) => s.after(i * 0.12, () => q.jumpTo(to[i], i % 2 && Math.abs(to[i] - to[i - 1]) < 12 ? G - 13 : G, 6))); s.after(0.85, () => { m.to = cr.reduce((a, q) => a + q.tx, 0) / 4; k.glad = 0.7; }); };
  s.pre = (dt, p) => { k.x = m.v; k.y = 40; k.eye = { x: m.v, y: 90 }; k.step(dt, p); };
  s.under = (c, t, nap) => { c.beginPath(); c.moveTo(3, 48); for (let x = 3; x <= 117; x += 2) c.lineTo(x, 48 - 38 * g(x, m.v)); c.lineTo(117, 48); c.closePath(); c.fillStyle = Y; c.fill(); line(c, [[3, 48], [117, 48]], K, 1.6); face(c, m.v, 34, 4, k, nap); };
  s.over = c => BX.forEach(b => { line(c, [[b[0], 60], [b[0], G], [b[1], G], [b[1], 60]], K, 2.8); });
});
mini('vanish', s => { // turn it up until only the biggest counts; now take him away, and what is left?
  const V = [0.85, 1, 0.7], X = [20, 60, 100], ga = s.val(1, 30, 11), cr = V.map((v, i) => s.add({ x: X[i], y: G, w: 20, h: 20, c: [B, R, Y][i] })); let st = 0; s.auto = [1.3, 1.6];
  s.act = () => { st = (st + 1) % 5; if (st === 1) ga.to = 5; if (st === 2) { ga.to = 14; cr[1].glad = 1; } if (st === 3) cr[1].jumpTo(60, -14, 8); if (st === 0) { ga.to = 1; cr[1].jumpTo(60, G, 2); } };
  s.pre = () => { const w = V.map(v => Math.pow(v, Math.max(0.5, ga.v))), z = w.reduce((a, b) => a + b, 0); cr.forEach((k, i) => { k.tw = k.th = 68 * w[i] / z; k.legs = k.w > 7; k.blind = k.w < 9; if (k.w < 9) k.w = Math.max(k.w, 1.6), k.h = Math.max(k.h, 1.6); }); };
  s.over = c => { if (st >= 3) say(c, '?', 60, 62, 40); };
});
mini('lighten', s => { // one in six turns up with a huge sack; better to have all of them carry a sixth
  const D = 25, L = []; let even = false; s.auto = [8, 9]; const put = (x, load) => { const k = s.add({ x, y: G, w: 16, h: 16, c: COL[L.n = ((L.n || 0) + 1) % 3], run: true, load }); L.push(k); }; [104, 79, 54, 29, 4].forEach((x, i) => put(x, i === 2 ? 6 : 0)); L[4].w = L[4].h = 0;
  s.act = () => { even = !even; }; const lug = () => even ? 1 : Math.random() < 1 / 6 ? 6 : 0;
  s.pre = (dt, p, nap) => { if (nap) return; L.forEach(k => { k.x += 19 * dt; k.tx = k.x; k.size(k.x < 9 || k.x > 109 ? 0 : 16); if (k.load === 6) k.sq = Math.min(k.sq, 0.8); }); if (L[0].x > 125) { s.cr.splice(s.cr.indexOf(L.shift()), 1); put(L[L.length - 1].x - D, lug()); } };
  s.over = c => L.forEach(k => { if (!k.load || k.w < 4) return; const r = 6.1 * Math.sqrt(k.load) * Math.min(1, k.w / 16), y = topOf(k) + 1 - r; disc(c, k.x, y, r, '#8a7a5c'); poly(c, [[k.x, y - r + 1], [k.x - r * 0.42, y - r * 1.36], [k.x + r * 0.42, y - r * 1.36]], '#8a7a5c'); line(c, [[k.x - r * 0.26, y - r + 0.5], [k.x + r * 0.26, y - r + 0.5]], K, 1.8); k.arm(c, -1, [k.x - 8, y + r * 0.8], 2); k.arm(c, 1, [k.x + 8, y + r * 0.8], 2); });
});
mini('distribute', s => { // a carries b and a carries c: that is one a too many, so toss them up, become one, and catch both; then back again
  const Z = 51, a = s.add({ x: 29, y: G, w: 23, h: 21, c: R }), a2 = s.add({ x: 91, y: G, w: 23, h: 21, c: R }), b = s.add({ x: 29, y: Z, w: 16, h: 16, c: B, shape: 'rect' }), d = s.add({ x: 91, y: Z, w: 19, h: 17, c: Y, shape: 'half' }), L = s.val(13, 120, 15); let one = false, meet = false; s.auto = [2, 2.7];
  s.act = () => { if (b.air || meet) return; one = !one; a.v_sq = a2.v_sq = -4; b.jumpTo(one ? 48 : 29, Z, 27); d.jumpTo(one ? 71 : 91, Z, 24); if (one) { meet = true; a.tx = a2.tx = 60; } else { a2.x = a.x; a2.v_x = 0; s.cr.splice(1, 0, a2); a.tx = 29; a2.tx = 91; L.to = 13; } b.onland = () => { a.v_sq = -3; b.glad = 0.8; if (one) a.glad = 1.2; }; d.onland = () => { (one ? a : a2).v_sq = -3; d.glad = 0.8; }; };
  s.post = () => { const up = { x: 60, y: 20 }; a.eye = a2.eye = b.air ? up : null; if (meet && a2.x - a.x < 5) { meet = false; s.cr.splice(s.cr.indexOf(a2), 1); a.v_sq = 4; L.to = 25; } };
  s.over = c => s.cr.filter(k => k === a || k === a2).forEach(k => { const l = L.v; line(c, [[k.x - l, Z + 1.5], [k.x + l, Z + 1.5]], K, 3); [-1, 1].forEach(i => k.arm(c, i, [k.x + i * Math.min(l - 2, 17), Z + 2], 2.4)); });
});
mini('sprout', s => { // one symbol splits, and splits again, until what is left at the bottom is a sentence
  const X = (n, i) => 60 + (i - (n - 1) / 2) * 27; let E = [];
  const tree = () => { const mk = d => d > 2 ? { d } : Math.random() < (d ? 0.45 : 1) ? { d, kids: [mk(d + 1), mk(d + 1)] } : { d }, L = q => q.kids ? q.kids.flatMap(L) : [q]; let r; do r = mk(0); while (L(r).length < 3 || L(r).length > 4); const l = L(r); l.forEach((q, i) => { q.x = X(l.length, i); q.c = [R, Y, B, K][i]; }); const at = q => q.x !== undefined ? q.x : (q.x = (at(q.kids[0]) + at(q.kids[1])) / 2); at(r); return r; };
  const put = (q, x, y) => { q.k = s.add(q.kids ? { x, y, w: 14, h: 13, c: K, shape: 'half', legs: false } : { x, y, w: 18, h: 17, c: q.c, shape: ['circ', 'rect', 'half'][Math.round(q.x) % 3] }); return q.k; }, Yd = q => q.kids ? 18 + q.d * 18 : G;
  const grow = (r, now) => { s.cr = []; E = []; put(r, r.x, Yd(r)); const Q = [r]; let i = 0; while (Q.length) { const q = Q.shift(); if (!q.kids) continue; Q.push(...q.kids); const f = () => { q.k.v_sq = -5; q.kids.forEach(z => { E.push([q, z]); const k = put(z, now ? z.x : q.k.x, now ? Yd(z) : q.k.y); if (!now) k.jumpTo(z.x, Yd(z), 5); }); }; if (now) f(); else s.after(0.55 + 0.6 * i++, f); } if (!now) s.after(0.9 + 0.6 * i, () => s.cr.filter(k => k.legs).sort((a, b) => a.tx - b.tx).forEach((k, j) => s.after(j * 0.16, () => { k.hop(6).glad = 1.2; }))); };
  s.auto = [5, 6]; s.act = () => { s.q = []; grow(tree()); }; grow(tree(), true);
  s.under = c => E.forEach(([p, z]) => line(c, [[p.k.x, p.k.y - 2], [z.k.x, topOf(z.k) + 2]], K, 2));
});
mini('stairs', s => { // x = x\u00b2/2 + 1/2: up to the curve, over to the line, and every stair is smaller than the last
  const X = v => 10 + 92 * v, Z = v => 86 - 62 * v, f = v => (v * v + 1) / 2, k = s.add({ x: X(0), y: Z(0), w: 13, h: 13, c: R }); let P = [0], n = 0; s.floor = 0; s.auto = [0.62, 0.8];
  const step = () => P.push(f(P[P.length - 1])); [1, 2, 3].forEach(step); k.x = k.tx = X(P[3]); k.y = Z(P[3]);
  s.act = p => { if (p || n > 14) { n = 0; P = [0]; k.sleep = false; k.jumpTo(X(0), Z(0), 4); return; } n++; if (P.length > 9) { k.sleep = true; return; } step(); const v = P[P.length - 1], d = v - P[P.length - 2]; k.jumpTo(X(v), Z(v), 3 + 14 * d); k.eye = { x: X(1), y: Z(1) }; };
  s.under = c => { const C = []; for (let v = 0; v <= 1.001; v += 0.05) C.push([X(v), Z(f(v))]); for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1]; poly(c, [[X(a), Z(a)], [X(a), Z(b)], [X(b), Z(b)]], Y); } line(c, [[X(0), Z(0)], [X(1), Z(1)]], K, 1.6); line(c, C, B, 2); line(c, [[X(1), Z(1)], [X(1), Z(1) - 17]], K, 1.8); poly(c, [[X(1), Z(1) - 17], [X(1) + 11, Z(1) - 13], [X(1), Z(1) - 9]], R); };
});
mini('apple', s => { // Newton: slide down the tangent, climb back up to the curve, slide again; half the way to the apple every time
  const X = v => 11 + 88 * v, Z = v => G - 60 * (1 - v) * (1 - v), k = s.add({ x: X(0), y: Z(0), w: 16, h: 16, c: B }), ap = s.val(6.5, 90, 11); let v = 0, u = -1, plank = true, n = 0; s.auto = [1.5, 1.9];
  s.act = () => { if (u >= 0 || k.air) return; if (n === 4) { n = 0; v = 0; ap.to = 6.5; k.jumpTo(X(0), Z(0), 12); k.onland = () => { plank = true; }; return; } u = 0; plank = true; };
  s.pre = dt => { if (u < 0) { k.eye = { x: X(1), y: G - 6 }; return; } u = Math.min(1, u + dt * 2.2); const e = u * u, w = (1 + v) / 2; k.x = k.tx = X(v) + (X(w) - X(v)) * e; k.y = Z(v) + (G - Z(v)) * e; k.v_x = 0; k.rot = 0.35 * (1 - v); if (u === 1) { u = -1; k.rot = 0; v = w; n++; plank = false; if (n === 4) { ap.to = 0; k.glad = 1.5; k.hop(8); } else s.after(0.25, () => { k.jumpTo(X(v), Z(v), 6); k.onland = () => { plank = true; }; }); } };
  s.under = c => { const C = []; for (let q = 0; q <= 1.16; q += 0.04) C.push([X(q), Z(q)]); line(c, C, K, 2.6); if (plank && n < 4) line(c, [[X(v), Z(v)], [X((1 + v) / 2), G]], Y, 4.5); const r = Math.max(0, ap.v); if (r > 1) { disc(c, X(1) - r * 0.35, G - r, r * 0.85, R); disc(c, X(1) + r * 0.35, G - r, r * 0.85, R); curve(c, [X(1), G - r * 1.7], [X(1), G - r * 2.2], [X(1) + 3, G - r * 2.5], K, 1.8); } };
});
mini('halves', s => { // one, a half, a quarter, and so on forever: the star adds them all up at once, and they fit exactly
  SHAPE.star5 = (c, w, h) => { for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.3 : 0.56, a = i * Math.PI / 5; c[i ? 'lineTo' : 'moveTo'](w * r * Math.sin(a), -h / 2 - h * r * Math.cos(a)); } c.closePath(); }; EYE.star5 = 0.5;
  const A = 12, z = s.add({ x: 60, y: 30, w: 27, h: 27, c: Y, shape: 'star5', legs: false }); let L = [], one = null, x = A, w = 48, i = 0; s.auto = [0.6, 0.8];
  const next = drop => { const k = s.add({ x: x + w / 2, y: G, w, h: 24, c: [R, B, K][i % 3], shape: 'rect', legs: false, blind: w < 11 }); if (drop) { k.z = 38; k.air = true; } L.push(k); x += w; w /= 2; i++; }; for (let q = 0; q < 6; q++) next(); let wait = 2;
  s.act = () => { if (one) { if (wait-- > 0) return; s.cr = [z]; one = null; L = []; x = A; w = 48; i = 0; return; } if (i < 6) { next(true); return; } wait = 2; z.jumpTo(60, G - 24, 8); z.onland = () => { s.cr = []; one = s.add({ x: 60, y: G, w: 96, h: 24, c: B, shape: 'rect', legs: false, v_sq: -5, glad: 1.4 }); s.cr.push(z); z.glad = 1.4; z.jumpTo(60, 30, 4); }; };
  s.under = c => { line(c, [[11, G], [11, 48]], K, 2.4); line(c, [[109, G], [109, 48]], K, 2.4); };
});
mini('template', s => { // one rule with a hole in it; whatever you drop in, out comes a rule
  const T = [['circ', R], ['rect', B], ['tri', Y], ['half', R], ['circ', Y], ['rect', R], ['tri', B]], hole = r => (c, o) => { if (!o.fill) { c.save(); c.setLineDash([2.5, 2.5]); ring(c, 0, -r - 3, r, W, 1.8); c.restore(); return; } c.save(); c.translate(0, -3 - (o.fill[0] === 'tri' ? 0.5 : 0)); c.beginPath(); SHAPE[o.fill[0]](c, r * 2, r * 2); c.fillStyle = o.fill[1]; c.fill(); c.restore(); };
  const k = s.add({ x: 24, y: G, w: 34, h: 40, c: K, shape: 'half', eyeAt: 0.72, deco: hole(7.5) }), out = []; let n = 0, d = null; s.auto = [1.7, 2.2];
  const make = (x, f) => { const q = s.add({ x, y: G, w: 20, h: 25, c: K, shape: 'half', eyeAt: 0.74, deco: hole(4.6), fill: f }); out.unshift(q); return q; }; [2, 1, 0].forEach(i => make(56 + 25 * i, T[n++]));
  s.act = () => { if (d) return; const f = T[n++ % T.length]; d = { f, y: -4, v: 0 }; };
  s.post = dt => { if (!d) return; d.v += 420 * dt; d.y += d.v * dt; if (d.y > 30) { const f = d.f; d = null; k.fill = f; k.v_sq = -5; k.glad = 0.6; s.after(0.4, () => { k.fill = null; k.v_sq = 3; out.forEach((q, i) => { q.tx = 56 + 25 * (i + 1); }); make(30, f).jumpTo(56, G, 18); s.cr.push(s.cr.splice(s.cr.indexOf(k), 1)[0]); if (out.length > 3) { const g = out.pop(); g.tx = 112; g.size(0); s.after(0.8, () => s.cr.splice(s.cr.indexOf(g), 1)); } }); } };
  s.over = c => { if (!d) return; c.save(); c.translate(24, d.y + 8); c.beginPath(); SHAPE[d.f[0]](c, 15, 15); c.fillStyle = d.f[1]; c.fill(); c.restore(); };
});
mini('leash', s => { // run off along the ledge as far as you like: the leash pulls you back to where it is shortest, straight above, at a right angle
  const L = 35, H = [60, 55], k = s.add({ x: 60, y: L, w: 23, h: 21, c: R, shape: 'half' }), b = s.add({ x: 60, y: G, w: 22, h: 16, c: B }); let v = 0, side = 1, st = 'home', held = 0;
  s.auto = [4.6, 5.4]; s.act = p => { if (st === 'run') return; side = p ? (p.x > k.x ? -1 : 1) : -side; st = 'run'; held = 0; k.glad = b.glad = 0; k.v_sq = -3; };
  s.pre = (dt, p, nap) => {
    if (nap) { k.x = 60; v = 0; st = 'home'; } const d = k.x - 60, far = side * d;
    if (st === 'run') { v = side * 62 * clamp(1.12 - far / 40, 0, 1); if (far > 34) held += dt; if (held > 0.6) { st = 'back'; b.v_sq = 5; } }
    if (st === 'back') { v += (-105 * d - 5.2 * v) * dt; if (Math.abs(d) < 0.8 && Math.abs(v) < 6) { st = 'home'; v = 0; k.x = 60; k.hop(6); k.glad = b.glad = 1.5; } }
    k.x += v * dt; k.tx = k.x; k.run = st === 'run'; k.rot = st === 'run' ? side * 0.2 : clamp(-v / 420, -0.35, 0.35); k.eye = st === 'home' ? null : { x: 60 + side * 90, y: L - 10 }; if (st === 'back') k.eye = { x: 60, y: 90 };
    b.rot = clamp(d / 170, -0.24, 0.24); b.eye = { x: k.x, y: L - 10 };
  };
  s.under = c => { const d = Math.abs(k.x - 60); line(c, [[3, L], [117, L]], K, 2.5); if (st === 'home') line(c, [[69, L + 1], [69, L + 9], [60, L + 9]], K, 2.2); line(c, [H, [k.x, L - 5 - k.z]], R, 3.6 - d * 0.045); };
  s.over = c => { [-1, 1].forEach(i => curve(c, [b.x + i * 10, 71], [b.x + i * 16, 57], [H[0] + i, H[1] + 1], K, 2.4)); disc(c, H[0], H[1], 2.6, K); };
});
mini('luckydraw', s => { // two critters draw a card each, and the high card gloats while the low one sulks; then they swap cards, and so do their moods: it was the cards all along
  const k = [s.add({ x: 24, y: G, w: 25, h: 21, c: R }), s.add({ x: 96, y: G, w: 24, h: 20, c: B, shape: 'half' })], HX = [24, 96], HY = 33, DECK = [60, 72];
  const cards = [0, 1].map(i => ({ x: DECK[0], y: DECK[1], from: DECK, to: DECK, at: i, v: 1, up: 0 })); let st = 'idle', u = 0;
  const deal = () => { const a = 1 + Math.floor(rnd(0, 6)); let b = 1 + Math.floor(rnd(0, 5)); if (b >= a) b++; cards[0].v = a; cards[1].v = b; };      // two different cards out of 1 to 6, each pair equally likely
  const go = (n, f) => { st = n; u = 0; cards.forEach(d => { d.from = [d.x, d.y]; d.to = f ? f(d) : d.to; }); }, hand = d => [HX[d.at], HY], mood = () => k.forEach((q, i) => { const mine = cards.find(d => d.at === i), win = mine.v > cards.find(d => d !== mine).v;
    q.sad = !win; q.glad = win ? 1.9 : 0; if (win) { q.hop(9); s.after(0.42, () => { if (st === 'look') q.hop(6); }); } else q.v_sq = 5; });
  const swap = () => { cards.forEach(d => d.at = 1 - d.at); k.forEach(q => { q.sad = false; q.glad = 0; }); go('swap', hand); }; let swaps = 0;
  s.auto = [0.7, 1.1]; s.act = p => { if (st === 'idle') { deal(); swaps = 0; cards.forEach((d, i) => { d.at = i; }); k.forEach(q => q.hop(4)); go('draw', hand); } else if (p && st === 'look') swap(); };
  s.pre = (dt, p, nap) => {
    if (nap) { st = 'look'; cards.forEach((d, i) => { d.at = i; [d.x, d.y] = hand(d); d.up = 1; d.v = i ? 2 : 5; }); k[0].sad = false; k[1].sad = true; k[0].glad = 1; return; }
    u += dt; const T = { draw: 0.5, flip: 0.35, look: 1.9, swap: 0.6, hide: 0.35, back: 0.45 }[st] || 9, w = clamp(u / T, 0, 1), e = w * w * (3 - 2 * w);
    if (st === 'draw' || st === 'swap' || st === 'back') cards.forEach((d, i) => { d.x = d.from[0] + (d.to[0] - d.from[0]) * e; d.y = d.from[1] + (d.to[1] - d.from[1]) * e + (st === 'swap' ? (d.at ? -13 : 13) * Math.sin(Math.PI * e) : 0); });
    if (st === 'flip') cards.forEach(d => d.up = w); if (st === 'hide') cards.forEach(d => d.up = 1 - w);
    if (u >= T && st !== 'idle') { if (st === 'draw') go('flip'); else if (st === 'flip' || st === 'swap') { go('look'); mood(); } else if (st === 'look') { if (swaps++) { k.forEach(q => q.sad = false); go('hide'); } else swap(); } else if (st === 'hide') go('back', () => DECK); else if (st === 'back') go('idle'); }
    k.forEach((q, i) => { q.rot = q.sad ? (i ? 0.12 : -0.12) : 0; q.eye = st === 'look' ? (q.sad ? { x: HX[i] + (i ? 14 : -14), y: 130 } : null) : st === 'idle' ? { x: 60, y: 74 } : { x: cards.find(d => d.at === i).x, y: 30 }; });
  };
  const PIPS = { 1: [[0, 0]], 2: [[0, -7], [0, 7]], 3: [[0, -8], [0, 0], [0, 8]], 4: [[-4.5, -7], [4.5, -7], [-4.5, 7], [4.5, 7]], 5: [[-4.5, -7.5], [4.5, -7.5], [0, 0], [-4.5, 7.5], [4.5, 7.5]], 6: [[-4.5, -8.5], [4.5, -8.5], [-4.5, 0], [4.5, 0], [-4.5, 8.5], [4.5, 8.5]] };
  const rect = (c, x, y, w, h, f) => { poly(c, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], f); line(c, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2, y - h / 2]], K, 1.8); };
  s.under = c => { [0, 1, 2].forEach(i => rect(c, 60, G - 2 - i * 3.6, 22, 3.6, Y)); };
  s.over = c => { cards.forEach(d => { const f = Math.abs(Math.cos(Math.PI * d.up)), face = d.up > 0.5, inDeck = st === 'idle'; if (inDeck) return;
      const w = Math.max(1.5, 22 * f), small = (st === 'draw' || st === 'back') ? clamp((72 - d.y) / 14, 0.15, 1) : 1; const y = d.y - (st === 'look' ? k[d.at].z : 0); rect(c, d.x, y, w, 31 * small, face ? W : Y);
      if (face && small === 1) PIPS[d.v].forEach(q => poly(c, [[d.x + q[0] * f, y + q[1] - 4], [d.x + (q[0] + 3) * f, y + q[1]], [d.x + q[0] * f, y + q[1] + 4], [d.x + (q[0] - 3) * f, y + q[1]]], R)); });
    if (st === 'flip' || st === 'look' || st === 'hide') k.forEach((q, i) => { [-1, 1].forEach(j => line(c, [[q.x + j * 10, G - 13 - q.z], [q.x + j * 11.5, HY + 15 - q.z]], K, 2.3)); }); };
});

mini('samegang', s => { // the same three stroll past the doorman, who counts 1; they sneak round and pass again in another order, 2; the third time he knows them, and turns the counter back to 1
  const g = [s.add({ x: -20, y: G, w: 18, h: 17, c: R }), s.add({ x: -40, y: G, w: 15, h: 15, c: B, shape: 'rect' }), s.add({ x: -60, y: G, w: 19, h: 18, c: Y, shape: 'tri' })];
  const man = s.add({ x: 101, y: 34, w: 21, h: 15, c: K, shape: 'half' }), n = s.val(0, 150, 15), GAP = 20, SPEED = 66, STOP = 70;
  const all = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; let ord = all[0], left = [], hx = -10, pass = 0, st = 'walk', u = 0, bang = 0;
  const line3 = () => ord.forEach((i, j) => { g[i].x = g[i].tx = Math.min(101, hx - j * GAP); }), enter = () => { if (!left.length || pass === 0) left = all.slice().sort(() => Math.random() - 0.5); ord = left.pop(); hx = -10; st = 'walk'; u = 0; };  // every pass is a new order: each trace once
  const caught = () => { st = 'caught'; u = 0; bang = 1; man.hop(9); g.forEach(k => { k.v_sq = 4; }); };
  s.auto = null; s.act = p => { if (p && st === 'walk' && hx > 45 && hx < 86) caught(); else if (p) man.hop(6); };
  s.pre = (dt, p, nap) => {
    if (nap) { hx = STOP; line3(); n.v = n.to = 1; g.forEach(k => { k.run = false; }); return; }
    u += dt; bang = Math.max(0, bang - dt);
    if (st === 'walk') { hx += SPEED * dt; if (pass === 2 && hx >= STOP) caught(); else if (hx - 2 * GAP > 97) { n.to = ++pass; man.hop(4); st = 'gone'; u = 0; } }
    else if (st === 'gone') { if (u > 0.25) enter(); }
    else if (st === 'caught') { if (u > 0.75) { st = 'fix'; u = 0; n.to = 1; man.v_sq = -5; } }
    else if (st === 'fix') { if (u > 0.45 && g[0].glad <= 0 && u < 0.6) { g.forEach((k, i) => { k.glad = 1.5; s.after(i * 0.09, () => k.hop(7)); }); man.glad = 1.2; } if (u > 2) { st = 'leave'; u = 0; } }
    else if (st === 'leave') { hx -= 105 * dt; if (hx < -12) { st = 'rest'; u = 0; n.to = 0; } }
    else if (u > 0.5) { pass = 0; enter(); }
    line3(); const go = st === 'walk' || st === 'leave'; g.forEach(k => { k.run = go; k.eye = st === 'walk' ? { x: k.x + 40, y: G - 12 } : st === 'leave' ? { x: k.x - 40, y: G - 12 } : { x: 101, y: 26 }; });
    man.eye = st === 'gone' || st === 'rest' ? { x: 10, y: 60 } : { x: g[ord[0]].x, y: G - 10 };
  };
  s.over = (c, t) => {                                                         // the booth, in front of whoever walks in behind it, and its counter
    poly(c, [[86, 34], [116, 34], [116, G], [86, G]], DIM, K, 2.2); line(c, [[83, 34], [118, 34]], K, 3);
    c.save(); c.beginPath(); c.rect(93, 41, 17, 21); c.fillStyle = W; c.fill(); c.clip(); c.fillStyle = K; c.font = "900 17px 'Jost Black', Jost, Futura, 'Arial Black', sans-serif"; c.textAlign = 'center'; c.textBaseline = 'middle';
    [0, 1, 2, 3].forEach(i => c.fillText(i, 101.5, 52.5 + (i - n.v) * 21)); c.restore(); c.textBaseline = 'alphabetic';
    poly(c, [[93, 41], [110, 41], [110, 62], [93, 62]], null, K, 2);
    if (bang > 0.2) { const x = 84, y = 11; line(c, [[x, y], [x, y + 8]], R, 3.4); disc(c, x, y + 13, 2, R); }
  };
});
