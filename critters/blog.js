// The blog's pages: somebody stands on "Blog", and the archive has its tags. It works on the blog's template (template.html in the blog repo). critters/build.py wraps this and the shared scripts into critters/critters.js.
const guide = stageOf('guide'), stand = () => { guide.W = guide.cv.clientWidth; guide.H = guide.cv.clientHeight; fit(guide); guide.go(1, false); guide.paintNow(); };
stand(); addEventListener('resize', () => setTimeout(stand, 210)); document.fonts && document.fonts.ready.then(stand);
{ const cv = document.querySelector('.top canvas'); if (cv && !nap) cv._s.after(0.25, () => cv._s.cr.forEach(c => { if (c.legs && !c.air) c.hop(9).glad = 1.2; })); }
