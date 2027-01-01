"""Builds the homepage, index.html, from papers.yaml, blog_posts.yaml, template.html, and the scripts in this folder.

    python critters/build.py <blog repo>/content

The blog's content folder gives the posts their dates. A new paper or post gets the act of its first
matching theme (ORDER); give it one of its own in ACT or PACT.
"""
import collections, glob, html, json, os, re, shutil, sys, unicodedata, yaml
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE); BL = sys.argv[1]
P, B = yaml.safe_load(open(f'{S}/papers.yaml')), yaml.safe_load(open(f'{S}/blog_posts.yaml'))
esc = lambda s: html.escape(s.replace('{', '').replace('}', ''))
TH = dict(tokenization='Tokenization', generation='Controlled generation', sampling='Sampling', dp='Dynamic programming', parsing='Structured prediction', automata='Formal languages', autodiff='Gradients', beam='Beam search', alignment='Alignment', semantics='Language understanding', ml='Machine learning', rl='Reinforcement learning')
TH['logic-programming'] = 'Programming languages'  # the Dyna papers; "Logic programming" in the research graph
# Every paper and post has an act of its own, drawn from what it says. One that is not listed here borrows its topic's
# until it gets one, and the build says so.
ACT = {
  'depradacorral-etal-2026-diverse-sampling': 'box',
  're-etal-2026-great-expectations': 'fan',
  'snaebjarnarson-etal-2026-stochastic-tlm': 'lifeline',
  'emara-etal-2026-smc-speculative': 'dash',
  'kiegeland-etal-2026-surprisal-units': 'measure',
  'pasti-etal-2026-prefix-parsing': 'tunnel',
  'chan-etal-2025-smc-ensembling': 'choir',
  'snaebjarnarson-etal-2026-transducing': 'codon',
  'lipkin-etal-2025-controlled-gen': 'bouncer',
  'amini-etal-2025-kl-divergence': 'tightrope',
  'xefteri-etal-2025-syntactic-posterior': 'slots',
  'loula-etal-2025-smc-control': 'split',
  'gastaldi-etal-2025-foundations-tokenization': 'roundtrip',
  'amini-etal-2025-vbon': 'crown',
  'vieira-etal-2025-canonical-bpe': 'stamp',
  'vieira-etal-2025-tokens-chars': 'tokens',
  'giulianelli-etal-2024-psycho-tokenization': 'reader',
  'amini-etal-2024-odpo': 'seesaw',
  'vieira-2023-dissertation': 'mechanic',
  'opedal-etal-2023-left-corner': 'flip',
  'butoi-etal-2023-tag': 'adjoin',
  'opedal-etal-2023-earley': 'dot',
  'zouhar-etal-2023-formal-bpe': 'merge',
  'pasti-etal-2023-bar-hillel': 'venn',
  'butoi-etal-2022-wpda': 'pushdown',
  'svete-etal-2022-failure-arcs': 'failure',
  'zmigrod-etal-2022-exact': 'swap',
  'vieira-etal-2021-automate-dp': 'xray',
  'vieira-etal-2021-searching': 'puzzle',
  'meister-etal-2021-conditional': 'disco',
  'zmigrod-etal-2021-sampling': 'web',
  'zmigrod-etal-2021-efficient': 'webavg',
  'zmigrod-etal-2021-finding': 'podium',
  'zmigrod-etal-2021-higher': 'dolls',
  'meister-etal-2020-beam-answer': 'beam',
  'zmigrod-etal-2020-please': 'root',
  'meister-etal-2020-best-first': 'bestfirst',
  'francislandau-etal-2020-wrla': 'sack',
  'white-etal-2020-universal': 'toolkit',
  'vieira-etal-2018-failure': 'train',
  'vieira-etal-2017-dyna': 'levers',
  'vieira-etal-2017-learning-to-prune': 'prune',
  'vieira-etal-2016-speed': 'waiter',
  'white-etal-2016-universal': 'traits',
  'cotterell-etal-2016-joint': 'funny',
  'roy-etal-2015-reasoning': 'apples',
  'naradowsky-etal-2012-grammarless': 'tandem',
  'sammons-etal-2009-relational': 'align',
}
PACT = {
  'Value Functions Are Not Just Expected Returns': 'rewards',
  'Steering Word Embeddings': 'balance',
  'Better Sampling with Replacement': 'bungee',
  'Ideas for Testing Randomized Algorithms': 'inspect',
  'Conditional Poisson Sampling': 'boat',
  'The Wobbly Table Theorem': 'table',
  'Interactive KL Divergence Fitting': 'twohump',
  'Fast Rank-One Updates to Matrix Inverse?': 'rankone',
  'On the Distribution of the Smallest Indices': 'race',
  'On the Distribution Functions of Order Statistics': 'lineup',
  'Animation of the Inverse Transform Method': 'cdf',
  'Generating Truncated Random Variates': 'curtains',
  'Algorithms for Sampling Without Replacement': 'bar',
  'The Restart Acceleration Trick: A Cure for the Heavy Tail of Wasted Time': 'restart',
  'Faster Reservoir Sampling by Waiting': 'wait',
  'The Likelihood-Ratio Gradient': 'toss',
  'Steepest Ascent': 'normball',
  'Black-Box Optimization': 'blackbox',
  'Backprop Is Not Just the Chain Rule': 'relay',
  'Estimating Means in a Finite Universe': 'jar',
  'How to Test Gradient Implementations': 'straddle',
  'Counterfactual Reasoning and Learning from Logged Data': 'whatif',
  'Heaps for Incremental Computation': 'heaptree',
  'Reversing a Sequence with Sublinear Space': 'checkpoint',
  'Evaluating ∇f(x) Is as Fast as f(x)': 'twins',
  'Fast Sigmoid Sampling': 'slide',
  'Sqrt-Biased Sampling': 'chef',
  'The Optimal Proposal Distribution Is Not P': 'notp',
  'Dimensional Analysis of Gradient Ascent': 'peg',
  'Gradient-Based Hyperparameter Optimization and the Implicit Function Theorem': 'puppet',
  'Multidimensional Array Index': 'unroll',
  'Gradient of a Product': 'duck',
  'Multiclass Logistic Regression and Conditional Random Fields Are the Same Thing': 'costume',
  'Conditional Random Fields as Deep Learning Models?': 'trenchcoat',
  'Log-Real Number Class': 'mirror',
  'Importance Sampling': 'reweigh',
  'Numerically Stable P-Norms': 'balloon',
  'KL-Divergence as an Objective Function': 'umbrella',
  'Complex-Step Derivative': 'sidestep',
  'Gumbel-Max Trick and Weighted Reservoir Sampling': 'throne',
  'Gumbel-Max Trick': 'gumbel',
  'Rant Against Grid Search': 'rant',
  'Expected Value of a Quadratic and the Delta Method': 'hug',
  'Visualizing High-Dimensional Functions with Cross-Sections': 'section',
  'Exp-Normalize Trick': 'ceiling',
  'Gradient-Vector Product': 'shadow',
  # Drafts: not in blog_posts.yaml, so only the blog shows these. If a draft is renamed, rename it here too.
  'Semirings: A Powerful Abstraction for Dynamic Programming': 'distribute',
  'Weighted Context-Free Grammars': 'sprout',
  'Weighted Grammars as Algebraic Systems': 'stairs',
  'Solving Linear Grammars Exactly': 'halves',
  "Newton's Method for Weighted Grammars": 'apple',
  'From Weighted Grammars to Dyna Programs': 'template',
  'Discrete KL Divergence: N-gram Distillation': 'mixmatch',
  'Control Variates Are Just Linear Regression': 'leash',
  'How to Think About Bad Luck': 'luckydraw',
  'The Simple Idea Behind EM': 'fillin',
  'Bandit Feedback: Fill in the Blanks': 'oneanswer',
  'Importance Sampling for Variance Reduction': 'lighten',
  'A Tempting Algorithm for Inverting Max': 'vanish',
  'Learn Automatic Differentiation': 'plusequals',
  'Importance Sampling with Auxiliary Randomness': 'samegang',
}
ORDER = [('gumbel', 'gumbel'), ('swor', 'bar'), ('logic-programming', 'therefore'), ('beam', 'treebeam'), ('alignment', 'verdict'), ('rl', 'coin'), ('automata', 'states'), ('semantics', 'nest'), ('tokenization', 'tokens'), ('autodiff', 'growth'), ('parsing', 'arcs'), ('dp', 'stack'), ('generation', 'split'), ('ml', 'fitline')]
act = lambda over, th: over or next((a for t, a in ORDER if t in th), 'dash')
mini = lambda a: f'<canvas data-act="{a}" aria-hidden="true"></canvas>'
LAB = dict(arXiv='arXiv', code='code', data='data', openreview='OpenReview', poster='poster', slides='slides', video='video')
def paper(p):
    eq = set(p.get('equal_contribution') or [])
    au = ', '.join((f'<b>{esc(a)}</b>' if a == 'Tim Vieira' else esc(a)) + ('*' if i in eq else '') for i, a in enumerate(p['authors']))
    l = p['links']; ln = [(LAB[k], l[k]) for k in LAB if l.get(k)] + [(o['label'], o['url']) for o in l.get('other', [])]
    text = esc(re.sub("[🏆🌟🎤]", "", p.get("note") or "").replace(" ;", ";").strip()); won = next((e for e in '🏆🎤🌟' if e in (p.get('note') or '')), '')  # in papers.yaml, a trophy earns a proud critter, a microphone (oral) an orator, a star a spotlight
    note = f'<br><i class="note">{text}</i>' if text and not won else ''
    who = {'🏆': 'trophy" data-size="70x96' if 'Outstanding' in text or text.startswith('Best') else 'rosette" data-size="70x70', '🎤': 'orator" data-size="112x70', '🌟': 'spotlight" data-size="112x70'}.get(won)
    prize = f'<p class="won"><canvas data-act="{who}" aria-hidden="true"></canvas><i class="note">{text}</i></p>' if won else ''
    v = p['venue'] if str(p['year']) in p['venue'] else f"{p['venue']} {p['year']}"
    u = str(p.get('venue_url') or ''); vh = f'<a href="{esc(u)}">{esc(v)}</a>' if u.startswith('http') else esc(v)
    return f'''<li data-t="{' '.join(p['themes'])}">{mini(act(ACT.get(p['id']), p['themes']))}<div><a class="t" href="{esc(l['url'])}">{esc(p['title'])}</a><p>{au}</p><p><i>{vh}</i>{note}</p>{prize}<p class="l">{' '.join(f'<a href="{esc(u)}">{esc(n)}</a>' for n, u in ln)}</p></div></li>'''
dates, tags = {}, {}
for f in glob.glob(f'{BL}/*.md'):
    s = open(f).read()[:1500]; t = re.search(r'^title: *(.*)', s, re.M); d = re.search(r'^date: *(\S+)', s, re.M)
    if t and d and not re.search(r'^status: *draft', s, re.M): dates[t[1].strip()] = d[1]; g = re.search(r'^tags: *(.*)', s, re.M); tags[t[1].strip()] = [x.strip().lower() for x in (g[1] if g else '').split(',') if x.strip()]
when = lambda b: dates.get(b['title'], f"{b['year']}-01-01")
MON = 'January February March April May June July August September October November December'.split()
def post(b):
    y, m, d = when(b).split('-')
    day = f'{MON[int(m) - 1]} {int(d)}, {y}' if b['title'] in dates else y
    u = AT.get(b['url'].rstrip('/'), b['url'])
    return f'''<li data-g="{esc(' '.join(tags.get(b['title'], [])))}">{mini(act(PACT.get(b['title']), b['themes']))}<div><a class="t" href="{esc(u)}">{esc(b['title'])}</a><p><i>{day}</i></p></div></li>'''
slugify = lambda t: re.sub(r'[-\s]+', '-', re.sub(r'[^\w\s-]', '', unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower())).strip('-')  # as the blog's build.py does
AT = {b['url'].rstrip('/'): f"https://timvieira.github.io/blog/{slugify(b['title'])}/" for b in B}  # every post at its address on the blog, also those with a site of their own
cnt = collections.Counter(t for p in P for t in p['themes'])
posts, yr = '', ''
tn = collections.Counter(g for b in B for g in tags.get(b['title'], []))  # the blog's own tags; rarer ones wait behind "More tags"
tagchip = lambda g: f'<button type="button" data-g="{esc(g)}"{" hidden" if tn[g] < 5 else ""} aria-pressed="false">{esc(NAMES.get(g, g.replace("-", " ").capitalize()))} <small>{tn[g]}</small></button>'
NAMES = {'rl': 'RL', 'crf': 'CRF', 'monte-carlo': 'Monte Carlo', 'lagrange-multipliers': 'Lagrange multipliers', 'datastructures': 'Data structures'}
for b in sorted(B, key=when, reverse=True):
    if when(b)[:4] != yr: yr = when(b)[:4]; posts += f'<li class="yr">{yr}</li>\n'
    posts += post(b) + '\n'
out = open(f'{HERE}/template.html').read()
for k, v in dict(PAPERS='\n'.join(map(paper, P)), POSTS=posts, TAGS='<button type="button" data-g="" aria-pressed="true">All</button>' + ''.join(tagchip(g) for g, _ in tn.most_common()) + '<button type="button" id="moretags">More tags</button>', CHIPS='<button type="button" data-t="">All</button>' + ''.join(f'<button type="button" data-t="{t}">{TH.get(t, t)} <small>{n}</small></button>' for t, n in cnt.most_common()) + '<a href="https://timvieira.github.io/experimental/research-graph.html">Research graph</a>', NP=str(len(P)), NB=str(len(B)), SCRIPT=''.join(('{ let fitMath = null, rolling = false;\n%s}\n' if f == 'proof' else '%s') % open(f'{HERE}/{f}.js').read() for f in ('stage', 'acts_papers', 'acts_posts', 'common', 'tags', 'proof', 'page')), ).items():
    out = out.replace('{{' + k + '}}', v)
assert '{{' not in re.sub(r'<script>.*</script>', '', out, flags=re.S), re.findall(r'\{\{\w+', out)
open(f'{S}/index.html', 'w').write(out)
# Redirects from where these pages were first shown: critters/ to the front page, critters/blog/ to the blog.
def moved(path, to):
    os.makedirs(f'{HERE}/{path}', exist_ok=True)
    open(f'{HERE}/{path}index.html', 'w').write(f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Tim Vieira</title>
<!-- This page moved. Built by critters/build.py. -->
<link rel="canonical" href="https://timvieira.github.io{to}">
<meta name="robots" content="noindex">
<script>location.replace('{to}' + location.hash)</script>
<meta http-equiv="refresh" content="0; url={to}">
</head>
<body><a href="{to}">timvieira.github.io{to}</a></body>
</html>
''')
shutil.rmtree(f'{HERE}/blog', ignore_errors=True)
moved('', '/'); moved('blog/', '/blog/')
for b in B: s = slugify(b['title']); moved(f'blog/{s}/', f'/blog/{s}/')
print(f'index.html: {len(P)} papers, {len(B)} posts')
used = collections.Counter(re.findall(r'data-act="(\w+)"', re.sub(r'<script>.*</script>', '', out, flags=re.S)))
for p in P + B:
    if p.get('id') not in ACT and p['title'] not in PACT: print('needs an act of its own:', p['title'])
src = lambda *fs: ''.join(open(f'{HERE}/{f}.js').read() for f in fs)
js = src('stage', 'acts_papers', 'acts_posts')
# The same critters for the other pages: the blog and the research graph, which shows an item's act by its title.
acts = {p['title'].replace('{', '').replace('}', ''): act(ACT.get(p['id']), p['themes']) for p in P} | PACT | {b['title']: act(PACT.get(b['title']), b['themes']) for b in B}  # PACT also has the drafts
open(f'{HERE}/critters.js', 'w').write('''// Built by critters/build.py from the scripts in critters/; do not edit. Wrapped, so that nothing here gets in the way of a page's own scripts.
(() => {
const TAG_NAMES = ''' + json.dumps(NAMES) + ', ACTS_OF = ' + json.dumps(acts, ensure_ascii=False) + ';\n' + js + src('prelude', 'common')
    + "if ($('guide')) {\n" + src('blog', 'proof') + "}\nif ($('postlist')) {\n" + src('tags') + "}\n"
    + '''window.critters = { mount, act: actOf, unmount: cv => { const s = cv._s; if (!s) return; io.unobserve(cv); seen.delete(s); stages.splice(stages.indexOf(s), 1); } };
})();
''')
# The blog's template (template.html in the blog repo) uses the homepage's own styles: the bar and the crowd on every page, and the Blog room's for the archive.
blocks = re.findall(r'<style>(.*?)</style>', open(f'{HERE}/template.html').read().split('<noscript>')[0], re.S); pick = lambda key: next(b for b in blocks if key in b).strip()
base = pick(':root{'); bar = pick('#doors{position') + '\n.parade{height:120px}.parade canvas{height:120px}footer{display:block;margin:0;padding:32px 0 0;border-top:2px solid var(--ink)}\n'
note = '/* Built by critters/build.py from critters/template.html; do not edit. */\n'
open(f'{HERE}/frame.css', 'w').write(note + re.search(r':root\{.*?\}', base)[0] + '\n' + bar)
open(f'{HERE}/archive.css', 'w').write('\n'.join([note.strip(), base, bar.strip(), '#inside{min-height:0}#blog{border-top:0}', pick('.head{'), pick('.items{')]) + '\n')
lost = [a for a in {**used, **dict.fromkeys(PACT.values())} if not re.search(rf"(ACTS\.{a}\b|(mini|fun)\('{a}')", js)]
assert not lost, f'no such act: {lost}'
print('acts used twice:', [a for a, n in used.items() if n > 1 and a not in ('parade', 'entry', 'washline', 'tagger', 'title')] or 'none')
