"""Puts the blog in the critters' style: the archive, and every article with its own critter in the heading.

    python critters/blog.py <blog repo> [<blog repo>/output/blog]     # needs <blog repo>/requirements.txt

The blog's Publish workflow runs this right after its own build.py, over build.py's output, so every address, image, stylesheet and
the feed stay as they were. The articles are rendered by the blog's own builder and template, so math, notebooks, sidenotes, proofs,
glossaries and tests come out as they always did; only the frame and the look (article.css) are different. Posts with a site of their
own (`external_url`) are framed too, from their live page; their figures, data and scripts are still loaded from there.
The archive is the homepage's Blog room (index.html here, built by critters/build.py). The scripts and article.css load from /critters/.
"""
import importlib.util, html, os, re, shutil, sys, urllib.request
from datetime import datetime
from pathlib import Path
HERE = Path(__file__).resolve().parent; ROOT = HERE.parent; BLOG = Path(sys.argv[1]).resolve(); OUT = Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else BLOG / 'output/blog'
SITE = os.environ.get('SITE', 'https://timvieira.github.io')  # where to read the posts with a site of their own
esc = html.escape
def grab(pat, s, what):
    m = re.search(pat, s, re.S)
    assert m, f'not found: {what}'
    return m[1]

# The blog's builder and template
os.chdir(BLOG); sys.path.insert(0, str(BLOG))
spec = importlib.util.spec_from_file_location('blog_build', BLOG / 'build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
page = B.jinja2.Environment(loader=B.jinja2.FileSystemLoader(str(BLOG)), autoescape=False).get_template('template.html')
posts = [p for p in map(B.process_post, sorted(B.CONTENT_DIR.glob('*.md'))) if p and not (p['draft'] and p['external_url'])]  # drafts too: they are served, but not listed
away = {p['external_url'].rstrip('/'): p['slug'] for p in posts if p['external_url']}  # posts with a site of their own
here = {p['slug'] for p in posts}

# Pieces of the homepage: its styles, and the Blog room
T = (HERE / 'template.html').read_text(); HOME = (ROOT / 'index.html').read_text()
styles = [s for s in re.findall(r'<style>(.*?)</style>', T.split('<noscript>')[0], re.S)]
pick = lambda key: next(s for s in styles if key in s)
base, doors, head, items = pick(':root{'), pick('#doors{position'), pick('.head{'), pick('.items{')
VARS = grab(r'(:root\{.*?\})', base, 'colors'); PARADE = '.parade{height:120px}.parade canvas{height:120px}footer{display:block;margin:0;padding:32px 0 0;border-top:2px solid var(--ink)}'
room = grab(r'(<section id="blog">.*?</section>)', HOME, 'the Blog room')
acts, items_ = {}, {}
for li in re.findall(r'<li data-g.*?</li>', room, re.S): slug = grab(r'href="([^"]*)"', li, 'link').rstrip('/').split('/')[-1]; acts[slug] = grab(r'data-act="(\w+)"', li, 'act'); items_[slug] = li
listing, year = '', 0
for p in sorted((p for p in posts if not p['draft']), key=lambda p: p['date'], reverse=True):  # a post that is not on the homepage yet is listed here all the same, with a stand-in critter
    d = p['date']
    if d.year != year: year = d.year; listing += f'<li class="yr">{year}</li>\n'
    if p['slug'] not in items_: print('not in blog_posts.yaml yet:', p['title'])
    li = items_.get(p['slug']) or f'''<li data-g="{esc(' '.join(t.lower() for t in p['tags']))}"><canvas data-act="dash" aria-hidden="true"></canvas><div><a class="t" href="{p['slug']}/">{p['title']}</a><p><i>{d:%B} {d.day}, {d.year}</i></p></div></li>'''
    listing += re.sub(r'(<a class="t" href=")[^"]*', rf"\g<1>{p['slug']}/", li) + '\n'
room = re.sub(r'(<ul class="items" id="postlist">\n).*?(</ul>)', lambda m: m[1] + listing + m[2], room, flags=re.S)

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@900&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap">'
def frame(title, root, live, styles, body, more='', tail='', attrs='', hide=False):
    """One page. `root` leads to /blog/."""
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{esc(title)}</title>
<!-- Built by critters/blog.py in timvieira/timvieira.github.com. -->
<link rel="canonical" href="{live}">
{'<meta name="robots" content="noindex">' if hide else ''}
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/critters/icon.svg" type="image/svg+xml">
<link rel="icon" href="/critters/icon.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/critters/touch-icon.png">
<link rel="alternate" type="application/atom+xml" title="Tim Vieira's blog" href="/blog/atom.xml">
{FONTS}
{styles}
{more}</head>
<body{attrs}>
<div id="inside">
<nav id="doors" aria-label="Sections"><canvas id="guide" data-act="guide" data-size="fit" aria-hidden="true"></canvas><div class="wrap"><a id="home" href="/" aria-label="Tim Vieira, home"><canvas data-act="badge" data-size="452x262" style="aspect-ratio:452/262"></canvas></a><a href="/#papers">Papers</a><a href="{root or './'}" aria-current="true">Blog</a><a href="/#about">About</a><a href="/#fun">Fun</a></div></nav>
{body}
<footer><button type="button" class="poke parade" style="margin:0" aria-label="Make the crowd jump"><canvas data-act="parade" data-size="autox120"></canvas></button></footer>
</div>
<noscript><style>canvas,.sift,.chips,footer{{display:none!important}}h2 span{{position:static!important;width:auto!important;height:auto!important;clip-path:none!important;font:900 34px/1.1 Jost,Futura,sans-serif}}</style></noscript>
<script src="/critters/critters.js"></script>
{tail}</body>
</html>
'''

def local(m):  # links between articles stay here; everything else comes from the live blog
    a, u = m[1], m[2]; path, _, frag = u.partition('#'); s = path.strip('/').split('/')[-1]
    if a == 'href' and path.rstrip('/') in away: return f'{a}="../{away[path.rstrip("/")]}/{"#" + frag if frag else ""}"'
    if a == 'href' and s in here and not path.startswith('http'): return f'{a}="../{s}/{"#" + frag if frag else ""}"'
    if a == 'href' and u.startswith('../index.html'): return f'{a}="../{"#" + frag if frag else ""}"'
    return f'{a}="/blog/{u[3:]}"' if u.startswith('../') else m[0]

def visit(p):
    """The live page of a post with a site of its own, in the same pieces as an article: head, text, closing scripts, body attributes."""
    home = p['external_url'].rstrip('/').replace('https://timvieira.github.io', '')
    raw = urllib.request.urlopen(f'{SITE}{home}/', timeout=60).read().decode()
    raw = re.sub(r'\b(href|src)="(?!https?:|/|#|data:|mailto:|javascript:|\$)(?:\./)?([^"]*)"', rf'\1="{home}/\2"', raw)
    raw = re.sub(r'<script(?![^>]*\bsrc=)[^>]*>.*?</script>', lambda m: re.sub(r"""(['"`])(?!https?:|/|three/)(?:\./)?(?=[\w./-]+\.(?:js|json|bin|glb|png|csv)\b)""", rf'\1{home}/', m[0]), raw, flags=re.S)  # files named in its scripts
    head = grab(r'<head>(.*?)</head>', raw, 'head'); body = grab(r'<body[^>]*>(.*)</body>', raw, 'body')
    keep = re.findall(r'<meta (?:property|name)="(?:og|twitter|description)[^>]*>|<script\b.*?</script>|<style>.*?</style>', head, re.S)
    keep = [re.sub(r'<style>(.*)</style>', lambda m: f'<style>@layer post{{{m[1]}}}</style>', k, flags=re.S) for k in keep]
    before = body[:body.index('<header role="banner"')]; k = body.index('<div class="entry-content"'); e = body.rindex('</article>')
    text = re.sub(r'<style>.*?</style>', lambda m: re.sub(r'(?m)^(\s*)body(?=\s*\{)', r'\1.not-here', m[0]), body[k:e], flags=re.S)  # its page-wide sizes don't apply here
    tail = re.sub(r'^(\s|</div>|<!--.*?-->)+', '', body[e + len('</article>'):], flags=re.S)
    return '\n'.join(keep) + '\n', before + text, tail, grab(r'<body([^>]*)>', raw, 'body tag')

def article(p):
    if p['external_url']: math, text, tail, attrs = visit(p); live = p['external_url']
    else:
        raw = page.render(page_type='article', post=p, posts=posts, site_name='Blog', root='/blog', author=B.AUTHOR, all_tags=[], **B.EXTRA_TEMPLATE_VARS)
        math = grab(r'<!-- MathJax 3 -->\s*(.*?)</head>', raw, 'MathJax setup')
        text = grab(r'(<div class="entry-content".*)</article>\s*<!--', raw, 'article body')
        tail = grab(r'<footer role="contentinfo"></footer>(.*)</body>', raw, 'closing scripts'); attrs = ''; live = f"{B.FEED_URL}/{p['url']}"
    text = text.replace(' style="view-transition-name: article-body"', ''); tail = re.sub(r'<!--.*?-->', '', tail, flags=re.S).strip()
    text = re.sub(r'\b(href|src)="([^"]*)"', local, text)
    act = acts.get(p['slug'], 'dash'); d = p['date']
    top = f'''<header class="top"><canvas data-act="{act}" aria-hidden="true"></canvas><div class="say"><h1>{p['title']}</h1><p><time datetime="{d:%Y-%m-%d}">{d:%B} {d.day}, {d.year}</time>{''.join(f' <a href="../#tag={esc(t.lower())}">{esc(t)}</a>' for t in p['tags'])}</p></div></header>'''
    css = f'<style>@layer blog, post;@import url(/blog/css/blog.css) layer(blog);@import url(/blog/pygments.css) layer(blog);</style>\n<style>{VARS}{doors}{PARADE}</style>\n<link rel="stylesheet" href="/critters/article.css">'
    return frame(re.sub('<.*?>', '', html.unescape(p['title'])), '../', live, css, f'<main class="wrap"><article class="post">\n{top}\n{text}\n</article></main>', math, tail + '\n', attrs, p['draft'])

(OUT / 'index.html').write_text(frame("Blog, Tim Vieira", '', B.FEED_URL + '/', f'<style>{base}{doors}#inside{{min-height:0}}#blog{{border-top:0}}{head}{items}{PARADE}</style>', f'<main id="rooms">{room}</main>'))
for p in posts:
    try: text = article(p)
    except (OSError, AssertionError, ValueError) as e:  # its own site is down or has changed shape: build.py's link to it stays
        if not p['external_url']: raise
        print('left as a link:', p['external_url'], '-', repr(e)); continue
    (OUT / p['slug']).mkdir(exist_ok=True); (OUT / p['slug'] / 'index.html').write_text(text)
print(f'{OUT}: {len(posts)} articles in the critters\' style')
