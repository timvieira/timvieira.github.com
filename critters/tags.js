// The blog archive: pick tags to narrow it down. Tags that would leave nothing are switched off. #tag=x and #tags=x,y work as they do on the blog.
const tagsUI = folded('bytag', 'tags', 'Tags', () => { picked.clear(); sift(true); note(); });
const posts = [...document.querySelectorAll('#postlist > li')], tagb = [...document.querySelectorAll('#tags button[data-g]')], picked = new Set(), tagsOf = p => p.dataset.g.split(' ');
function sift(play) {
  let any = null; for (let i = posts.length; i--;) { const p = posts[i]; if (p.classList.contains('yr')) { p.hidden = !any; any = null; } else { p.hidden = ![...picked].every(g => tagsOf(p).includes(g)); any = any || !p.hidden; } }
  const left = posts.filter(p => p.dataset.g !== undefined && !p.hidden), can = new Set(left.flatMap(tagsOf)); tagb.forEach(b => { const g = b.dataset.g; b.setAttribute('aria-pressed', g ? picked.has(g) : !picked.size); b.disabled = !!g && !can.has(g); if (picked.has(g)) b.hidden = false; });
  tagsUI.name([...picked].map(g => label(tagb.find(b => b.dataset.g === g))).join(' + ')); $('shownp').textContent = picked.size ? `${left.length} post${left.length === 1 ? '' : 's'}` : ''; if (play && !nap) setTimeout(() => left.slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60);
}
const note = () => { try { history.replaceState(null, '', picked.size ? '#tags=' + [...picked].map(encodeURIComponent).join(',') : $('lobby') ? '#blog' : location.pathname); } catch (e) {} };
const readTags = () => { const m = location.hash.match(/^#tags?=(.+)/); picked.clear(); if (m) m[1].split(',').forEach(g => { g = decodeURIComponent(g).toLowerCase(); if (tagb.some(b => b.dataset.g === g)) picked.add(g); }); sift(); };
tagb.forEach(b => { b.onclick = () => { const g = b.dataset.g; if (!g) picked.clear(); else if (!picked.delete(g)) picked.add(g); sift(true); note(); }; });
$('moretags').onclick = () => { const open = $('moretags').textContent === 'More tags'; tagb.forEach(b => { if (b.dataset.g && +b.querySelector('small').textContent < 5) b.hidden = !open && !picked.has(b.dataset.g); }); $('moretags').textContent = open ? 'Fewer tags' : 'More tags'; const w = $('tags').querySelector('canvas')._s; w.lay(); }; readTags();

