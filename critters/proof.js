// Opening a proof on the blog. The end-of-proof mark is a critter: a small black square. While the proof is closed he naps at the end of its line;
// to open it he log-rolls the paper down over the text, hops off where the proof ends, and sits down as the mark. A tap on him rolls it back up.
// The page is laid out only once, when it opens (or after it has closed). In between nothing is repainted but his own canvas: ready-painted layers slide, so that it stays smooth on a phone.
// It works on <details class="derivation">, and on the homepage's <details class="origins"> (in About). Without a .qed inside (a derivation, a definition) he sits in the corner instead.
const FEET = 84, MID = 68; // the canvas is as wide as the box and travels with him; he sits at FEET, the middle of the roll at MID
ACTS.proof = s => {
  s.floor = 0; s.own = true; s.auto = null; const cv = s.cv, D = cv.closest('details'), sum = D.querySelector('summary'), body = D.querySelector('.unrolled'), box = D.closest('div.theorem') || D, qed = body.querySelector('.qed');
  const k = s.add({ x: 0, y: FEET, w: 15, h: 15, c: K, shape: 'rect' }); let dir = 0, y = 0, full = 0, top = 0, T = 0, spin = 0, late = 9, want = D.open;
  const PAD = box === D ? 14 : 28, put = t => { T = t; cv.style.transform = `translateY(${t}px)`; };
  const origin = () => { const r = D.getBoundingClientRect(); return { left: r.left + D.clientLeft, top: r.top + D.clientTop }; };
  // where he sits, in the box's own coordinates: [the middle, the bottom]. Always in the same column, at the right end of the text: as the mark; closed, on the line of the word "Proof"; open without a mark, in the corner
  const line0 = Object.assign(document.createElement('i'), { className: 'baseline' }); cv.before(line0);
  const spot = () => { const o = origin(), t = sum.getBoundingClientRect(), x = t.right - o.left - 7.5;
    if (D.open && qed) { const m = (qed.querySelector('mjx-c, svg') || qed).getBoundingClientRect(), q = m.width ? m : qed.getBoundingClientRect(); return [q.right - o.left - 7.5, q.bottom - o.top]; }
    return [x, D.open ? box.getBoundingClientRect().bottom - o.top - (box === D ? 12 : 16) : line0.getBoundingClientRect().bottom - o.top]; };
  const shift = t => { t = Math.round(t); k.y += T - t; put(t); }; // move the canvas without moving him
  const rest = hop => { const [x, f] = spot(); shift(f - FEET); k.run = false; k.legs = false; k.edge = 0; k.tw = k.th = 15; k.sleep = !D.open;
    if (hop) { k.jumpTo(x + PAD, f - T, 16); k.glad = D.open ? 1.6 : 0; } else { k.x = k.tx = x + PAD; k.y = f - T; k.z = 0; k.air = false; k.w = k.tw; k.h = k.th; k.v_x = 0; } };
  const tight = () => { if (window.fitDisplayMath && [...body.querySelectorAll('mjx-container[display="true"]')].some(m => m.scrollWidth > m.clientWidth + 0.5)) window.fitDisplayMath(); if (fitMath) fitMath(body); }; // so that nothing changes size once it is open
  // Three things slide together, by the same animation, which the browser runs by itself however busy the page is: the roll, everything below the box,
  // and a sheet over the text that is still rolled up. The sheet's top edge is the bottom of the box; the rest of it is bare page.
  // It is a little wider than the box (LAP): with equal edges, rounding to the screen's pixels could leave the box's side border showing as a stray line.
  const LAP = 3, sheet = Object.assign(document.createElement('div'), { className: 'unread' }); sheet.append(document.createElement('div')); sheet.firstChild.style.margin = `0 ${LAP}px`;
  let moved = false, moves = [], main = null, from = 0, to = 0, left = 0, right = 0;
  const at = () => { const q = main && main.effect.getComputedTiming().progress; return q == null ? (dir > 0 ? from : to) : from + (to - from) * q; };
  const start = (a, b, secs, ease) => { from = a; to = b; const o = origin(), r = box.getBoundingClientRect(), t = body.getBoundingClientRect(), pad = r.bottom - t.bottom, far = innerHeight + full + 60, L = [];
    left = r.left - o.left + PAD; right = r.right - o.left + PAD; sheet.style.cssText = `left:${r.left - o.left - LAP}px;width:${r.width + 2 * LAP}px;top:${t.bottom - o.top}px;height:${full + pad}px`; sheet.firstChild.style.height = pad + 'px'; D.append(sheet); box.style.isolation = 'isolate';
    for (let e = D; e && e !== document.body; e = e.parentElement) for (let n = e.nextElementSibling; n; n = n.nextElementSibling) { const b = n.getBoundingClientRect(); if (b.top > far) break; if (b.height) L.push(n); }
    const slide = (el, off) => el.animate([{ transform: `translateY(${off + a}px)` }, { transform: `translateY(${off + b}px)` }], { duration: secs * 1000, easing: ease, fill: 'both' });
    main = slide(cv, top - MID); moves = [main, slide(sheet, -full), ...L.map(n => slide(n, -full))]; const m = main; m.onfinish = () => { if (m === main) end(); }; };
  const stop = () => { moves.forEach(m => m.cancel()); moves = []; main = null; sheet.remove(); box.style.isolation = ''; };
  const rowY = () => body.getBoundingClientRect().top - origin().top;
  const end = () => { const up = dir < 0, was = body.getBoundingClientRect().top + to + box.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom; T = top - MID + to; dir = 0; late = 0; rolling = false; if (up) D.open = false; stop();
    if (up && moved) scrollBy({ top: box.getBoundingClientRect().bottom - was, behavior: 'instant' }); // rolled up from the far end: the box closes where the roll was
    document.documentElement.style.overflowAnchor = ''; rest(origin().top + spot()[1] < innerHeight + 10); s.paintNow(); }; // below the screen he is simply there, waiting
  s.turn = open => { want = open;
    if (dir) { dir = -dir; moves.forEach(m => m.reverse()); return; }
    if (open) { D.open = true; tight(); } full = body.offsetHeight; top = rowY(); rolling = true; document.documentElement.style.overflowAnchor = 'none';
    const y0 = body.getBoundingClientRect().top, seen1 = innerHeight - y0 + 40, bar = $('doors') && getComputedStyle($('doors')).position === 'sticky' ? 110 : 40; // no time is spent on what is off the screen
    const a = open ? 0 : clamp(seen1, 0, full), b = open ? Math.min(full, Math.max(seen1, 60)) : clamp(bar - y0, 0, a); moved = b > 0 && !open; dir = open ? 1 : -1;
    start(a, b, clamp(0.36 + Math.abs(a - b) / 1300, 0.5, 1), open && b < full ? 'cubic-bezier(.4,0,.8,.75)' : 'cubic-bezier(.42,0,.3,1)');
    const Tn = top - MID + a; k.y += T - Tn; if (Math.abs(k.y - MID) > 90) k.y = MID - 14; T = Tn; y = a; k.legs = k.run = true; k.edge = 3; k.sleep = false; k.tw = k.th = 19; k.glad = 0; k.jumpTo(PAD + (s.W - 2 * PAD) * 0.8, MID - rad() + 2, 9); seen.add(s); wake(); s.paintNow(); };
  const rad = () => { const u = full ? y / full : 0; return (14 - 6 * u) * clamp((full - y) / 30 + 0.3, 0, 1); }; // the more is written out, the less is left on the roll
  s.pre = (dt, p) => { const was = late; late += dt; if (!dir) { if (was < 0.8 && late >= 0.8) s.place(); if (k.sleep && (sum.matches(':hover') || sum.matches(':focus-visible'))) { k.sleep = false; k.hop(7); } else if (!D.open && !k.sleep && !k.air && !sum.matches(':hover') && !sum.matches(':focus-visible')) k.sleep = true; return; }
    const now = at(); spin += (now - y) / 12; y = now; k.rot += (Math.sin(s.t * 9) * 0.09 - k.rot) * Math.min(1, dt * 10); };
  s.post = dt => { if (!dir) { k.rot += (0 - k.rot) * Math.min(1, dt * 14); return; } k.y = MID - rad() + 2; };
  s.over = (c, t, nap) => {
    if (dir) { const a = left, e = right, r = rad(), m = MID, w = e - a;
      c.fillStyle = PAPER; c.fillRect(a - 2, m - r - 2, w + 4, r * 2 + 4); c.fillStyle = W; c.fillRect(a, m - r, w, r * 2);
      c.save(); c.beginPath(); c.rect(a, m - r, w, r * 2); c.clip(); for (let i = 0; i < 5; i++) { const q = ((spin + i * TAU / 5) % TAU + TAU) % TAU; if (q < Math.PI) line(c, [[a + 24, m - Math.cos(q) * r], [a + 24 + (w - 60) * [0.8, 0.55, 0.92, 0.4, 0.7][i], m - Math.cos(q) * r]], DIM, 2.2 * Math.sin(q) + 0.2); } c.restore();
      line(c, [[a, m - r], [e, m - r]], K, 2); line(c, [[a, m + r], [e, m + r]], K, 2);
      [a, e].forEach(x => { c.beginPath(); c.ellipse(x, m, 5, r, 0, 0, TAU); c.fillStyle = W; c.fill(); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); c.beginPath(); for (let q = 0; q < 12; q++) { const f = q / 11, g = spin + f * 8; c.lineTo(x + Math.cos(g) * 3.6 * f, m + Math.sin(g) * r * 0.75 * f); } c.lineWidth = 1.2; c.stroke(); });
      [-1, 1].forEach(i => k.arm(c, i, [k.x + i * (17 + Math.sin(t * 9 + i) * 2), k.y - k.z - 14 + Math.sin(t * 11 + i * 1.4) * 4], 2.2)); }
    k.draw(c, t, nap); };
  s.place = () => { if (dir) return; rest(false); s.paintNow && s.paintNow(); };
  sum.addEventListener('click', e => { if (nap || e.defaultPrevented || e.target.closest('a')) return; e.preventDefault(); s.turn(!want); });
  D.addEventListener('toggle', () => { if (!dir && want !== D.open) { want = D.open; s.place(); } }); // opened by a search in the page, a link, or without motion
  if (qed) qed.addEventListener('click', () => { if (nap) { D.open = false; return; } if (D.open && !dir) s.turn(false); });
  new ResizeObserver(() => { if (!dir && late > 0.8) s.place(); }).observe(box);
  s.place();
};
document.querySelectorAll('.entry-content details.derivation, details.origins').forEach(D => { const sum = D.querySelector('summary'); if (!sum) return;
  const body = Object.assign(document.createElement('div'), { className: 'unrolled' }); [...D.childNodes].forEach(n => { if (n !== sum) body.append(n); }); D.append(body);
  const cv = Object.assign(document.createElement('canvas'), { className: 'roller' }); cv.dataset.act = 'proof'; cv.dataset.size = 'fit'; cv.setAttribute('aria-hidden', 'true'); sum.append(cv); mount(cv); });
