import { webkit, devices } from 'playwright'; import fs from 'fs';
fs.mkdirSync('safari/shots', { recursive: true });
const b = await webkit.launch(); console.log('WebKit', b.version());
for (const [dev, opt] of [['mac', { viewport: { width: 1280, height: 850 } }], ['iphone', devices['iPhone 15']]]) {
  const c = await b.newContext(opt), g = await c.newPage(), bad = [];
  g.on('pageerror', e => bad.push('ERROR ' + String(e).slice(0, 300))); g.on('console', m => m.type() === 'error' && bad.push('console ' + m.text().slice(0, 200)));
  const st = () => g.evaluate(() => [document.querySelector('.nm-count b')?.textContent, document.querySelector('.nm-say .on')?.dataset.k, document.querySelector('[data-do=play]')?.textContent].join('/')), shot = n => g.screenshot({ path: `safari/shots/${dev}-${n}.png` });
  try {
    await g.goto('https://timvieira.github.io/blog/black-box-optimization/#nm-debug', { timeout: 60000 }); await g.waitForTimeout(6000);
    console.log(dev, 'live', await g.evaluate(() => [document.querySelector('#nelder-mead').className, document.documentElement.scrollWidth, innerWidth, document.querySelectorAll('mjx-merror').length].join('/')));
    await g.evaluate(() => scrollTo(0, document.querySelector('.nm-stage').getBoundingClientRect().top + scrollY - 110)); await g.waitForTimeout(4000); console.log(dev, 'autoplay', await st()); await shot('play');
    console.log(dev, 'fps', await g.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(), f = () => { n++; performance.now() - t < 3000 ? requestAnimationFrame(f) : r(Math.round(n / 3)); }; f(); })));
    for (const [n, a, u] of [['search', 4, .9], ['flip', 5, .45], ['done', 71, 1]]) { await g.evaluate(([a, u]) => NelderMeadFigure.goto(a, u), [a, u]); await g.waitForTimeout(1500); await shot(n); console.log(dev, n, await st()); }
    await g.click('[data-do=hide]'); await g.evaluate(() => NelderMeadFigure.goto(29, 1)); await g.waitForTimeout(4000); await shot('blackbox'); await g.click('[data-do=hide]');
    for (const f of ['nonsmooth', 'noisy']) { await g.click(`[data-f=${f}]`); await g.waitForTimeout(5000); await shot(f); console.log(dev, f, await st()); }
    const q = await g.locator('.nm-stage canvas').boundingBox(); await (dev === 'iphone' ? g.touchscreen.tap(q.x + q.width / 2, q.y + q.height * .55) : g.mouse.click(q.x + q.width / 2, q.y + q.height * .55)); await g.waitForTimeout(1000); console.log(dev, 'tap', await st());
  } catch (e) { console.log(dev, 'FAILED', String(e).slice(0, 400)); }
  console.log(dev, 'errors:', bad.join(' | ') || 'none'); await c.close();
}
await b.close();
