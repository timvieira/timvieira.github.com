"""Link previews: critters/previews/<slug>.png (1200 x 630), one for each blog post: its critter in the middle of its act, beside the title.

    python critters/previews.py           # draws the ones that are missing, or whose title or act has changed
    python critters/previews.py --check   # draws nothing; exits with 1 if some need drawing
    python critters/previews.py --all     # draws them all again

Drawing needs playwright with chromium, and pillow. The Build site workflow runs this, and the blog's template uses the picture
for any page without an `image:` of its own. MOMENT overrides the moment of the act that is shown, in seconds.
"""
import hashlib, io, json, os, re, sys, unicodedata
import yaml
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = f'{HERE}/previews'; LOOK = 1  # raise LOOK after changing the layout, to redraw everything
MOMENT = {'rankone': 2.6}
src = {f: open(f'{HERE}/{f}.js').read() for f in ('stage', 'acts_papers', 'acts_posts')}
slugify = lambda t: re.sub(r'[-\s]+', '-', re.sub(r'[^\w\s-]', '', unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower())).strip('-')
acts = json.loads(re.search(r'ACTS_OF = (\{.*?\});\n', open(f'{HERE}/critters.js').read())[1])  # by build.py, which runs first
def code(a):  # the act's own source, so that a redrawn act gets a new picture
    for s in src.values():
        m = re.search(rf"^(?:mini|fun)\('{a}'.*?(?=^(?:mini|fun|ACTS|const|function|//)\b|\Z)", s, re.M | re.S)
        if m: return m[0]
    return a
want = {}
for b in yaml.safe_load(open(f'{HERE}/../blog_posts.yaml')):
    a = acts[b['title']]; want[slugify(b['title'])] = dict(title=b['title'], act=a, key=hashlib.sha1(f"{LOOK}|{b['title']}|{MOMENT.get(a)}|{code(a)}".encode()).hexdigest()[:12])
index = f'{OUT}/index.json'; have = json.load(open(index)) if os.path.exists(index) else {}
todo = [s for s, w in want.items() if '--all' in sys.argv or have.get(s) != w['key'] or not os.path.exists(f'{OUT}/{s}.png')]
if '--check' in sys.argv: print(len(todo), 'previews to draw'); sys.exit(bool(todo))
if not todo: print('previews: all up to date'); sys.exit()

from PIL import Image
from playwright.sync_api import sync_playwright
PAGE = '''<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text&display=block">
<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#f7f0dd;color:#14110f;position:relative;overflow:hidden;font-family:'Libre Caslon Text',Georgia,serif}
#act{position:absolute;left:44px;bottom:28px;width:600px;height:450px}#line{position:absolute;left:636px;right:44px;bottom:74px;height:8px;background:#14110f}
#sign{position:absolute;right:44px;top:36px;width:210px;height:122px}h1{position:absolute;left:676px;right:44px;bottom:118px;font-weight:400;line-height:1.13;text-wrap:balance}h1 span{white-space:nowrap}</style>
<div id="line"></div><canvas id="act" width="1200" height="900"></canvas><canvas id="sign" width="840" height="488"></canvas><h1></h1>'''
DRAW = '''([title, name, moment]) => {
  let r = 7; Math.random = () => { r |= 0; r = r + 0x6D2B79F5 | 0; let t = Math.imul(r ^ r >>> 15, 1 | r); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };  // the same picture every time
  const stage = (cv, a, W, H) => { const s = new Stage(cv); s.W = W; s.H = H; s.floor = ACTS[a].floor; ACTS[a](s); for (let i = 0; i < 20; i++) s.step(1 / 60, null, true); return s; };
  const paint = (s, k, c = s.c) => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.setTransform(k, 0, 0, k, 0, 0); const o = s.c; s.c = c; s.paint(false); s.c = o; };
  const run = until => { r = 7; const s = stage(document.getElementById('act'), name, 120, 90); s.next = 0.5; for (let i = 0; i < until * 180; i++) s.step(1 / 180, null, false); return s; };
  if (moment == null) { // the fullest moment in which nothing touches the edge and the eyes are open
    const small = Object.assign(document.createElement('canvas'), { width: 120, height: 90 }).getContext('2d', { willReadFrequently: true }), s = run(0); let best = -1;
    for (let i = 1; i <= 11 * 10; i++) { for (let j = 0; j < 18; j++) s.step(1 / 180, null, false); paint(s, 1, small); const d = small.getImageData(0, 0, 120, 90).data; let n = 0;
      for (let y = 0; y < 90; y++) for (let x = 0; x < 120; x++) if (d[(y * 120 + x) * 4 + 3] > 40) n += y < 2 ? -40 : 1;
      if (s.cr.some(k => k.blink < 0.02 && k.blink > -0.2)) n -= 300; if (n > best) { best = n; moment = i / 10; } } }
  paint(run(moment), 10); r = 7; const g = stage(document.getElementById('sign'), 'badge', 452, 262); paint(g, 840 / 452);
  const h = document.querySelector('h1'); title.split(' ').forEach((w, i) => { const e = document.createElement('span'); e.textContent = w; h.append(...(i ? [' ', e] : [e])); }); let z = 74; do h.style.fontSize = z + 'px'; while ((h.scrollHeight > 340 || h.scrollWidth > h.clientWidth) && --z > 34); return moment; }'''
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    g = p.chromium.launch().new_page(viewport=dict(width=1200, height=630))
    if os.environ.get('FONT_ROUTE'): exec(open(os.environ['FONT_ROUTE']).read(), dict(page=g))
    for s in todo:
        w = want[s]; g.set_content(PAGE); g.add_script_tag(content=''.join(src.values())); g.evaluate("document.fonts.load('40px \"Libre Caslon Text\"')")
        t = g.evaluate(DRAW, [w['title'], w['act'], MOMENT.get(w['act'])]); im = Image.open(io.BytesIO(g.screenshot())).convert('RGB')
        im.quantize(96, dither=Image.Dither.NONE).save(f'{OUT}/{s}.png', optimize=True); have[s] = w['key']; print(f"{s}  {w['act']} at {t}s")
for s in [s for s in have if s not in want]: have.pop(s)
for f in os.listdir(OUT):
    if f.endswith('.png') and f[:-4] not in want and f != 'research-graph.png': os.remove(f'{OUT}/{f}')
json.dump(have, open(index, 'w'), indent=0, sort_keys=True)
