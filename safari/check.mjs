import { webkit, devices } from 'playwright';
import fs from 'fs';
fs.mkdirSync('safari/shots', { recursive: true });
const S = 'https://timvieira.github.io/', P = { home: '', papers: '#papers', blogroom: '#blog', about: '#about', fun: '#fun', archive: 'blog/', article: 'blog/how-to-test-gradient-implementations/', notebook: 'blog/better-sampling-with-replacement/', kl: 'blog/interactive-kl-divergence-fitting/',
  value: 'value-functions-are-lagrange-multipliers/', poisson: 'conditional-poisson-sampling/', testing: 'testing-randomized-algorithms/', table: 'table-theorem/', steering: 'steering-embeddings/', graph: 'experimental/research-graph.html' };
const b = await webkit.launch(); console.log('WebKit', b.version());
for (const [dev, opt] of [['mac', { viewport: { width: 1280, height: 850 } }], ['iphone', devices['iPhone 15']]]) {
  for (const [name, path] of Object.entries(P)) {
    const c = await b.newContext(opt), g = await c.newPage(), bad = [];
    g.on('pageerror', e => bad.push('ERROR ' + String(e).slice(0, 200))); g.on('console', m => m.type() === 'error' && bad.push('console ' + m.text().slice(0, 160)));
    try {
      await g.goto(S + path, { timeout: 60000 }); await g.waitForTimeout(name === 'steering' ? 12000 : 5000);
      const r = await g.evaluate(wide => { const vis = [...document.querySelectorAll('canvas[data-act],#crew')].filter(c => { const b = c.getBoundingClientRect(); return b.width && b.top < innerHeight && b.bottom > 0; });
        const blank = vis.filter(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return false; return true; }).map(c => c.dataset.act || c.id);
        return { over: document.documentElement.scrollWidth - wide, canvases: vis.length, blank, math: document.querySelectorAll('mjx-container').length, mathErrors: document.querySelectorAll('mjx-merror').length, font: getComputedStyle(document.body).fontFamily.slice(0, 22), fontsLoaded: [...document.fonts].filter(f => f.status === 'loaded').length }; }, opt.viewport.width);
      const fps = await g.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(), f = () => { n++; performance.now() - t < 2000 ? requestAnimationFrame(f) : r(Math.round(n / 2)); }; f(); }));
      console.log(dev, name, JSON.stringify(r), 'fps', fps, bad.join(' | '));
      await g.screenshot({ path: `safari/shots/${dev}-${name}.png` });
      if (name === 'home') { // walk through the rooms, catching the crews at work
        for (const room of ['papers', 'blog', 'about', 'fun']) { await g.click(room === 'papers' ? '#entries a[href="#papers"]' : `#doors a[href="#${room}"]`); await g.waitForTimeout(900); await g.screenshot({ path: `safari/shots/${dev}-move-${room}.png` }); await g.waitForTimeout(3000); }
        console.log(dev, 'rooms ended at', g.url(), await g.evaluate(() => [document.documentElement.className, [...document.querySelectorAll('#rooms>section')].filter(s => !s.hidden).map(s => s.id).join()]), bad.join(' | '));
      }
      if (name === 'archive') { await g.click('#bytag'); await g.waitForTimeout(1800); await g.click('#tags button[data-g=gradient]'); await g.waitForTimeout(900); await g.screenshot({ path: `safari/shots/${dev}-tags.png` }); console.log(dev, 'tags', g.url()); }
      if (name === 'graph') for (const m of ['force', 'cards']) { await g.click(`.mode-btn[data-mode=${m}]`); await g.waitForTimeout(3500); await g.screenshot({ path: `safari/shots/${dev}-graph-${m}.png` }); }
      if (name === 'article' || name === 'poisson') { await g.evaluate(() => scrollTo(0, 1400)); await g.waitForTimeout(900); await g.screenshot({ path: `safari/shots/${dev}-${name}-2.png` }); }
    } catch (e) { console.log(dev, name, 'FAILED', String(e).slice(0, 300), bad.join(' | ')); }
    await c.close();
  }
}
await b.close();
