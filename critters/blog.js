// The blog's pages (and /hair/): somebody stands on the current room's name ("Blog"), and the archive has its tags. It works on the blog's template (template.html in the blog repo). critters/build.py wraps this and the shared scripts into critters/critters.js.
const here = [...document.querySelectorAll('#doors a:not(#home)')].findIndex(a => a.hasAttribute('aria-current')), guide = stageOf('guide'), stand = () => { guide.W = guide.cv.clientWidth; guide.H = guide.cv.clientHeight; fit(guide); guide.go(here < 0 ? 1 : here, false); guide.paintNow(); };
stand(); addEventListener('resize', () => setTimeout(stand, 210)); document.fonts && document.fonts.ready.then(stand);
{ const cv = document.querySelector('.top canvas'); if (cv && !nap) cv._s.after(0.25, () => cv._s.cr.forEach(c => { if (c.legs && !c.air) c.hop(9).glad = 1.2; })); }
// Math that is wider than the column (on a phone) shrinks to fit, so that it doesn't make the whole page wider than the screen. The blog's template does this for display equations.
let fitMath = null, rolling = false; // rolling: a proof is being opened (proof.js), so this waits
{ const text = document.querySelector('.entry-content'), blockOf = e => { while (e !== text && getComputedStyle(e).display.startsWith('inline')) e = e.parentElement; return e; }; let t;
  // A line should not start with the comma or period after some math, or end with the parenthesis before it.
  const hold = el => el.querySelectorAll('mjx-container:not([display="true"])').forEach(m => { if (m.closest('.held,svg')) return;
    const b = m.previousSibling, a = m.nextSibling, pre = b && b.nodeType === 3 && b.data.match(/[(\[“"]+$/), post = a && a.nodeType === 3 && a.data.match(/^[,.;:)\]!?’”"%]+/); if (!pre && !post) return;
    const h = document.createElement('span'); h.className = 'held'; m.before(h);
    if (pre) { b.data = b.data.slice(0, -pre[0].length); h.append(pre[0]); } h.append(m); if (post) { a.data = a.data.slice(post[0].length); h.append(post[0]); } });
  if (text) fitMath = (el = text) => { const L = []; el.querySelectorAll('mjx-container:not([display="true"])').forEach(m => { if (m.style.fontSize) m.style.fontSize = ''; }); hold(el); // measure first, then change
    el.querySelectorAll('mjx-container:not([display="true"])').forEach(m => { const w = m.getBoundingClientRect().width; if (w < 200) return; const room = blockOf(m.parentElement).clientWidth; if (room > 80 && w > room) L.push([m, room / w * 0.99]); });
    L.forEach(([m, k]) => { m.style.fontSize = parseFloat(getComputedStyle(m).fontSize) * k + 'px'; }); };
  if (text) new ResizeObserver(() => { clearTimeout(t); const go = () => { if (rolling) t = setTimeout(go, 200); else fitMath(); }; t = setTimeout(go, 120); }).observe(text); } // typesetting, opening a proof and turning the phone all change its size
