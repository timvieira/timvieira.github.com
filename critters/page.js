// ---------- the page ----------
document.querySelectorAll('canvas[data-act]').forEach(mount);
const $ = id => document.getElementById(id), stageOf = id => $(id) && $(id)._s;
addEventListener('pointermove', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerdown', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => { ptr = null; }, 900); });
document.addEventListener('pointerleave', () => { ptr = null; });

// Poking. The big stages sit in buttons, so the keyboard works too; the little ones are decoration.
document.addEventListener('click', e => { const b = e.target.closest('button.poke'), cv = b ? b.querySelector('canvas') : e.target.closest('canvas[data-act]'); if (!cv || !cv._s) return; const s = cv._s; s.poke(e.detail ? s.local({ x: e.clientX, y: e.clientY }) : { x: s.W / 2, y: s.H / 2, key: true }); });

{ const li = [...document.querySelectorAll('#stops li')], on = i => li.forEach((l, k) => l.classList.toggle('on', k === i)); stageOf('journey').say = on; on(0); }

// Scrolling gives everybody a jolt.
{ let y = scrollY, t = 0; addEventListener('scroll', () => { const d = Math.abs(scrollY - y), now = performance.now(); if (now - t > 160) { if (d > 90 && !nap) seen.forEach(s => s.cr.forEach(c => { if (!c.air) c.v_sq = -clamp(d / 70, 1, 4); })); y = scrollY; t = now; } }, { passive: true }); }

// Papers by topic, and the long lists.
const papers = [...document.querySelectorAll('#paperlist > li')], chips = [...document.querySelectorAll('#chips button')]; let topic = '', all = false;
function show() { let n = 0; papers.forEach((p, i) => { const hit = !topic || p.dataset.t.split(' ').includes(topic); p.hidden = !(hit && (topic || all || i < 12)); if (!p.hidden) n++; }); chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.t === topic)); document.querySelectorAll('.topic').forEach(d => { d.hidden = d.dataset.t !== topic; }); $('more').hidden = !!topic; $('more').textContent = all ? 'Show fewer' : `Show all ${papers.length} papers`; $('shown').textContent = topic ? `${n} paper${n === 1 ? '' : 's'}` : ''; }
const choose = t => { topic = t; show(); { const cv = document.querySelector('.topic:not([hidden]) canvas'); if (cv && cv._s.auto) cv._s.next = 0.35; } setTimeout(() => papers.filter(p => !p.hidden).slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; if (s && !nap) s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60); };
chips.forEach(c => { c.onclick = () => choose(c.dataset.t); }); $('more').onclick = () => { all = !all; show(); if (!all) $('papers').scrollIntoView(); }; show();
const posts = [...document.querySelectorAll('#postlist > li')]; let allp = false; const showp = () => { posts.forEach((p, i) => { p.hidden = !allp && i >= 8; }); $('morep').textContent = allp ? 'Show fewer' : `Show all ${posts.length} posts`; }; $('morep').onclick = () => { allp = !allp; showp(); if (!allp) $('blog').scrollIntoView(); }; showp();

// Everyone stands still for visitors who ask for reduced motion.
mq.addEventListener('change', () => setNap(mq.matches));

// Stages as wide as the page are set up again when the width changes.
{ let w = innerWidth, t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { seen.forEach(fit); if (innerWidth !== w) { w = innerWidth; document.querySelectorAll('canvas[data-size^=auto]').forEach(cv => { const o = cv._s; io.unobserve(cv); seen.delete(o); stages.splice(stages.indexOf(o), 1); const s = mount(cv); s.say = o.say; }); } if (nap) seen.forEach(s => s.paintNow()); }, 200); }); }
document.fonts && document.fonts.ready.then(() => seen.forEach(s => s.paintNow()));
