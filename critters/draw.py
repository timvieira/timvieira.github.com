"""Tools for drawing acts. The guide is DRAWING.md.

    python critters/draw.py todo <blog repo>/content    # posts and papers without an act of their own
    python critters/draw.py show <act> [<act> ...]      # films each act: <act>.gif to look at or send, <act>.png with 12 moments; in /tmp/acts

`show` needs playwright with chromium, and pillow. It pokes the act halfway through.
"""
import base64, glob, io, os, re, sys, yaml
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE)

def todo(content):
    src = open(f'{HERE}/build.py').read(); ns = {}
    for name in ('ACT', 'PACT'): exec(re.search(rf'^{name} = \{{.*?^\}}', src, re.M | re.S)[0], ns)
    papers, posts = yaml.safe_load(open(f'{S}/papers.yaml')), yaml.safe_load(open(f'{S}/blog_posts.yaml'))
    listed = {b['title'] for b in posts}
    out = [f"paper  {p['id']}  {p['title']}" for p in papers if p['id'] not in ns['ACT']] + [f"post   {b['id']}  {b['title']}" for b in posts if b['title'] not in ns['PACT']]
    for f in sorted(glob.glob(f'{content}/*.md')):
        head = re.split(r'\n\s*\n', open(f).read(), maxsplit=1)[0]; t = re.search(r'^title: *(.*)', head, re.M | re.I)
        if t and not re.search(r'^status: *draft', head, re.M | re.I) and t[1].strip() not in listed: out.append(f'post   (not in blog_posts.yaml yet: {os.path.basename(f)})  {t[1].strip()}')
    print('\n'.join(out) or 'Everybody has an act of their own.')

def show(acts, secs=9, fps=20):
    from PIL import Image
    from playwright.sync_api import sync_playwright
    js = ''.join(open(f'{HERE}/{f}.js').read() for f in ('stage', 'acts_papers', 'acts_posts')); os.makedirs('/tmp/acts', exist_ok=True)
    film = '''([name, n, fps]) => { const cv = document.createElement('canvas'), f = ACTS[name]; if (!f) return null; cv.width = 360; cv.height = 270;
      const s = new Stage(cv); s.W = 120; s.H = 90; s.floor = f.floor; f(s); for (let i = 0; i < 20; i++) s.step(1 / 60, null, true); s.next = 0.6; const out = [];
      for (let i = 0; i < n; i++) { if (i === n >> 1 && s.act) s.act({ x: 60, y: 45 }); for (let j = 0; j < 9; j++) s.step(1 / fps / 9, null, false);
        const c = s.c; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = PAPER; c.fillRect(0, 0, 360, 270); c.setTransform(3, 0, 0, 3, 0, 0); s.paint(false); out.push(cv.toDataURL('image/png').split(',')[1]); } return out; }'''
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(); errs = []; g.on('pageerror', lambda e: errs.append(str(e)[:200])); g.set_content('<!DOCTYPE html><body></body>'); g.add_script_tag(content=js)
        for a in acts:
            frames = g.evaluate(film, [a, secs * fps, fps])
            if not frames: print('no such act:', a, errs); continue
            im = [Image.open(io.BytesIO(base64.b64decode(x))).convert('RGB') for x in frames]
            im[0].save(f'/tmp/acts/{a}.gif', save_all=True, append_images=im[1:], duration=1000 // fps, loop=0)
            sheet = Image.new('RGB', (4 * 364, 3 * 274), '#777')
            for k in range(12): sheet.paste(im[min(len(im) - 1, k * len(im) // 12 + 4)], (k % 4 * 364, k // 4 * 274))
            sheet.save(f'/tmp/acts/{a}.png'); print(f'/tmp/acts/{a}.gif  /tmp/acts/{a}.png', errs or '')

if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('todo', 'show'): sys.exit(__doc__)
    todo(sys.argv[2]) if sys.argv[1] == 'todo' else show(sys.argv[2:])
