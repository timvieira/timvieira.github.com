"""Builds the blog in the critters' style, at critters/blog/: the archive, and every article with its own critter in the heading.

    python critters/build.py <blog repo>/content     # first: the archive is taken from the homepage's Blog room
    python critters/blog.py <blog repo>              # needs <blog repo>/requirements.txt

The articles are rendered by the blog's own builder and template, so math, notebooks, sidenotes, proofs, glossaries and tests
come out as they do on the blog; only the frame and the look (article.css) are different. Images and styles are loaded from the live blog.
Until the blog moves here for good, these pages ask search engines not to list them and name the blog's page as the original.
"""
import importlib.util, html, os, re, shutil, sys
from datetime import datetime
from pathlib import Path
HERE = Path(__file__).resolve().parent; ROOT = HERE.parent; BLOG = Path(sys.argv[1]).resolve(); OUT = HERE / 'blog'
esc = html.escape
def grab(pat, s, what):
    m = re.search(pat, s, re.S)
    assert m, f'not found: {what}'
    return m[1]

# The blog's builder and template
os.chdir(BLOG); sys.path.insert(0, str(BLOG))
spec = importlib.util.spec_from_file_location('blog_build', BLOG / 'build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
page = B.jinja2.Environment(loader=B.jinja2.FileSystemLoader(str(BLOG)), autoescape=False).get_template('template.html')
posts = [p for p in map(B.process_post, sorted(B.CONTENT_DIR.glob('*.md'))) if p and not p['draft'] and not p['external_url']]
here = {p['slug'] for p in posts}

# Pieces of the homepage: its styles, and the Blog room
T = (HERE / 'template.html').read_text(); HOME = (ROOT / 'index.html').read_text()
styles = [s for s in re.findall(r'<style>(.*?)</style>', T.split('<noscript>')[0], re.S)]
pick = lambda key: next(s for s in styles if key in s)
base, doors, head, items = pick(':root{'), pick('#doors{position'), pick('.head{'), pick('.items{')
VARS = grab(r'(:root\{.*?\})', base, 'colors'); PARADE = '.parade{height:120px}.parade canvas{height:120px}footer{display:block;margin:0;padding:32px 0 0;border-top:2px solid var(--ink)}'
room = grab(r'(<section id="blog">.*?</section>)', HOME, 'the Blog room')
acts = {}
def move(m):
    slug = m[2].rstrip('/').split('/')[-1]
    return f'href="{slug}/"' if slug in here else m[0]
room = re.sub(r'href="(https://timvieira\.github\.io/blog)/([^"#]*)"', move, room)
for li in re.findall(r'<li data-g.*?</li>', room, re.S): acts[grab(r'href="([^"]*)"', li, 'link').strip('/')] = grab(r'data-act="(\w+)"', li, 'act')
lost = here - set(acts)
if lost: print('not in blog_posts.yaml yet, so not in the archive:', *sorted(lost))

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@900&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap">'
def frame(title, root, live, styles, body, more='', tail=''):
    """One page. `root` leads to critters/blog/."""
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{esc(title)}</title>
<!-- Built by critters/blog.py; do not edit. -->
<link rel="canonical" href="{live}">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="{root}../icon.svg" type="image/svg+xml">
<link rel="icon" href="{root}../icon.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="{root}../touch-icon.png">
<link rel="alternate" type="application/atom+xml" title="Tim Vieira's blog" href="/blog/atom.xml">
{FONTS}
{styles}
{more}</head>
<body>
<div id="inside">
<nav id="doors" aria-label="Sections"><canvas id="guide" data-act="guide" data-size="fit" aria-hidden="true"></canvas><div class="wrap"><a id="home" href="/" aria-label="Tim Vieira, home"><canvas data-act="badge" data-size="452x262" style="aspect-ratio:452/262"></canvas></a><a href="/#papers">Papers</a><a href="{root or './'}" aria-current="true">Blog</a><a href="/#about">About</a><a href="/#fun">Fun</a></div></nav>
{body}
<footer><button type="button" class="poke parade" style="margin:0" aria-label="Make the crowd jump"><canvas data-act="parade" data-size="autox120"></canvas></button></footer>
</div>
<noscript><style>canvas,.sift,.chips,footer{{display:none!important}}h2 span{{position:static!important;width:auto!important;height:auto!important;clip-path:none!important;font:900 34px/1.1 Jost,Futura,sans-serif}}</style></noscript>
<script src="{root}critters.js"></script>
{tail}</body>
</html>
'''

def local(m):  # links between articles stay here; everything else comes from the live blog
    a, u = m[1], m[2]; path, _, frag = u.partition('#'); s = path.strip('/').split('/')[-1]
    if a == 'href' and s in here and not path.startswith('http'): return f'{a}="../{s}/{"#" + frag if frag else ""}"'
    if a == 'href' and u.startswith('../index.html'): return f'{a}="../{"#" + frag if frag else ""}"'
    return f'{a}="/blog/{u[3:]}"' if u.startswith('../') else m[0]

def article(p):
    raw = page.render(page_type='article', post=p, posts=posts, site_name='Blog', root='/blog', author=B.AUTHOR, all_tags=[], **B.EXTRA_TEMPLATE_VARS)
    math = grab(r'<!-- MathJax 3 -->\s*(.*?)</head>', raw, 'MathJax setup')
    text = grab(r'(<div class="entry-content".*)</article>\s*<!--', raw, 'article body').replace(' style="view-transition-name: article-body"', '')
    tail = re.sub(r'<!--.*?-->', '', grab(r'<footer role="contentinfo"></footer>(.*)</body>', raw, 'closing scripts'), flags=re.S).strip()
    text = re.sub(r'\b(href|src)="([^"]*)"', local, text)
    act = acts.get(p['slug'], 'dash'); d = p['date']
    top = f'''<header class="top"><canvas data-act="{act}" aria-hidden="true"></canvas><div class="say"><h1>{p['title']}</h1><p><time datetime="{d:%Y-%m-%d}">{d:%B} {d.day}, {d.year}</time>{''.join(f' <a href="../#tag={esc(t.lower())}">{esc(t)}</a>' for t in p['tags'])}</p></div></header>'''
    css = f'<style>@layer blog;@import url(/blog/css/blog.css) layer(blog);@import url(/blog/pygments.css) layer(blog);</style>\n<style>{VARS}{doors}{PARADE}</style>\n<link rel="stylesheet" href="../article.css">'
    return frame(re.sub('<.*?>', '', html.unescape(p['title'])), '../', f"{B.FEED_URL}/{p['url']}", css, f'<main class="wrap"><article class="post">\n{top}\n{text}\n</article></main>', math, tail + '\n')

if OUT.exists(): shutil.rmtree(OUT)
OUT.mkdir()
js = lambda f: (HERE / f'{f}.js').read_text()
(OUT / 'critters.js').write_text('// Built by critters/blog.py from the scripts in critters/; do not edit. Wrapped, so that nothing here gets in the way of an article\'s own scripts.\n(() => {\n'
    + ''.join(map(js, ('stage', 'acts_papers', 'acts_posts', 'common', 'blog'))) + "\nif ($('postlist')) {\n" + js('tags') + '}\n})();\n')
shutil.copy(HERE / 'article.css', OUT / 'article.css')
(OUT / 'index.html').write_text(frame('Blog, Tim Vieira', '', B.FEED_URL + '/', f'<style>{base}{doors}#inside{{min-height:0}}#blog{{border-top:0}}{head}{items}{PARADE}</style>', f'<main id="rooms">{room}</main>'))
for p in posts:
    (OUT / p['slug']).mkdir(); (OUT / p['slug'] / 'index.html').write_text(article(p))
print(f'critters/blog: {len(posts)} articles, and an archive of {len(acts)}')
