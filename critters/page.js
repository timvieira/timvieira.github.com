// ---------- the page ----------
document.querySelectorAll('canvas[data-act]').forEach(mount);
const $ = id => document.getElementById(id), stageOf = id => $(id) && $(id)._s;
addEventListener('pointermove', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerdown', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => { ptr = null; }, 900); });
document.addEventListener('pointerleave', () => { ptr = null; });

// Poking. The big stages sit in buttons, so the keyboard works too; the little ones are decoration.
document.addEventListener('click', e => { const b = e.target.closest('button.poke'), cv = b ? b.querySelector('canvas') : e.target.closest('canvas[data-act]'); if (!cv || !cv._s || cv.dataset.act === 'sleeper') return; const s = cv._s; if (s.dragged) { s.dragged = false; return; } s.poke(e.detail ? s.local({ x: e.clientX, y: e.clientY }) : { x: s.W / 2, y: s.H / 2 }); });

// The box: drag blue along the floor, yellow up and down.
{ const cv = $('box'), s = cv._s, at = e => s.local({ x: e.clientX, y: e.clientY }); let held = false;
  cv.addEventListener('touchstart', e => { const t = e.touches[0]; if (s.grip(s.local({ x: t.clientX, y: t.clientY }))) e.preventDefault(); }, { passive: false });
  cv.addEventListener('pointerdown', e => { held = s.down(at(e)); if (held) cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { const p = at(e); cv.style.cursor = held ? 'grabbing' : s.grip(p) ? 'grab' : ''; if (!held) return; s.dragged = true; s.move(p); if (nap) { for (let i = 0; i < 300; i++) s.step(1 / 180, null, true); s.paintNow(); } });
  const up = () => { if (held) { held = false; s.up(); setTimeout(() => { s.dragged = false; }, 0); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  s.say = v => { $('weight').textContent = v + '%'; }; $('again').onclick = () => s.poke(null); }
stageOf('tok').say = n => { $('toks').textContent = n; };
stageOf('smc').say = one => { $('smcs').textContent = one ? 'One family has taken over. Poke them for a fresh litter.' : 'Good drafts swell up and split in two. Bad ones shrink away.'; };
stageOf('bench').say = n => { $('benches').textContent = n === 4 ? 'Everyone got picked, once each. Poke to send them back up.' : 'Someone gets picked and hops down, and the rest spread out to fill the bench.'; };
{ const li = [...document.querySelectorAll('#stops li')], on = i => li.forEach((l, k) => l.classList.toggle('on', k === i)); stageOf('journey').say = on; on(0); }

// Scrolling gives everybody a jolt.
{ let y = scrollY, t = 0; addEventListener('scroll', () => { const d = Math.abs(scrollY - y), now = performance.now(); if (now - t > 160) { if (d > 90 && !nap) seen.forEach(s => s.cr.forEach(c => { if (!c.air) c.v_sq = -clamp(d / 70, 1, 4); })); y = scrollY; t = now; } }, { passive: true }); }

// Papers by topic, and the long lists.
const papers = [...document.querySelectorAll('#paperlist > li')], chips = [...document.querySelectorAll('#chips button')]; let topic = '', all = false;
function show() { let n = 0; papers.forEach((p, i) => { const hit = !topic || p.dataset.t.split(' ').includes(topic); p.hidden = !(hit && (topic || all || i < 12)); if (!p.hidden) n++; }); chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.t === topic)); $('more').hidden = !!topic; $('more').textContent = all ? 'Show fewer' : `Show all ${papers.length} papers`; $('shown').textContent = topic ? `${n} paper${n === 1 ? '' : 's'}` : ''; }
const choose = t => { topic = t; show(); setTimeout(() => papers.filter(p => !p.hidden).slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; if (s && !nap) s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60); };
chips.forEach(c => { c.onclick = () => choose(c.dataset.t); }); $('more').onclick = () => { all = !all; show(); if (!all) $('papers').scrollIntoView(); }; show();
document.querySelectorAll('a[data-topic]').forEach(a => a.addEventListener('click', () => choose(a.dataset.topic)));
const posts = [...document.querySelectorAll('#postlist > li')]; let allp = false; const showp = () => { posts.forEach((p, i) => { p.hidden = !allp && i >= 8; }); $('morep').textContent = allp ? 'Show fewer' : `Show all ${posts.length} posts`; }; $('morep').onclick = () => { allp = !allp; showp(); if (!allp) $('blog').scrollIntoView(); }; showp();

// Nap time.
const nb = $('nap'), label = () => { nb.querySelector('span').textContent = nap ? 'Wake them up' : 'Nap time'; nb.setAttribute('aria-pressed', nap); }; nb.onclick = () => setNap(!nap); document.addEventListener('nap', label); mq.addEventListener('change', () => setNap(mq.matches)); label();

// Stages as wide as the page are set up again when the width changes.
{ let w = innerWidth, t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { seen.forEach(fit); if (innerWidth !== w) { w = innerWidth; document.querySelectorAll('canvas[data-size^=auto]').forEach(cv => { const o = cv._s; io.unobserve(cv); seen.delete(o); stages.splice(stages.indexOf(o), 1); const s = mount(cv); s.say = o.say; }); } if (nap) seen.forEach(s => s.paintNow()); }, 200); }); }
document.fonts && document.fonts.ready.then(() => seen.forEach(s => s.paintNow()));
