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
const folded = (id, block, none, clear) => { const b = $(id), box = $(block), x = b.nextElementSibling, w = box.querySelector('canvas')._s, name = b.querySelector('span'), up = () => b.getAttribute('aria-expanded') === 'true';
  const set = open => { if (open === up()) return; b.setAttribute('aria-expanded', open); b.querySelector('canvas')._s.act(); if (open) { box.hidden = false; w.W = w.cv.clientWidth; w.H = w.cv.clientHeight; fit(w); w.toggle(true); w.lay(); seen.add(w); wake(); w.paintNow(); } else w.toggle(false, () => { box.hidden = true; }); }; b.onclick = () => set(!up()); x.onclick = () => { clear(); b.focus({ preventScroll: true }); }; return { set, name: t => { name.textContent = t || none; b.classList.toggle('picked', !!t); x.hidden = !t; const k = b.querySelector('canvas')._s; if (nap && k.paintNow) k.paintNow(); if (nap && !box.hidden) { w.pre(0); w.paintNow(); } } }; };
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
$('moretags').onclick = () => { const open = $('moretags').textContent === 'More tags'; tagb.forEach(b => { if (b.dataset.g && +b.querySelector('small').textContent < 5) b.hidden = !open && !picked.has(b.dataset.g); }); $('moretags').textContent = open ? 'Fewer tags' : 'More tags'; const w = $('tags').querySelector('canvas')._s; w.lay(); }; readTags();

// Outside is the building site. Papers, Blog, About and Fun are rooms: going from one to another, the critters take the page apart and build the next one. Without this script it is one long page.
const remount = cv => { const o = cv._s; io.unobserve(cv); seen.delete(o); stages.splice(stages.indexOf(o), 1); mount(cv).say = o.say; };
const lobby = $('lobby'), inside = $('inside'), ROOMS = ['papers', 'blog', 'about', 'fun'].map($), doors = [...document.querySelectorAll('#doors a:not(#home)')], entries = [...document.querySelectorAll('#entries a')], works = stageOf('works'); let room = -1, finish = null;
entries.forEach(a => { const s = a.querySelector('canvas')._s; a.onfocus = () => { s.focus = a.matches(':focus-visible'); }; a.onblur = () => { s.focus = false; }; });
const hello = r => { if (!nap) [...r.querySelectorAll('canvas')].filter(c => c.offsetWidth).slice(0, 14).forEach((c, i) => c._s.after(0.1 + i * 0.06, () => c._s.cr.forEach(k => { if (k.legs && !k.air) k.hop(9); }))); };
function arrive(i, jump) { ROOMS.forEach((r, k) => { if (k === i) r.hidden = false; }); doors.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); ROOMS[i].querySelectorAll('canvas[data-size^=auto]').forEach(remount); const g = stageOf('guide'), r = g.cv.getBoundingClientRect(); g.W = r.width; g.H = r.height; fit(g); g.go(i, jump); if (!jump) g.paintNow(); [$('home'), ROOMS[i]].forEach(e => [...e.querySelectorAll('canvas')].filter(c => c.offsetWidth).slice(0, 24).forEach(c => { fit(c._s); c._s.paintNow(); })); }
const outside = () => { const b = document.querySelector('.site canvas')._s; b.W = b.cv.clientWidth; b.H = b.cv.clientHeight; fit(b); b.lay(); };
const top0 = () => scrollTo({ top: 0, behavior: 'instant' });
const PARTS = { papers: '.head, .chips:not([hidden]), .topic:not([hidden]), #paperlist > li:not([hidden]), .after', blog: '.head, .chips:not([hidden]), #postlist > li:not([hidden])', about: '.photo, .txt, .jour, #stops > li', fun: 'h2, .wrap > p, .play > div' };
const parts = r => [...r.querySelectorAll(PARTS[r.id])].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.bottom > 0 && b.top < innerHeight; });
const HOW = { papers: 'carry', about: 'wire', fun: 'pipe' };
function build(r, at, P = parts(r)) { const gap = Math.min(0.1, 0.75 / P.length); if (r.id === 'blog') works.unroll(P, at); else P.forEach((e, i) => works[e.matches('.photo') ? 'tow' : HOW[r.id]](e, at + i * gap)); const f = document.querySelector('footer'), b = f.getBoundingClientRect(); if (b.top < innerHeight) works.grow(f, at + 0.5); }
let crews = [], lastCrew = ''; // a different demolition crew each time
function takeApart(P) { // returns when the building can start
  if (!crews.length) { crews = shuffle(['tumble', 'zap', 'shrink', 'lasso']); if (crews[0] === lastCrew) crews.reverse(); } const how = lastCrew = crews.shift(), n = Math.min(0.06, 0.42 / P.length); if (how === 'tumble') { P.forEach((e, i) => works.tumble(e, i * n, i % Math.ceil(P.length / 5) === 0)); return 0.4; }
  const D = 0.12, len = D + (P.length - 1) * n + 0.75; works.posse(innerWidth < 700 ? 2 : 3, how, len); P.forEach((e, i) => works[how](e, D + i * n)); return D + (P.length - 1) * n + 0.3;
}
io.unobserve(works.cv); // only up while the crews are at work
const tab = i => { const b = doors[i].getBoundingClientRect(); return [b.left + b.width / 2, b.top + 29]; };
function open(done) { const cv = works.cv, h = document.documentElement; cv.hidden = false; works.W = cv.clientWidth; works.H = cv.clientHeight; fit(works); h.classList.add('working'); seen.add(works); wake(); const end = () => { finish = null; works.stop(); seen.delete(works); cv.hidden = true; h.classList.remove('working'); done(); }; works.start(() => { if (finish === end) end(); }); finish = end; }
function change(from, i) { // room to room
  const out = ROOMS[from], into = ROOMS[i], was = scrollY, foot = document.querySelector('footer'), guide = $('guide'), a = tab(from); Object.assign(out.style, { position: 'absolute', top: -was + 'px', left: 0, right: 0 }); if (was) top0(); arrive(i, i !== 3);
  open(() => { out.hidden = true; out.removeAttribute('style'); guide.style.visibility = ''; if (i !== 1) hello(into); }); const at = takeApart(parts(out)); if (i === 3) { guide.style.visibility = 'hidden'; works.leap(a, tab(3), 0, 0); } build(into, i === 3 ? at + 0.2 : at);
}
function outdoors(i, into) { // between the building site and a room: the sign goes along
  const s = entries[i].querySelector('canvas')._s, sy = scrollY, site = document.querySelector('.site canvas')._s, badge = $('home').querySelector('canvas'), bar = $('doors'), h1 = document.querySelector('h1'), bits = [document.querySelector('.intro'), ...entries];
  document.documentElement.style.overflow = 'clip'; lobby.hidden = inside.hidden = false; lobby.classList.add('walking'); Object.assign(lobby.style, { position: 'fixed', top: (into ? -sy : 0) + 'px', left: 0, right: 0 }); Object.assign(inside.style, { position: 'fixed', top: 0, left: 0, right: 0, height: innerHeight + 'px', minHeight: 0, overflow: 'hidden', zIndex: 5 });
  if (into) { arrive(i, false); top0(); } else { inside.scrollTop = sy; outside(); } site.finish(); site.bare = true; badge.style.visibility = 'hidden';
  open(() => { [lobby, inside].forEach(e => e.removeAttribute('style')); badge.style.visibility = bar.style.transform = ''; lobby.classList.remove('walking'); document.documentElement.style.overflow = ''; (into ? lobby : inside).hidden = true; if (!into) ROOMS[i].hidden = true; site.bare = false; site.open = 1; if (site.clear) { site.clear = 0; site.cr.forEach(c => { c.run = false; c.goal = rnd(20, site.W - 20); }); } top0(); s.reset(); if (into && i !== 1) hello(ROOMS[i]); });
  const big = h1.getBoundingClientRect(), box = { left: big.left, width: big.width, top: big.top, height: big.height }, small = badge.getBoundingClientRect(), slide = u => { bar.style.transform = `translateY(${-80 * (1 - u)}px)`; };
  if (into) { slide(0); site.clear = 1; const at = takeApart(bits); works.sign(box, small, 0, 0.95, badge._s, () => { badge.style.visibility = ''; }); works.plain(0, 0.4, u => { site.open = 1 - u; }); works.plain(0.35, 0.35, u => slide(1 - (1 - u) ** 3)); build(ROOMS[i], Math.max(0.45, at)); }
  else { site.open = 0; const side = site.cr.map(c => { c.run = true; c.goal = rnd(20, site.W - 20); c.x = c.tx = c.goal < site.W / 2 ? -30 - rnd(0, 160) : site.W + 30 + rnd(0, 160); return c; }); const at = takeApart(parts(ROOMS[i])); const f = document.querySelector('footer'); if (f.getBoundingClientRect().top < innerHeight) works.tumble(f, 0.1); works.sign(small, box, 0.1, 0.95, badge._s, () => { site.bare = false; }); works.plain(0, 0.3, u => slide(1 - u)); works.plain(0.25, 0.45, u => { site.open = 1 - (1 - u) ** 2; }); works.carry(bits[0], at); bits.slice(1).forEach((e, k) => works.grow(e, at + 0.1 + k * 0.09)); works.plain(1.2, 0.2, () => { side.forEach(c => { c.run = false; }); }); }
}
function enter(i, move) {
  if (i === room) return; if (finish) finish(); const from = room; room = i;
  if (!move || nap) { ROOMS.forEach(r => { r.hidden = true; }); lobby.hidden = i >= 0; inside.hidden = i < 0; if (i >= 0) arrive(i, false); else outside(); if (move) top0(); return; }
  if (from >= 0 && i >= 0) { change(from, i); return; } if (from >= 0) { outdoors(from, false); return; }
  entries[i].querySelector('canvas')._s.enter(); const t = setTimeout(() => { finish = null; outdoors(i, true); }, 280); finish = () => { clearTimeout(t); finish = null; entries[i].querySelector('canvas')._s.reset(); ROOMS.forEach(r => { r.hidden = true; }); lobby.hidden = true; inside.hidden = false; arrive(i, false); };
}
const here = () => /^#tags?=/.test(location.hash) ? 1 : ROOMS.findIndex(r => '#' + r.id === location.hash);
ROOMS.forEach(r => { r.hidden = true; }); inside.hidden = true; enter(here(), false);
document.addEventListener('click', e => { const a = e.target.closest('#entries a, #doors a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const to = ROOMS.findIndex(r => '#' + r.id === a.hash); if (to === room) return; try { history.pushState(null, '', to === 1 && picked.size ? '#tags=' + [...picked].map(encodeURIComponent).join(',') : to < 0 ? location.pathname + location.search : a.hash); } catch (e) {} enter(to, true); });
addEventListener('popstate', () => { if (here() === 1) readTags(); enter(here(), true); });

addEventListener('pointerdown', () => { if (finish && document.documentElement.classList.contains('working')) finish(); }); // in a hurry? tap to skip

// Everyone stands still for visitors who ask for reduced motion.
mq.addEventListener('change', () => setNap(mq.matches));

// Stages as wide as the page are set up again when the width changes.
{ let w = innerWidth, t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { seen.forEach(fit); if (innerWidth !== w) { w = innerWidth; document.querySelectorAll('canvas[data-size^=auto]').forEach(cv => { if (cv.offsetWidth) remount(cv); }); } if (nap) seen.forEach(s => s.paintNow()); }, 200); }); }
document.fonts && document.fonts.ready.then(() => seen.forEach(s => s.paintNow()));
