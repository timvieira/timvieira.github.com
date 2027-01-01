import { webkit, devices } from 'playwright'; import fs from 'fs';
fs.mkdirSync('safari/shots', { recursive: true }); const b = await webkit.launch(), U = 'https://timvieira.github.io/blog/importance-sampling-with-auxiliary-randomness/';
for (const [n, o] of [['desktop', { viewport: { width: 1300, height: 900 } }], ['iphone', devices['iPhone 14']]]) {
  const g = await (await b.newContext(o)).newPage(); g.on('pageerror', e => console.log(n, 'ERROR', e.message)); g.on('console', m => m.type() === 'error' && console.log(n, 'console', m.text()));
  await g.goto(U, { timeout: 60000 }); await g.waitForTimeout(7000); await g.screenshot({ path: `safari/shots/${n}-top.png` });
  console.log(n, 'date', await g.evaluate(() => document.body.innerText.match(/(December|April) \d+, 2026/)?.[0]), 'math', await g.evaluate(() => [document.querySelectorAll('mjx-container').length, document.querySelectorAll('mjx-merror').length]), 'width', await g.evaluate(() => [document.documentElement.scrollWidth, innerWidth]));
  const tap = async (l, k) => { await l.scrollIntoViewIfNeeded(); o.hasTouch ? await l.tap() : await l.click(); await g.waitForTimeout(900); await g.screenshot({ path: `safari/shots/${n}-${k}-mid.png` }); await g.waitForTimeout(3500); await g.screenshot({ path: `safari/shots/${n}-${k}.png` }); };
  for (const [k, t] of [['test', 'How the test works'], ['price', 'What does using the threshold cost?']]) await tap(g.locator('details.derivation > summary', { hasText: t }), k);
  await tap(g.locator('details.derivation details.derivation > summary').first(), 'nested');
  console.log(n, 'open', JSON.stringify(await g.evaluate(() => [...document.querySelectorAll('details.derivation')].map(d => [d.open, Math.round(d.getBoundingClientRect().height)]))));
  await g.screenshot({ path: `safari/shots/${n}-full.png`, fullPage: true });
  await g.locator('details.derivation > summary', { hasText: 'How the test works' }).click(); await g.waitForTimeout(3500); console.log(n, 'closed again', await g.evaluate(() => !document.querySelectorAll('details.derivation')[3].open));
}
await b.close();
