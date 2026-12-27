"""Builds critters/index.html from papers.yaml, blog_posts.yaml, template.html, stage.js and page.js.

    python critters/build.py <blog repo>/content

The blog's content folder gives the posts their dates. A new paper or post gets the act of its first
matching theme (ORDER); give it one of its own in ACT or PACT.
"""
import collections, glob, html, os, re, sys, yaml
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(HERE); BL = sys.argv[1]
P, B = yaml.safe_load(open(f'{S}/papers.yaml')), yaml.safe_load(open(f'{S}/blog_posts.yaml'))
esc = lambda s: html.escape(s.replace('{', '').replace('}', ''))
TH = dict(tokenization='Tokenization', generation='Controlled generation', sampling='Sampling', dp='Dynamic programming', parsing='Structured prediction', automata='Formal languages', autodiff='Gradients', beam='Beam search', alignment='Alignment', semantics='Language understanding', ml='Machine learning', rl='Reinforcement learning')
TH['logic-programming'] = 'Logic programming'
# Which little act goes with what: by id first, then by the first theme that matches.
ACT = {'kiegeland-etal-2026-surprisal-units': 'measure', 'butoi-etal-2022-wpda': 'pushdown', 'svete-etal-2022-failure-arcs': 'failure', 'vieira-etal-2018-failure': 'failure', 'butoi-etal-2023-tag': 'adjoin', 'zouhar-etal-2023-formal-bpe': 'merge', 'vieira-etal-2025-canonical-bpe': 'merge',
  'depradacorral-etal-2026-diverse-sampling': 'pgram', 're-etal-2026-great-expectations': 'drop', 'snaebjarnarson-etal-2026-stochastic-tlm': 'transduce', 'emara-etal-2026-smc-speculative': 'dash', 'chan-etal-2025-smc-ensembling': 'split',
  'snaebjarnarson-etal-2026-transducing': 'transduce', 'lipkin-etal-2025-controlled-gen': 'bar', 'amini-etal-2025-kl-divergence': 'fit', 'xefteri-etal-2025-syntactic-posterior': 'arcs', 'loula-etal-2025-smc-control': 'split', 'amini-etal-2025-vbon': 'crown',
  'opedal-etal-2023-left-corner': 'reverse', 'pasti-etal-2023-bar-hillel': 'venn', 'zmigrod-etal-2022-exact': 'swap', 'zmigrod-etal-2020-please': 'root', 'meister-etal-2020-best-first': 'bestfirst', 'roy-etal-2015-reasoning': 'count', 'pasti-etal-2026-prefix-parsing': 'stack',
  'vieira-etal-2017-learning-to-prune': 'prune', 'vieira-etal-2016-speed': 'waiter', 'zmigrod-etal-2021-efficient': 'arcs', 'zmigrod-etal-2021-finding': 'crown', 'zmigrod-etal-2021-sampling': 'arcs', 'opedal-etal-2023-earley': 'dot', 'vieira-etal-2021-searching': 'inspect', 'vieira-2023-dissertation': 'stack', 'meister-etal-2021-conditional': 'bar'}
PACT = {'Steering Word Embeddings': 'compass', 'Ideas for Testing Randomized Algorithms': 'inspect', 'The Wobbly Table Theorem': 'table', 'Interactive KL Divergence Fitting': 'fit', 'How to Test Gradient Implementations': 'inspect', 'Reversing a Sequence with Sublinear Space': 'reverse', 'Conditional Poisson Sampling': 'bar',
  'KL-Divergence as an Objective Function': 'fit', 'The Optimal Proposal Distribution Is Not P': 'fit', 'Importance Sampling': 'fit', 'Fast Sigmoid Sampling': 'slide', 'Faster Reservoir Sampling by Waiting': 'wait', 'The Restart Acceleration Trick: A Cure for the Heavy Tail of Wasted Time': 'restart', 'Fast Rank-One Updates to Matrix Inverse?': 'rankone',
  'Better Sampling with Replacement': 'drop', 'Value Functions Are Not Just Expected Returns': 'coin', 'Estimating Means in a Finite Universe': 'count', 'Multidimensional Array Index': 'count', 'Rant Against Grid Search': 'valley', 'Counterfactual Reasoning and Learning from Logged Data': 'swap', 'Heaps for Incremental Computation': 'stack', 'Conditional Random Fields as Deep Learning Models?': 'arcs'}
ORDER = [('gumbel', 'gumbel'), ('swor', 'bar'), ('logic-programming', 'therefore'), ('beam', 'beam'), ('alignment', 'seesaw'), ('rl', 'coin'), ('automata', 'states'), ('semantics', 'nest'), ('tokenization', 'tokens'), ('optimization', 'valley'), ('autodiff', 'relay'), ('numerical', 'blocks'), ('parsing', 'arcs'), ('dp', 'stack'), ('generation', 'split'), ('sampling', 'drop'), ('ml', 'fitline')]
act = lambda over, th: over or next((a for t, a in ORDER if t in th), 'dash')
mini = lambda a: f'<canvas data-act="{a}" aria-hidden="true"></canvas>'
LAB = dict(arXiv='arXiv', code='code', data='data', openreview='OpenReview', poster='poster', slides='slides', video='video')
def paper(p):
    eq = set(p.get('equal_contribution') or [])
    au = ', '.join((f'<b>{esc(a)}</b>' if a == 'Tim Vieira' else esc(a)) + ('*' if i in eq else '') for i, a in enumerate(p['authors']))
    l = p['links']; ln = [(LAB[k], l[k]) for k in LAB if l.get(k)] + [(o['label'], o['url']) for o in l.get('other', [])]
    text = esc(re.sub("[🏆🌟🎤]", "", p.get("note") or "").replace(" ;", ";").strip()); won = '🏆' in (p.get('note') or '')  # a trophy in papers.yaml earns a proud critter
    note = f'<br><i class="note">{text}</i>' if text and not won else ''
    prize = f'''<p class="won"><canvas data-act="{'trophy" data-size="70x96' if 'Outstanding' in text or text.startswith('Best') else 'rosette" data-size="70x70'}" aria-hidden="true"></canvas><i class="note">{text}</i></p>''' if won else ''
    v = p['venue'] if str(p['year']) in p['venue'] else f"{p['venue']} {p['year']}"
    return f'''<li data-t="{' '.join(p['themes'])}">{mini(act(ACT.get(p['id']), p['themes']))}<div><a class="t" href="{esc(l['url'])}">{esc(p['title'])}</a><p>{au}</p><p><i>{esc(v)}</i>{note}</p>{prize}<p class="l">{' '.join(f'<a href="{esc(u)}">{esc(n)}</a>' for n, u in ln)}</p></div></li>'''
dates = {}
for f in glob.glob(f'{BL}/*.md'):
    s = open(f).read()[:1500]; t = re.search(r'^title: *(.*)', s, re.M); d = re.search(r'^date: *(\S+)', s, re.M)
    if t and d and not re.search(r'^status: *draft', s, re.M): dates[t[1].strip()] = d[1]
when = lambda b: dates.get(b['title'], f"{b['year']}-01-01")
MON = 'January February March April May June July August September October November December'.split()
def post(b):
    y, m, d = when(b).split('-')
    day = f'{MON[int(m) - 1]} {int(d)}, {y}' if b['title'] in dates else y
    return f'''<li>{mini(act(PACT.get(b['title']), b['themes']))}<div><a class="t" href="{esc(b['url'])}">{esc(b['title'])}</a><p><i>{day}</i></p></div></li>'''
cnt = collections.Counter(t for p in P for t in p['themes'])
out = open(f'{HERE}/template.html').read()
for k, v in dict(PAPERS='\n'.join(map(paper, P)), POSTS='\n'.join(map(post, sorted(B, key=when, reverse=True))), CHIPS='<button type="button" data-t="">All</button>' + ''.join(f'<button type="button" data-t="{t}">{TH.get(t, t)} <small>{n}</small></button>' for t, n in cnt.most_common()), NP=str(len(P)), NB=str(len(B)), SCRIPT=open(f'{HERE}/stage.js').read() + open(f'{HERE}/page.js').read(), **{f'N_{t.replace("-", "_")}': str(n) for t, n in cnt.items()}).items():
    out = out.replace('{{' + k + '}}', v)
assert '{{' not in re.sub(r'<script>.*</script>', '', out, flags=re.S), re.findall(r'\{\{\w+', out)
open(f'{HERE}/index.html', 'w').write(out)
print(f'critters/index.html: {len(P)} papers, {len(B)} posts')
