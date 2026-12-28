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
function show() { let n = 0; papers.forEach((p, i) => { const hit = !topic || p.dataset.t.split(' ').includes(topic); p.hidden = !(hit && (topic || all || i < 8)); if (!p.hidden) n++; }); chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.t === topic)); document.querySelectorAll('.topic').forEach(d => { d.hidden = d.dataset.t !== topic; }); $('more').hidden = !!topic; $('more').textContent = all ? 'Show fewer' : `Show all ${papers.length} papers`; $('shown').textContent = topic ? `${n} paper${n === 1 ? '' : 's'}` : ''; }
const choose = t => { topic = t; show(); { const cv = document.querySelector('.topic:not([hidden]) canvas'); if (cv && cv._s.auto) cv._s.next = 0.35; } setTimeout(() => papers.filter(p => !p.hidden).slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; if (s && !nap) s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60); };
chips.forEach(c => { c.onclick = () => choose(c.dataset.t); }); $('more').onclick = () => { all = !all; show(); if (!all) $('papers').scrollIntoView(); }; show();

// The blog archive: pick tags to narrow it down. Tags that would leave nothing are switched off. #tag=x and #tags=x,y work as they do on the blog.
const posts = [...document.querySelectorAll('#postlist > li')], tagb = [...document.querySelectorAll('#tags button[data-g]')], picked = new Set(), tagsOf = p => p.dataset.g.split(' ');
function sift(play) {
  let any = null; for (let i = posts.length; i--;) { const p = posts[i]; if (p.classList.contains('yr')) { p.hidden = !any; any = null; } else { p.hidden = ![...picked].every(g => tagsOf(p).includes(g)); any = any || !p.hidden; } }
  const left = posts.filter(p => p.dataset.g !== undefined && !p.hidden), can = new Set(left.flatMap(tagsOf)); tagb.forEach(b => { const g = b.dataset.g; b.setAttribute('aria-pressed', g ? picked.has(g) : !picked.size); b.disabled = !!g && !can.has(g); if (picked.has(g)) b.hidden = false; });
  $('shownp').textContent = picked.size ? `${left.length} post${left.length === 1 ? '' : 's'}` : ''; if (play && !nap) setTimeout(() => left.slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60);
}
const readTags = () => { const m = location.hash.match(/^#tags?=(.+)/); picked.clear(); if (m) m[1].split(',').forEach(g => { g = decodeURIComponent(g).toLowerCase(); if (tagb.some(b => b.dataset.g === g)) picked.add(g); }); sift(); };
tagb.forEach(b => { b.onclick = () => { const g = b.dataset.g; if (!g) picked.clear(); else if (!picked.delete(g)) picked.add(g); sift(true); history.replaceState(null, '', picked.size ? '#tags=' + [...picked].map(encodeURIComponent).join(',') : '#blog'); }; });
$('moretags').onclick = () => { const open = $('moretags').textContent === 'More tags'; tagb.forEach(b => { if (b.dataset.g && +b.querySelector('small').textContent < 5) b.hidden = !open && !picked.has(b.dataset.g); }); $('moretags').textContent = open ? 'Fewer tags' : 'More tags'; }; readTags();

// Rooms: Papers, Blog, About and Fun sit side by side, and a crew pulls the next one in. Without this script they are one long page.
const remount = cv => { const o = cv._s; io.unobserve(cv); seen.delete(o); stages.splice(stages.indexOf(o), 1); mount(cv).say = o.say; };
const ROOMS = ['papers', 'blog', 'about', 'fun'].map($), doors = [...document.querySelectorAll('#doors a')], haul = $('haul'); let room = 0, finish = null;
function enter(i, move) {
  if (i === room) return; if (finish) finish(); const d = i > room ? 1 : -1, out = ROOMS[room], into = ROOMS[i], top = document.querySelector('header').offsetHeight, was = Math.max(0, scrollY - top); room = i;
  doors.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); into.hidden = false; into.querySelectorAll('canvas[data-size^=auto]').forEach(remount); stageOf('guide').go(i, move && !nap);
  if (!move || nap) { out.hidden = true; if (move && was) scrollTo({ top, behavior: 'instant' }); return; }
  if (was) scrollTo({ top, behavior: 'instant' }); const W = $('rooms').offsetWidth, o = { duration: W < 700 ? 800 : 1050, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'both' }, x = v => `translateX(${v}px)`;
  Object.assign(out.style, { position: 'absolute', top: -was + 'px', left: 0, right: 0 }); haul.hidden = false; $('rooms').classList.add('moving'); haul.style.top = '30px';
  const A = [into.animate([{ transform: x(d * W) }, { transform: 'none' }], o), out.animate([{ transform: 'none' }, { transform: x(-d * W) }], o), haul.animate(d > 0 ? [{ transform: x(W - 200) }, { transform: x(-200) }] : [{ transform: x(0) + ' scaleX(-1)' }, { transform: x(W) + ' scaleX(-1)' }], o)];
  finish = () => { finish = null; A.forEach(a => a.cancel()); out.hidden = haul.hidden = true; $('rooms').classList.remove('moving'); out.removeAttribute('style'); }; const mine = finish; A[0].onfinish = () => { if (finish === mine) mine(); };
}
const here = () => /^#tags?=/.test(location.hash) ? 1 : Math.max(0, ROOMS.findIndex(r => '#' + r.id === location.hash));
ROOMS.forEach((r, i) => { r.hidden = i > 0; }); doors[0].setAttribute('aria-current', 'true'); enter(here(), false);
document.addEventListener('click', e => { const a = e.target.closest('#doors a, a.next'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const to = ROOMS.findIndex(r => '#' + r.id === a.hash); if (to === room) return; history.pushState(null, '', to === 1 && picked.size ? '#tags=' + [...picked].map(encodeURIComponent).join(',') : a.hash); enter(to, true); if (a.classList.contains('next')) doors[room].focus({ preventScroll: true }); });
addEventListener('popstate', () => { if (here() === 1) readTags(); enter(here(), true); });

// Everyone stands still for visitors who ask for reduced motion.
mq.addEventListener('change', () => setNap(mq.matches));

// Stages as wide as the page are set up again when the width changes.
{ let w = innerWidth, t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { seen.forEach(fit); if (innerWidth !== w) { w = innerWidth; document.querySelectorAll('canvas[data-size^=auto]').forEach(cv => { if (cv.offsetWidth) remount(cv); }); } if (nap) seen.forEach(s => s.paintNow()); }, 200); }); }
document.fonts && document.fonts.ready.then(() => seen.forEach(s => s.paintNow()));
