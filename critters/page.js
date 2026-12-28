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

// The filters stay folded behind one button, which names what is picked.
const folded = (id, block, none, clear) => { const b = $(id), x = b.nextElementSibling, set = open => { $(block).hidden = !open; b.setAttribute('aria-expanded', open); }; b.onclick = () => set($(block).hidden); x.onclick = () => { clear(); b.focus({ preventScroll: true }); }; return { set, name: t => { b.firstChild.textContent = t || none; x.hidden = !t; } }; };
const topics = folded('bytopic', 'chips', 'Topics', () => choose('')), tagsUI = folded('bytag', 'tags', 'Tags', () => { picked.clear(); sift(true); note(); });
const label = b => b.firstChild.textContent.trim();
// Papers by topic, and the long lists.
const papers = [...document.querySelectorAll('#paperlist > li')], chips = [...document.querySelectorAll('#chips button')]; let topic = '', all = false;
function show() { let n = 0; papers.forEach((p, i) => { const hit = !topic || p.dataset.t.split(' ').includes(topic); p.hidden = !(hit && (topic || all || i < 8)); if (!p.hidden) n++; }); chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.t === topic)); document.querySelectorAll('.topic').forEach(d => { d.hidden = d.dataset.t !== topic; }); topics.name(topic && label(chips.find(c => c.dataset.t === topic))); $('more').hidden = !!topic; $('more').textContent = all ? 'Show fewer' : `Show all ${papers.length} papers`; $('shown').textContent = topic ? `${n} paper${n === 1 ? '' : 's'}` : ''; }
const choose = t => { topic = t; show(); { const cv = document.querySelector('.topic:not([hidden]) canvas'); if (cv && cv._s.auto) cv._s.next = 0.35; } setTimeout(() => papers.filter(p => !p.hidden).slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; if (s && !nap) s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60); };
chips.forEach(c => { c.onclick = () => { choose(c.dataset.t); topics.set(false); $('bytopic').focus({ preventScroll: true }); }; }); $('more').onclick = () => { all = !all; show(); if (!all) $('papers').scrollIntoView(); }; show();

// The blog archive: pick tags to narrow it down. Tags that would leave nothing are switched off. #tag=x and #tags=x,y work as they do on the blog.
const posts = [...document.querySelectorAll('#postlist > li')], tagb = [...document.querySelectorAll('#tags button[data-g]')], picked = new Set(), tagsOf = p => p.dataset.g.split(' ');
function sift(play) {
  let any = null; for (let i = posts.length; i--;) { const p = posts[i]; if (p.classList.contains('yr')) { p.hidden = !any; any = null; } else { p.hidden = ![...picked].every(g => tagsOf(p).includes(g)); any = any || !p.hidden; } }
  const left = posts.filter(p => p.dataset.g !== undefined && !p.hidden), can = new Set(left.flatMap(tagsOf)); tagb.forEach(b => { const g = b.dataset.g; b.setAttribute('aria-pressed', g ? picked.has(g) : !picked.size); b.disabled = !!g && !can.has(g); if (picked.has(g)) b.hidden = false; });
  tagsUI.name([...picked].map(g => label(tagb.find(b => b.dataset.g === g))).join(' + ')); $('shownp').textContent = picked.size ? `${left.length} post${left.length === 1 ? '' : 's'}` : ''; if (play && !nap) setTimeout(() => left.slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60);
}
const note = () => { try { history.replaceState(null, '', picked.size ? '#tags=' + [...picked].map(encodeURIComponent).join(',') : '#blog'); } catch (e) {} };
const readTags = () => { const m = location.hash.match(/^#tags?=(.+)/); picked.clear(); if (m) m[1].split(',').forEach(g => { g = decodeURIComponent(g).toLowerCase(); if (tagb.some(b => b.dataset.g === g)) picked.add(g); }); sift(); };
tagb.forEach(b => { b.onclick = () => { const g = b.dataset.g; if (!g) picked.clear(); else if (!picked.delete(g)) picked.add(g); sift(true); note(); }; });
$('moretags').onclick = () => { const open = $('moretags').textContent === 'More tags'; tagb.forEach(b => { if (b.dataset.g && +b.querySelector('small').textContent < 5) b.hidden = !open && !picked.has(b.dataset.g); }); $('moretags').textContent = open ? 'Fewer tags' : 'More tags'; }; readTags();

// Outside is the building site. Papers, Blog, About and Fun are rooms: walk in through a door, or have the next room towed in. Without this script it is one long page.
const remount = cv => { const o = cv._s; io.unobserve(cv); seen.delete(o); stages.splice(stages.indexOf(o), 1); mount(cv).say = o.say; };
const lobby = $('lobby'), inside = $('inside'), ROOMS = ['papers', 'blog', 'about', 'fun'].map($), doors = [...document.querySelectorAll('#doors a:not(#home)')], entries = [...document.querySelectorAll('#entries a')], haul = $('haul'); let room = -1, finish = null;
entries.forEach(a => { const s = a.querySelector('canvas')._s; a.onfocus = () => { s.focus = a.matches(':focus-visible'); }; a.onblur = () => { s.focus = false; }; });
const hello = r => { if (!nap) [...r.querySelectorAll('canvas')].filter(c => c.offsetWidth).slice(0, 14).forEach((c, i) => c._s.after(0.1 + i * 0.06, () => c._s.cr.forEach(k => { if (k.legs && !k.air) k.hop(9); }))); };
function arrive(i, jump) { ROOMS.forEach((r, k) => { if (k === i) r.hidden = false; }); doors.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); ROOMS[i].querySelectorAll('canvas[data-size^=auto]').forEach(remount); const g = stageOf('guide'), r = g.cv.getBoundingClientRect(); g.W = r.width; g.H = r.height; fit(g); g.go(i, jump); if (!jump) g.paintNow(); [$('home'), ROOMS[i]].forEach(e => [...e.querySelectorAll('canvas')].filter(c => c.offsetWidth).slice(0, 24).forEach(c => { fit(c._s); c._s.paintNow(); })); }
const outside = () => { const b = document.querySelector('.site canvas')._s; b.W = b.cv.clientWidth; b.H = b.cv.clientHeight; fit(b); b.lay(); };
const top0 = () => scrollTo({ top: 0, behavior: 'instant' });
function through(i, into) { // in or out: the room comes down over the building like a backdrop, or is hoisted off it
  const s = entries[i].querySelector('canvas')._s, sy = scrollY, H = innerHeight, drop = $('drop'); document.documentElement.style.overflow = 'clip'; lobby.hidden = inside.hidden = drop.hidden = false; lobby.classList.add('walking');
  Object.assign(lobby.style, { position: 'fixed', top: (into ? -sy : 0) + 'px', left: 0, right: 0 }); Object.assign(inside.style, { position: 'fixed', top: 0, left: 0, right: 0, height: H + 'px', minHeight: 0, overflow: 'hidden', zIndex: 5 });
  if (into) { arrive(i, false); top0(); } else { inside.scrollTop = sy; outside(); const b = document.querySelector('.site canvas')._s; b.cr.forEach(c => { c.glad = 1.5; }); }
  const d = drop._s; d.W = drop.clientWidth; d.H = drop.clientHeight; fit(d); d.lay(); d.paintNow(); drop.style.top = H - 4 + 'px';
  const y = v => ({ transform: `translateY(${v}px)` }), up = -H - 100, F = into ? [{ ...y(up), easing: 'cubic-bezier(.5,0,.75,.6)' }, { ...y(0), offset: 0.72, easing: 'ease-out' }, { ...y(-H * 0.035), offset: 0.85, easing: 'ease-in' }, y(0)] : [{ ...y(0), easing: 'ease-out' }, { ...y(-H * 0.05), offset: 0.22, easing: 'ease-in-out' }, { ...y(-H * 0.03), offset: 0.34, easing: 'cubic-bezier(.5,0,.7,.7)' }, y(up)], A = [inside, drop].map(e => e.animate(F, { duration: into ? 900 : 950, fill: 'both' }));
  const mine = finish = () => { finish = null; A.forEach(a => a.cancel()); [lobby, inside, drop].forEach(e => e.removeAttribute('style')); drop.hidden = true; lobby.classList.remove('walking'); document.documentElement.style.overflow = ''; (into ? lobby : inside).hidden = true; if (!into) ROOMS[i].hidden = true; top0(); s.reset(); if (into) hello(ROOMS[i]); }; A[0].onfinish = () => { if (finish === mine) mine(); };
}
function tow(from, i) { // side by side: the next room's own team pulls it in
  const d = i > from ? 1 : -1, out = ROOMS[from], into = ROOMS[i], was = scrollY; arrive(i, true); if (was) top0(); const W = $('rooms').offsetWidth, w = 240, o = { duration: W < 700 ? 1000 : 1300, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'both' }, x = v => `translateX(${v}px)`;
  Object.assign(out.style, { position: 'absolute', top: -was + 'px', left: 0, right: 0 }); haul._s.go(into.id); haul.hidden = false; $('rooms').classList.add('moving'); haul.style.top = '40px';
  const A = [into.animate([{ transform: x(d * W) }, { transform: 'none' }], o), out.animate([{ transform: 'none' }, { transform: x(-d * W) }], o), haul.animate(d > 0 ? [{ transform: x(W - w) }, { transform: x(-w) }] : [{ transform: x(0) + ' scaleX(-1)' }, { transform: x(W) + ' scaleX(-1)' }], o)];
  const mine = finish = () => { finish = null; A.forEach(a => a.cancel()); out.hidden = haul.hidden = true; $('rooms').classList.remove('moving'); out.removeAttribute('style'); hello(into); }; A[0].onfinish = () => { if (finish === mine) mine(); };
}
function enter(i, move) {
  if (i === room) return; if (finish) finish(); const from = room; room = i;
  if (!move || nap) { ROOMS.forEach(r => { r.hidden = true; }); lobby.hidden = i >= 0; inside.hidden = i < 0; if (i >= 0) arrive(i, false); else outside(); if (move) top0(); return; }
  if (from >= 0 && i >= 0) { tow(from, i); return; } if (from >= 0) { through(from, false); return; }
  entries[i].querySelector('canvas')._s.enter(); const t = setTimeout(() => { finish = null; through(i, true); }, 380); finish = () => { clearTimeout(t); finish = null; entries[i].querySelector('canvas')._s.reset(); ROOMS.forEach(r => { r.hidden = true; }); lobby.hidden = true; inside.hidden = false; arrive(i, false); };
}
const here = () => /^#tags?=/.test(location.hash) ? 1 : ROOMS.findIndex(r => '#' + r.id === location.hash);
ROOMS.forEach(r => { r.hidden = true; }); inside.hidden = true; enter(here(), false);
document.addEventListener('click', e => { const a = e.target.closest('#entries a, #doors a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const to = ROOMS.findIndex(r => '#' + r.id === a.hash); if (to === room) return; try { history.pushState(null, '', to === 1 && picked.size ? '#tags=' + [...picked].map(encodeURIComponent).join(',') : to < 0 ? location.pathname + location.search : a.hash); } catch (e) {} enter(to, true); });
addEventListener('popstate', () => { if (here() === 1) readTags(); enter(here(), true); });

// Everyone stands still for visitors who ask for reduced motion.
mq.addEventListener('change', () => setNap(mq.matches));

// Stages as wide as the page are set up again when the width changes.
{ let w = innerWidth, t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { seen.forEach(fit); if (innerWidth !== w) { w = innerWidth; document.querySelectorAll('canvas[data-size^=auto]').forEach(cv => { if (cv.offsetWidth) remount(cv); }); } if (nap) seen.forEach(s => s.paintNow()); }, 200); }); }
document.fonts && document.fonts.ready.then(() => seen.forEach(s => s.paintNow()));
