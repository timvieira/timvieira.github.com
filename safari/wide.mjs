// Which articles are wider than an iPhone's screen, and what sticks out.
import { webkit, devices } from 'playwright'; 
const b = await webkit.launch(), c = await b.newContext(devices['iPhone 15']), g = await c.newPage();
await g.goto('https://timvieira.github.io/blog/'); const all = await g.evaluate(() => [...document.querySelectorAll('#postlist a.t')].map(a => a.getAttribute('href').replace(/^\.?\//, '')));
for (const s of all) { try {
  await g.goto('https://timvieira.github.io/blog/' + s, { timeout: 60000 }); await g.waitForTimeout(3500);
  const r = await g.evaluate(() => { const o = []; document.querySelectorAll('body *').forEach(e => { const b = e.getBoundingClientRect(); if (b.right > 394 && b.width && !e.closest('svg')) { let q = e.parentElement; while (q && q !== document.body) { const s = getComputedStyle(q); if (s.overflowX !== 'visible' || s.position === 'fixed') return; q = q.parentElement; } o.push(Math.round(b.right) + ' ' + e.tagName + '.' + String(e.className?.baseVal ?? e.className).slice(0, 40) + ' <' + e.parentElement.tagName + '> ' + getComputedStyle(e).position + ' "' + (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) + '"'); } }); return [document.documentElement.scrollWidth, o.slice(0, 5)]; });
  if (r[0] > 393) console.log('WIDE', s, JSON.stringify(r)); } catch (e) { console.log(s, String(e).slice(0, 120)); } }
console.log('done'); await b.close();
