// Shared by the homepage and the blog (critters/blog.py): putting critters on their stages, poking them, and the folded filters.
document.querySelectorAll('canvas[data-act]').forEach(mount);
const $ = id => document.getElementById(id), stageOf = id => $(id) && $(id)._s;
addEventListener('pointermove', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerdown', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => { ptr = null; }, 900); });
document.addEventListener('pointerleave', () => { ptr = null; });

// Poking. The big stages sit in buttons, so the keyboard works too; the little ones are decoration.
document.addEventListener('click', e => { const b = e.target.closest('button.poke'), cv = b ? b.querySelector('canvas') : e.target.closest('canvas[data-act]'); if (!cv || !cv._s) return; const s = cv._s; s.poke(e.detail ? s.local({ x: e.clientX, y: e.clientY }) : { x: s.W / 2, y: s.H / 2, key: true }); });


// Scrolling gives everybody a jolt.
{ let y = scrollY, t = 0; addEventListener('scroll', () => { const d = Math.abs(scrollY - y), now = performance.now(); if (now - t > 160) { if (d > 90 && !nap) seen.forEach(s => s.cr.forEach(c => { if (!c.air) c.v_sq = -clamp(d / 70, 1, 4); })); y = scrollY; t = now; } }, { passive: true }); }

const remount = cv => { const o = cv._s; io.unobserve(cv); seen.delete(o); stages.splice(stages.indexOf(o), 1); mount(cv).say = o.say; };

// The filters stay folded behind one button, which names what is picked.
const folded = (id, block, none, clear) => { const b = $(id), box = $(block), x = b.nextElementSibling, w = box.querySelector('canvas')._s, name = b.querySelector('span'), up = () => b.getAttribute('aria-expanded') === 'true';
  const set = open => { if (open === up()) return; b.setAttribute('aria-expanded', open); b.querySelector('canvas')._s.act(); if (open) { box.hidden = false; w.W = w.cv.clientWidth; w.H = w.cv.clientHeight; fit(w); w.toggle(true); w.lay(); seen.add(w); wake(); w.paintNow(); } else w.toggle(false, () => { box.hidden = true; }); }; b.onclick = () => set(!up()); x.onclick = () => { clear(); b.focus({ preventScroll: true }); }; return { set, name: t => { name.textContent = t || none; b.classList.toggle('picked', !!t); x.hidden = !t; const k = b.querySelector('canvas')._s; if (nap && k.paintNow) k.paintNow(); if (nap && !box.hidden) { w.pre(0); w.paintNow(); } } }; };
const label = b => b.firstChild.textContent.trim();

// Everyone stands still for visitors who ask for reduced motion.
mq.addEventListener('change', () => setNap(mq.matches));

// Stages as wide as the page are set up again when the width changes.
{ let w = innerWidth, t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { seen.forEach(fit); if (innerWidth !== w) { w = innerWidth; document.querySelectorAll('canvas[data-size^=auto]').forEach(cv => { if (cv.offsetWidth) remount(cv); }); } if (nap) seen.forEach(s => s.paintNow()); }, 200); }); }
document.fonts && document.fonts.ready.then(() => seen.forEach(s => s.paintNow()));
