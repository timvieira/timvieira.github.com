// Before anybody is put on stage: on the blog, a heading names its post and gets that post's act, and the archive's tags are counted and hung up.
const actOf = title => ACTS_OF[title];
document.querySelectorAll('canvas[data-post]').forEach(cv => { cv.dataset.act = actOf(cv.dataset.post) || 'dash'; }); // the last is a stand-in, for a post without its own yet
// Two of them stand on the box at the end of an article, where questions are welcome.
document.querySelectorAll('.post-closing').forEach(box => { const cv = document.createElement('canvas'); cv.dataset.act = 'ask'; cv.setAttribute('aria-hidden', 'true'); box.prepend(cv); box.classList.add('asked'); });
// A building crew stands on the box that says a post is a draft, with robots if the box says that it was written with AI.
document.querySelectorAll('.draft-banner').forEach(box => { const cv = document.createElement('canvas'); cv.dataset.act = /\bAI\b/.test(box.textContent) ? 'draftbots' : 'drafting'; cv.dataset.size = '240x90'; cv.setAttribute('aria-hidden', 'true'); box.prepend(cv); for (let i = 0; i < 2; i++) box.append(Object.assign(document.createElement('i'), { className: 'lamp' })); box.classList.add('staffed'); });
{ const box = document.querySelector('#tags'), n = {}; if (box && !box.querySelector('button')) {
  document.querySelectorAll('#postlist > li[data-g]').forEach(li => li.dataset.g.split(' ').filter(Boolean).forEach(g => { n[g] = (n[g] || 0) + 1; }));
  const add = (text, more) => { const b = Object.assign(document.createElement('button'), { type: 'button' }); b.append(...text); more(b); box.append(b); };
  add(['All'], b => { b.dataset.g = ''; });
  Object.keys(n).sort((a, b) => n[b] - n[a]).forEach(g => add([(TAG_NAMES[g] || g[0].toUpperCase() + g.slice(1).replace(/-/g, ' ')) + ' ', Object.assign(document.createElement('small'), { textContent: n[g] })], b => { b.dataset.g = g; b.hidden = n[g] < 5; }));
  add(['More tags'], b => { b.id = 'moretags'; });
} }
