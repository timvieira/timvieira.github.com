/* dyna-pi site: highlighter, hero demo, semiring playground, stepper, chart.
 * Every program and every complexity bound shown on this page is real
 * dyna-pi output (see the tutorial notebook, docs/Demo.ipynb). */
(function () {
  'use strict';

  // ------------------------------------------------------------------ utils
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const SVGNS = 'http://www.w3.org/2000/svg';
  const svg = (tag, attrs = {}, parent) => {
    const el = document.createElementNS(SVGNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------ highlighter
  // Colors follow dyna-pi's own pretty-printer: variables green, inputs
  // purple, outputs gold, aggregators blue, values magenta.
  const TOKEN = /(%.*$)|("[^"\n]*")|(`[^`\n]*`)|(\+=|:-)|(\$gen\d+)|(\d+(?:\.\d+)?)|([A-Za-z_][A-Za-z0-9_₀-₉]*)/gm;
  const KEYWORDS = new Set(['inputs', 'input', 'outputs', 'output', 'params']);
  function highlight(text, inputs = [], outputs = []) {
    const ins = new Set(inputs), outs = new Set(outputs);
    let out = '', last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(text))) {
      out += esc(text.slice(last, m.index));
      const t = m[0];
      let cls = null;
      if (m[1]) cls = 'com';
      else if (m[2]) cls = 'str';
      else if (m[3]) cls = 'num';
      else if (m[4]) cls = 'agg';
      else if (m[5]) cls = 'gen';
      else if (m[6]) cls = 'num';
      else if (m[7]) {
        if (KEYWORDS.has(t) && text[m.index + t.length] === ':') cls = 'kw';
        else if (/^[A-Z_]/.test(t)) cls = 'var';
        else if (ins.has(t)) cls = 'in';
        else if (outs.has(t)) cls = 'out';
      }
      out += cls ? `<span class="tok-${cls}">${esc(t)}</span>` : esc(t);
      last = m.index + t.length;
    }
    return out + esc(text.slice(last));
  }
  // Wrap each source line in <span class="ln"> so long lines wrap with a
  // hanging indent instead of forcing a horizontal scrollbar.  Tags that are
  // open across a line break are closed and reopened around it.
  function lineify(html) {
    const open = [];
    return html.split('\n').map((line) => {
      const prefix = open.map((t) => t.tag).join('');
      line.replace(/<(\/?)([a-z]+)([^>]*)>/gi, (tag, close, name) => {
        if (close) open.pop(); else open.push({ tag, name });
        return tag;
      });
      const suffix = open.slice().reverse().map((t) => `</${t.name}>`).join('');
      const body = prefix + line + suffix;
      return `<span class="ln">${body.replace(/<[^>]*>/g, '') ? body : body + ' '}</span>`;
    }).join('');
  }
  const wrapLines = (el) => { el.innerHTML = lineify(el.innerHTML.replace(/\n$/, '')); };
  const words = (el, attr) => (el.getAttribute(attr) || '').split(/\s+/).filter(Boolean);
  document.querySelectorAll('pre.dyna[data-outputs], pre.dyna[data-inputs], .dyna-inline').forEach((el) => {
    el.innerHTML = highlight(el.textContent, words(el, 'data-inputs'), words(el, 'data-outputs'));
  });
  document.querySelectorAll('pre.py, pre.dyna[data-outputs], pre.bib').forEach(wrapLines);

  // ------------------------------------------------------------ copy / nav
  function copyText(text, btn) {
    const done = () => { const o = btn.textContent; btn.textContent = 'copied!'; setTimeout(() => (btn.textContent = o), 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
  }
  document.querySelectorAll('.install-chip').forEach((chip) => {
    const b = $('.copy', chip);
    b.addEventListener('click', () => copyText(chip.dataset.copy, b));
  });
  const bibBtn = $('#copy-bib');
  if (bibBtn) bibBtn.addEventListener('click', () => copyText($('#bib').textContent, bibBtn));
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // --------------------------------------------------------------- hero demo
  const DEMOS = [
    {
      tab: 'length-4 paths',
      inputs: ['w'], outputs: ['total'],
      before: 'total += w(Y1,Y2) * w(Y2,Y3) * w(Y3,Y4) * w(Y4,Y5).',
      costBefore: 'O(n⁵)',
      call: 'path4.beam(50, 5).best',
      after:
`$gen26(Y4) += w(Y4,Y5).
$gen3(Y3) += $gen26(Y4) * w(Y3,Y4).
$gen8(Y2) += $gen3(Y3) * w(Y2,Y3).
total += $gen8(Y2) * w(Y1,Y2).`,
      costAfter: 'O(n²)',
      note: 'Beam search over fold/unfold sequences discovers the right variable-elimination order. Runtime bound: n⁵ + n⁴ + n³ + n² + 2 → 4n² + 3n + 5.'
    },
    {
      tab: 'sum over all paths',
      inputs: ['start', 'edge', 'stop'], outputs: ['goal'],
      before:
`path([X]) += stop(X).
path([X1,X2|Xs]) += edge(X1,X2) * path([X2|Xs]).
goal += start(X) * path([X|Xs]).`,
      costBefore: 'unbounded',
      call: 'p.optimizer(p_greedy=0.5, seed=0).run(200).optimize_plans().prune()',
      after:
`goal += $gen130(X) * start(X).
$gen130(X) += $gen130(X2) * edge(X,X2).
$gen130(X) += stop(X).`,
      costAfter: 'O(n²)',
      note: 'The naive program materializes every path as an explicit list, infinitely many on a cyclic graph. The optimizer folds the lists away and recovers the classic backward recurrence: n² + 4n + 6.'
    },
    {
      tab: 'CKY parsing',
      inputs: ['rewrite', 'word', 'length'], outputs: ['total'],
      before:
`phrase(X,I,K) += rewrite(X,W) * word(W,I,K).
phrase(X,I,K) += rewrite(X,Y,Z) * phrase(Y,I,J) * phrase(Z,J,K).
total += phrase(s,0,N) * length(N).`,
      costBefore: 'O(k³n³)',
      call: "cky.define('tmp(X,I,J,Z) += rewrite(X,Y,Z) * phrase(Y,I,J).').megafolds()[0]",
      after:
`phrase(X,I,K) += tmp(X,I,J,Z) * phrase(Z,J,K).
phrase(X,I,K) += rewrite(X,W) * word(W,I,K).
total += phrase(s,0,N) * length(N).
tmp(X,I,J,Z) += rewrite(X,Y,Z) * phrase(Y,I,J).`,
      costAfter: 'O(k³n² + k²n³)',
      note: 'The "hook trick": folding in an intermediate item means no rule ranges over all six variables X, Y, Z, I, J, K at once. k = grammar symbols, n = sentence length.'
    }
  ];

  (function heroDemo() {
    const tabs = $('.demo-tabs'), card = $('.demo-card');
    if (!tabs) return;
    let cur = 0, timer = null;
    const PERIOD = 9000;
    DEMOS.forEach((d, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.role = 'tab'; b.innerHTML = `${esc(d.tab)}<span class="bar"></span>`;
      b.addEventListener('click', () => { show(i); stop(); });
      tabs.appendChild(b);
    });
    function show(i) {
      cur = i;
      const d = DEMOS[i];
      [...tabs.children].forEach((b, j) => {
        b.setAttribute('aria-selected', String(i === j));
        const bar = $('.bar', b);
        bar.style.transition = 'none'; bar.style.width = '0';
      });
      $('[data-slot=before]', card).innerHTML = lineify(highlight(d.before, d.inputs, d.outputs));
      $('[data-slot=after]', card).innerHTML = lineify(highlight(d.after, d.inputs, d.outputs));
      $('.before .cost', card).textContent = d.costBefore;
      $('.after .cost', card).textContent = d.costAfter;
      $('.call', card).textContent = d.call;
      $('.demo-note', card).textContent = d.note;
      card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
      if (timer && !reduced) {
        const bar = $('.bar', tabs.children[i]);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          bar.style.transition = `width ${PERIOD}ms linear`; bar.style.width = '100%';
        }));
      }
    }
    function stop() { clearInterval(timer); timer = null; }
    if (!reduced) {
      timer = setInterval(() => show((cur + 1) % DEMOS.length), PERIOD);
      card.addEventListener('mouseenter', stop, { once: true });
    }
    show(0);
  })();

  // ------------------------------------------------------ semiring playground
  // goal ⊕= start(I) ⊗ beta(I).   beta(J) ⊕= stop(J).   beta(I) ⊕= w(I,J) ⊗ beta(J).
  const NODES = {
    A: { x: 90, y: 150 }, B: { x: 230, y: 62 }, C: { x: 250, y: 238 }, D: { x: 400, y: 92 }, E: { x: 500, y: 200 }
  };
  const EDGES = [
    { u: 'A', v: 'B', sym: 'a', cost: 2, p: 0.6 },
    { u: 'A', v: 'C', sym: 'b', cost: 5, p: 0.4 },
    { u: 'B', v: 'C', sym: 'c', cost: 1, p: 0.5 },
    { u: 'B', v: 'D', sym: 'd', cost: 5, p: 0.5 },
    { u: 'C', v: 'D', sym: 'e', cost: 3, p: 0.3 },
    { u: 'C', v: 'E', sym: 'f', cost: 6, p: 0.7 },
    { u: 'D', v: 'E', sym: 'g', cost: 1, p: 1.0 }
  ];
  const START = 'A', STOP = 'E';
  const fmtNum = (x) => (Number.isInteger(x) ? String(x) : String(+x.toFixed(4)));
  const setOf = (xs) => [...new Set(xs)].sort((a, b) => a.length - b.length || a.localeCompare(b));
  // `call` is the exact dyna-pi code for each tab; `p` is the program above
  // plus the graph's edges.  Every answer below was checked against dyna-pi.
  const SEMIRINGS = [
    {
      key: 'minplus', name: 'Shortest path', ops: '(min, +)', plusMeans: 'min', timesMeans: '+', wIs: 'edge cost',
      call: 'p.lift_semiring(dyna.MinPlus).sol()',
      zero: Infinity, one: 0, plus: Math.min, mul: (a, b) => a + b, w: (e) => e.cost,
      fmt: fmtNum, ewfmt: (e) => String(e.cost), best: (a, b) => a < b,
      explain: (g) => `Edge weights are costs. The cheapest route costs ${fmtNum(g)} (highlighted), and dyna-pi returns that route along with the cost. This is the Bellman–Ford recurrence; Dijkstra's algorithm is the same program run with a priority-ordered agenda.`
    },
    {
      key: 'viterbi', name: 'Most probable path', ops: '(max, ×)', plusMeans: 'max', timesMeans: '×', wIs: 'edge probability',
      call: 'p.lift_semiring(dyna.MaxTimes).sol()',
      zero: 0, one: 1, plus: Math.max, mul: (a, b) => a * b, w: (e) => e.p,
      fmt: fmtNum, ewfmt: (e) => String(e.p), best: (a, b) => a > b,
      explain: (g) => `Edge weights are probabilities. The single most probable path has probability ${fmtNum(g)} (highlighted), and dyna-pi returns the path with it. This is the Viterbi algorithm.`
    },
    {
      key: 'sum', name: 'Total probability', ops: '(+, ×)', plusMeans: '+', timesMeans: '×', wIs: 'edge probability',
      call: 'p.sol()          # ordinary numbers: no lifting needed',
      zero: 0, one: 1, plus: (a, b) => a + b, mul: (a, b) => a * b, w: (e) => e.p,
      fmt: fmtNum, ewfmt: (e) => String(e.p),
      explain: (g) => `Summing over all paths gives ${fmtNum(g)}. The probabilities leaving every node sum to one, so a random walk from A is certain to reach E. This is the pattern behind the forward and inside algorithms.`
    },
    {
      key: 'count', name: 'Count paths', ops: '(+, ×)', plusMeans: '+', timesMeans: '×', wIs: '1',
      call: 'p.sol()          # with every w(I,J) += 1.',
      zero: 0, one: 1, plus: (a, b) => a + b, mul: (a, b) => a * b, w: () => 1,
      fmt: fmtNum, ewfmt: () => '1',
      explain: (g) => `Give every edge weight 1 and the same program counts paths. There are ${g} paths from A to E. This is also how the CKY program above counts parses.`
    },
    {
      key: 'bool', name: 'Reachability', ops: '(∨, ∧)', plusMeans: 'or', timesMeans: 'and', wIs: 'true',
      call: 'p.lift_semiring(dyna.Boolean).sol()',
      zero: false, one: true, plus: (a, b) => a || b, mul: (a, b) => a && b, w: () => true,
      fmt: (x) => String(x), ewfmt: () => '',
      explain: (g) => `Can we get from A to E? ${g ? 'Yes.' : 'No.'} In the Boolean semiring a Dyna program is a Datalog program, and this one computes reachability (transitive closure).`
    },
    {
      key: 'lang', name: 'All paths as strings', ops: '(∪, ·)', plusMeans: 'union', timesMeans: 'concatenation', wIs: 'a letter',
      call: "dyna.Program(rules + edges, semiring=dyna.Symbol).sol()\n# edges written as  w(a,b) += `a`.",
      zero: [], one: [''], w: (e) => [e.sym],
      plus: (a, b) => setOf(a.concat(b)),
      mul: (a, b) => setOf(a.flatMap((x) => b.map((y) => x + y))),
      fmt: (x) => (x.length ? x.map((s) => s || 'ε').join(' + ') : '∅'), ewfmt: (e) => e.sym,
      explain: (g) => `Each edge is a letter, so the value is the set of all ${g.length} paths, spelled out. dyna-pi's Symbol semiring returns the same set in factored form, b⋅f + a⋅(c⋅f + d⋅g) + b⋅e⋅g + a⋅c⋅e⋅g, and on cyclic graphs the answer is a regular expression.`
    }
  ];
  const isZero = (S, x) => (Array.isArray(x) ? x.length === 0 : x === S.zero);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  (function playground() {
    const g = $('#graph');
    if (!g) return;
    let S = SEMIRINGS[0], beta = {}, iter = 0, converged = false, runTimer = null;

    // draw static graph
    const defs = svg('defs', {}, g);
    const mk = svg('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    svg('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#b9ae9e' }, mk);
    const mk2 = svg('marker', { id: 'arr-hot', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, defs);
    svg('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#b8326b' }, mk2);
    const R = 22;
    EDGES.forEach((e) => {
      const a = NODES[e.u], b = NODES[e.v];
      const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy);
      const x1 = a.x + (dx / L) * R, y1 = a.y + (dy / L) * R, x2 = b.x - (dx / L) * (R + 3), y2 = b.y - (dy / L) * (R + 3);
      e.el = svg('line', { class: 'edge', x1, y1, x2, y2, 'marker-end': 'url(#arr)' }, g);
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, nx = -dy / L, ny = dx / L;
      e.label = svg('text', { class: 'ew', x: mx + nx * 13, y: my + ny * 13 + 4, 'text-anchor': 'middle' }, g);
    });
    for (const k in NODES) {
      const n = NODES[k];
      const grp = svg('g', { class: 'node' + (k === START ? ' start' : '') + (k === STOP ? ' stop' : '') }, g);
      svg('circle', { cx: n.x, cy: n.y, r: R }, grp);
      svg('text', { class: 'name', x: n.x, y: n.y }, grp).textContent = k;
      n.v = svg('text', { class: 'v', x: n.x, y: n.y + R + 18 }, grp);
      n.g = grp;
    }
    const tStart = svg('text', { class: 'tag', x: NODES.A.x - 62, y: NODES.A.y - 30 }, g); tStart.textContent = 'start';
    const tStop = svg('text', { class: 'tag', x: NODES.E.x + 4, y: NODES.E.y - 32 }, g); tStop.textContent = 'stop';

    // tabs
    const tabs = $('.sr-tabs');
    SEMIRINGS.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.role = 'tab';
      b.innerHTML = `${esc(s.name)}<small>${esc(s.ops)}</small>`;
      b.addEventListener('click', () => select(i));
      tabs.appendChild(b);
    });

    const PROGRAM = 'goal += start(I) * beta(I).\nbeta(J) += stop(J).\nbeta(I) += w(I,J) * beta(J).';
    $('#pg-program').innerHTML = lineify(highlight(PROGRAM, ['start', 'stop', 'w'], ['goal']));
    function select(i) {
      S = SEMIRINGS[i];
      [...tabs.children].forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
      $('#pg-plus').textContent = S.plusMeans;
      $('#pg-times').textContent = S.timesMeans;
      $('#pg-w').textContent = S.wIs;
      $('#pg-call').innerHTML = lineify(esc(S.call).replace(/(#.*)/g, '<span class="c">$1</span>'));
      EDGES.forEach((e) => (e.label.textContent = S.ewfmt(e)));
      reset();
    }
    function reset() {
      stopRun();
      beta = {}; for (const k in NODES) beta[k] = S.zero;
      iter = 0; converged = false;
      render(new Set());
    }
    // One round of (Jacobi) forward chaining: apply every rule to the old chart.
    function step() {
      if (converged) return;
      const nb = {};
      for (const k in NODES) {
        let v = k === STOP ? S.one : S.zero;
        for (const e of EDGES) if (e.u === k) v = S.plus(v, S.mul(S.w(e), beta[e.v]));
        nb[k] = v;
      }
      const changed = new Set(Object.keys(NODES).filter((k) => !same(nb[k], beta[k])));
      beta = nb; iter++;
      if (changed.size === 0) converged = true;
      render(changed);
    }
    function goalValue() { return S.mul(S.one, beta[START]); }
    function bestPath() {
      if (!S.best || isZero(S, beta[START])) return [];
      const path = []; let k = START;
      while (k !== STOP) {
        let arg = null, bv = null;
        for (const e of EDGES) if (e.u === k && !isZero(S, beta[e.v])) {
          const v = S.mul(S.w(e), beta[e.v]);
          if (bv === null || S.best(v, bv)) { bv = v; arg = e; }
        }
        if (!arg || !same(bv, beta[k])) return [];
        path.push(arg); k = arg.v;
      }
      return path;
    }
    function render(changed) {
      for (const k in NODES) {
        const n = NODES[k], v = beta[k];
        const z = isZero(S, v);
        n.v.textContent = z ? '' : S.fmt(v);
        const shift = k === START && S.key === 'lang';   // long strings: keep inside the frame
        n.v.setAttribute('text-anchor', shift ? 'start' : 'middle');
        n.v.setAttribute('x', shift ? n.x - 70 : n.x);
        n.g.classList.toggle('filled', !z);
        if (changed.has(k)) { n.v.classList.remove('fresh'); void n.v.getBBox(); n.v.classList.add('fresh'); }
      }
      const hot = new Set(converged ? bestPath() : []);
      EDGES.forEach((e) => {
        e.el.classList.toggle('hot', hot.has(e));
        e.el.setAttribute('marker-end', hot.has(e) ? 'url(#arr-hot)' : 'url(#arr)');
      });
      const gv = goalValue();
      const goalEl = $('#pg-goal');
      goalEl.textContent = isZero(S, gv) ? (iter ? '—  (not derived yet)' : '—') : S.fmt(gv);
      goalEl.classList.toggle('long', S.key === 'lang');
      $('#pg-iter').textContent = converged ? `converged after ${iter - 1} iterations` : `iteration ${iter}`;
      $('#pg-explain').textContent = converged ? S.explain(gv) : (iter === 0
        ? 'All items start at the semiring zero, so nothing exists yet. Press step to apply every rule once.'
        : 'Each step applies every rule to the current chart. Values flow backwards from the stop node. Keep stepping until nothing changes.');
      $('#pg-step').disabled = converged;
      $('#pg-run').disabled = converged;
    }
    function stopRun() { clearInterval(runTimer); runTimer = null; }
    $('#pg-step').addEventListener('click', () => { stopRun(); step(); });
    $('#pg-reset').addEventListener('click', reset);
    $('#pg-run').addEventListener('click', () => {
      stopRun();
      if (reduced) { while (!converged) step(); return; }
      runTimer = setInterval(() => { step(); if (converged) stopRun(); }, 450);
    });
    select(0);
  })();

  // ------------------------------------------------------------- stepper
  const P_IN = ['start', 'edge', 'stop'], P_OUT = ['goal'];
  const STEPS = [
    {
      title: 'Start', sub: 'the obvious program',
      call: 'paths', cost: 'unbounded',
      prog: `goal += start(I) * path(I,K) * stop(K).
path(I,K) += path(I,J) * edge(J,K).
path(I,I).`,
      explain: 'Sum the weights of all paths from a start node to a stop node. This version builds path(I,K) for every pair of nodes, which is wasteful. Worse, path(I,I) holds for every I whatsoever, so the analysis cannot bound the runtime at all.'
    },
    {
      title: 'Define', sub: 'a eureka step',
      call: "p1 = paths.define('startpath(K) += start(I) * path(I,K).')",
      prog: `goal += start(I) * path(I,K) * stop(K).
path(I,K) += path(I,J) * edge(J,K).
path(I,I).
startpath(K) += start(I) * path(I,K).`,
      explain: 'Introduce a new item for the quantity we actually need: the total weight of paths from any start node to K. Defining a new item never changes the values of existing ones.'
    },
    {
      title: 'Fold', sub: 'use the new item',
      call: 'p2 = p1.megafolds(p1)[0]',
      prog: `goal += startpath(K) * stop(K).
path(I,K) += path(I,J) * edge(J,K).
path(I,I).
startpath(K) += start(I) * path(I,K).`,
      explain: 'Fold the definition into the goal rule: start(I) * path(I,K), summed over I, is exactly startpath(K).'
    },
    {
      title: 'Unfold', sub: 'expand path(I,K)',
      call: 'p3 = p2.unfold(3, 1)',
      prog: `goal += startpath(K) * stop(K).
path(I,K) += path(I,J) * edge(J,K).
path(I,I).
startpath(K) += start(I) * path(I,J) * edge(J,K).
startpath(K) += start(K).`,
      explain: 'Replace path(I,K) inside the new rule with its two definitions: the empty path, and a path extended by one more edge.'
    },
    {
      title: 'Fold', sub: 'make it recursive',
      call: 'p4 = p3.megafolds(p1)[1]',
      prog: `goal += startpath(K) * stop(K).
path(I,K) += path(I,J) * edge(J,K).
path(I,I).
startpath(K) += startpath(J) * edge(J,K).
startpath(K) += start(K).`,
      explain: 'Fold again: start(I) * path(I,J) is startpath(J). The new item is now defined recursively in terms of itself, which gives a single-source recurrence.'
    },
    {
      title: 'Prune', sub: 'drop dead rules',
      call: 'p4.prune()', cost: 'n² + 4n + 6',
      prog: `goal += startpath(K) * stop(K).
startpath(K) += startpath(J) * edge(J,K).
startpath(K) += start(K).`,
      explain: 'Nothing uses path any more, so its rules are pruned. All-pairs has become single-source, and type analysis now proves an O(n²) bound, where n is the number of nodes. Every step preserved meaning, so the answer is guaranteed unchanged.'
    }
  ];

  (function stepper() {
    const list = $('#steps');
    if (!list) return;
    let cur = 0;
    STEPS.forEach((s, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `${esc(s.title)}<small>${esc(s.sub)}</small>`;
      b.addEventListener('click', () => go(i));
      li.appendChild(b); list.appendChild(li);
    });
    function go(i) {
      cur = Math.max(0, Math.min(STEPS.length - 1, i));
      const s = STEPS[cur], prev = cur ? STEPS[cur - 1].prog.split('\n') : null;
      const lines = s.prog.split('\n');
      let html = lines.map((l) => {
        const cls = prev && !prev.includes(l) ? 'ln rule-new' : 'ln';
        return `<span class="${cls}">${highlight(l, P_IN, P_OUT)}</span>`;
      }).join('');
      if (prev) {
        html += prev.filter((l) => !lines.includes(l))
          .map((l) => `<span class="ln rule-gone">${highlight(l, P_IN, P_OUT)}</span>`).join('');
      }
      $('#step-program').innerHTML = html;
      $('#step-call').textContent = s.call;
      const c = $('#step-cost');
      c.textContent = s.cost ? `runtime: ${s.cost}` : '';
      c.className = 'cost' + (s.cost ? (s.cost === 'unbounded' ? ' bad' : ' good') : '');
      $('#step-explain').textContent = s.explain;
      [...list.querySelectorAll('button')].forEach((b, j) => {
        b.classList.toggle('current', j === cur);
        b.classList.toggle('done', j < cur);
      });
      $('#step-prev').disabled = cur === 0;
      $('#step-next').textContent = cur === STEPS.length - 1 ? 'start over ↺' : 'next step →';
    }
    $('#step-prev').addEventListener('click', () => go(cur - 1));
    $('#step-next').addEventListener('click', () => go(cur === STEPS.length - 1 ? 0 : cur + 1));
    go(0);
  })();

  // ------------------------------------------------------- convergence chart
  (function chart() {
    const el = $('#conv');
    if (!el) return;
    const T = 10000, NT = 52;
    // fixpoint iteration on x = ½x² + ½ from x = 0
    const fc = [null]; let x = 0;
    for (let t = 1; t <= T; t++) { x = 0.5 * x * x + 0.5; fc.push(1 - x); }
    // Newton's method: x_{t} = x - f(x)/f'(x) with f(x) = ½x² + ½ - x, i.e. x ← (x+1)/2
    const nt = [null]; x = 0;
    for (let t = 1; t <= NT; t++) { x = (x + 1) / 2; nt.push(1 - x); }
    const W = 560, H = 360, m = { l: 62, r: 20, t: 14, b: 44 };
    const X0 = 0, X1 = 4, Y0 = -16, Y1 = 0;
    const sx = (t) => m.l + ((Math.log10(t) - X0) / (X1 - X0)) * (W - m.l - m.r);
    const sy = (e) => m.t + ((Y1 - Math.log10(Math.max(e, 1e-16))) / (Y1 - Y0)) * (H - m.t - m.b);
    const grid = svg('g', { class: 'grid' }, el), axis = svg('g', { class: 'axis' }, el);
    for (let k = X0; k <= X1; k++) {
      svg('line', { x1: sx(10 ** k), x2: sx(10 ** k), y1: m.t, y2: H - m.b }, grid);
      svg('text', { x: sx(10 ** k), y: H - m.b + 18, 'text-anchor': 'middle' }, axis).textContent = k === 0 ? '1' : `10${'⁰¹²³⁴'[k]}`;
    }
    const sup = (n) => String(n).split('').map((c) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]).join('');
    for (let k = Y0; k <= Y1; k += 4) {
      svg('line', { x1: m.l, x2: W - m.r, y1: sy(10 ** k), y2: sy(10 ** k) }, grid);
      svg('text', { x: m.l - 8, y: sy(10 ** k) + 4, 'text-anchor': 'end' }, axis).textContent = k === 0 ? '1' : `10${sup(k)}`;
    }
    svg('text', { class: 'axis-title', x: (m.l + W - m.r) / 2, y: H - 6, 'text-anchor': 'middle' }, el).textContent = 'iterations';
    svg('text', { class: 'axis-title', x: 14, y: (m.t + H - m.b) / 2, 'text-anchor': 'middle', transform: `rotate(-90 14 ${(m.t + H - m.b) / 2})` }, el).textContent = 'error  |1 − x|';

    const ptsFc = []; for (let i = 0; i <= 200; i++) { const t = Math.round(10 ** (i / 50)); if (!ptsFc.length || ptsFc[ptsFc.length - 1][0] !== t) ptsFc.push([t, fc[t]]); }
    const ptsNt = []; for (let t = 1; t <= NT && nt[t] >= 1e-16; t++) ptsNt.push([t, nt[t]]);
    const path = (pts) => pts.map(([t, e], i) => `${i ? 'L' : 'M'}${sx(t).toFixed(1)},${sy(e).toFixed(1)}`).join('');
    const C_FC = '#2b6c9e', C_NT = '#b8326b';
    svg('path', { class: 'line', d: path(ptsFc), stroke: C_FC }, el);
    svg('path', { class: 'line', d: path(ptsNt), stroke: C_NT }, el);
    const lastNt = ptsNt[ptsNt.length - 1];
    svg('text', { class: 'direct', x: sx(800), y: sy(fc[800]) + 24, 'text-anchor': 'middle' }, el).textContent = 'fixpoint: error ≈ 2/t';
    svg('text', { class: 'direct', x: sx(lastNt[0]) + 8, y: sy(lastNt[1]) + 4 }, el).textContent = 'Newton: error halves every step';

    // hover: crosshair + tooltip
    const xh = svg('line', { class: 'xhair', y1: m.t, y2: H - m.b, visibility: 'hidden' }, el);
    const dFc = svg('circle', { r: 4.5, fill: C_FC, stroke: '#fff', 'stroke-width': 2, visibility: 'hidden' }, el);
    const dNt = svg('circle', { r: 4.5, fill: C_NT, stroke: '#fff', 'stroke-width': 2, visibility: 'hidden' }, el);
    const hit = svg('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent' }, el);
    const tip = $('#conv-tip');
    const sci = (e) => (e < 1e-15 ? '< 10⁻¹⁵' : e.toExponential(2));
    function move(evt) {
      const r = el.getBoundingClientRect(), px = ((evt.clientX - r.left) / r.width) * W;
      const t = Math.max(1, Math.min(T, Math.round(10 ** (X0 + ((px - m.l) / (W - m.l - m.r)) * (X1 - X0)))));
      const X = sx(t);
      xh.setAttribute('x1', X); xh.setAttribute('x2', X); xh.setAttribute('visibility', 'visible');
      dFc.setAttribute('cx', X); dFc.setAttribute('cy', sy(fc[t])); dFc.setAttribute('visibility', 'visible');
      const ne = t <= NT ? nt[t] : 0;
      if (ne >= 1e-16) { dNt.setAttribute('cx', X); dNt.setAttribute('cy', sy(ne)); dNt.setAttribute('visibility', 'visible'); }
      else dNt.setAttribute('visibility', 'hidden');
      tip.hidden = false;
      tip.innerHTML = `iteration ${t.toLocaleString()}<br><i style="background:${C_FC}"></i>fixpoint ${sci(fc[t])}<br><i style="background:${C_NT}"></i>Newton&nbsp;&nbsp; ${ne >= 1e-16 ? sci(ne) : 'converged'}`;
      tip.style.left = (X / W) * r.width + 'px';
      tip.style.top = (sy(fc[t]) / H) * r.height + 'px';
      if (X / W > 0.62) tip.style.transform = 'translate(calc(-100% - 12px), -50%)'; else tip.style.transform = '';
    }
    function leave() { [xh, dFc, dNt].forEach((n) => n.setAttribute('visibility', 'hidden')); tip.hidden = true; }
    hit.addEventListener('pointermove', move);
    hit.addEventListener('pointerleave', leave);

    const tb = $('#conv-table tbody');
    [1, 2, 5, 10, 20, 50, 100, 1000, 10000].forEach((t) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${t.toLocaleString()}</td><td>${fc[t].toExponential(2)}</td><td>${t <= NT ? (nt[t] < 1e-15 ? '< 1e-15' : nt[t].toExponential(2)) : '—'}</td>`;
      tb.appendChild(tr);
    });
  })();
})();
