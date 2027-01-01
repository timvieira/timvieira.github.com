// Built by critters/build.py from the scripts in critters/; do not edit. Wrapped, so that nothing here gets in the way of a page's own scripts.
(() => {
const TAG_NAMES = {"rl": "RL", "crf": "CRF", "monte-carlo": "Monte Carlo", "lagrange-multipliers": "Lagrange multipliers", "datastructures": "Data structures"}, ACTS_OF = {"A Model of Diverse Sampling from Language Models": "box", "Estimating Great Expectations Under Autoregressive Language Models with Potentials": "fan", "Stochastic Estimation of Transduced Language Models": "lifeline", "Faster LLM Inference via Sequential Monte Carlo": "dash", "On the Proper Treatment of Units in Surprisal Theory": "measure", "Prefix Parsing is Just Parsing": "tunnel", "Ensembling Language Models with Sequential Monte Carlo": "choir", "Transducing Language Models": "codon", "Fast Controlled Generation from Language Models with Adaptive Weighted Rejection Sampling": "bouncer", "Better Estimation of the Kullback–Leibler Divergence Between Language Models": "tightrope", "Syntactic Control of Language Models by Posterior Inference": "slots", "Syntactic and Semantic Control of Large Language Models via Sequential Monte Carlo": "split", "The Foundations of Tokenization: Statistical and Computational Concerns": "roundtrip", "Variational Best-of-N Alignment": "crown", "Language Models over Canonical Byte-Pair Encodings": "stamp", "From Language Models over Tokens to Language Models over Characters": "tokens", "On the Proper Treatment of Tokenization in Psycholinguistics": "reader", "Direct Preference Optimization with an Offset": "seesaw", "Automating the Analysis and Improvement of Dynamic Programming Algorithms with Applications to Natural Language Processing": "mechanic", "An Exploration of Left-Corner Transformations": "flip", "Efficient Algorithms for Recognizing Weighted Tree-Adjoining Languages": "adjoin", "Efficient Semiring-Weighted Earley Parsing": "dot", "A Formal Perspective on Byte-Pair Encoding": "merge", "On the Intersection of Context-Free and Regular Languages": "venn", "Algorithms for Weighted Pushdown Automata": "pushdown", "Algorithms for Acyclic Weighted Finite-State Automata with Failure Arcs": "failure", "Exact Paired-Permutation Testing for Structured Test Statistics": "swap", "Automating the Analysis of Parsing Algorithms (and other Dynamic Programs)": "xray", "Searching for More Efficient Dynamic Programs": "puzzle", "Conditional Poisson Stochastic Beam Search": "disco", "Efficient Sampling of Dependency Structures": "web", "Efficient Computation of Expectations under Spanning Tree Distributions": "webavg", "On Finding the K-best Non-projective Dependency Trees": "podium", "Higher-order Derivatives of Weighted Finite-state Machines": "dolls", "If Beam Search is the Answer, What was the Question?": "beam", "Please Mind the Root: Decoding Arborescences for Dependency Parsing": "root", "Best-First Beam Search": "bestfirst", "Evaluation of Logic Programs with Built-Ins and Aggregation: A Calculus for Bag Relations": "sack", "The Universal Decompositional Semantics Dataset and Decomp Toolkit": "toolkit", "Forward-Backward with Failure Arcs: Faster Inference for Variable-Order Conditional Random Fields": "train", "Dyna: Toward a Self-Optimizing Declarative Language for Machine Learning Applications": "levers", "Learning to Prune: Exploring the Frontier of Fast and Accurate Parsing": "prune", "Speed-Accuracy Tradeoffs in Tagging with Variable-Order CRFs and Structured Sparsity": "waiter", "Universal Decompositional Semantics on Universal Dependencies": "traits", "A Joint Model of Orthography and Morphological Segmentation": "funny", "Reasoning about Quantities in Natural Language": "apples", "Grammarless Parsing for Joint Inference": "tandem", "Relation Alignment for Textual Entailment Recognition": "align", "Value Functions Are Not Just Expected Returns": "rewards", "Steering Word Embeddings": "balance", "Better Sampling with Replacement": "bungee", "Ideas for Testing Randomized Algorithms": "inspect", "Conditional Poisson Sampling": "boat", "The Wobbly Table Theorem": "table", "Interactive KL Divergence Fitting": "twohump", "Fast Rank-One Updates to Matrix Inverse?": "rankone", "On the Distribution of the Smallest Indices": "race", "On the Distribution Functions of Order Statistics": "lineup", "Animation of the Inverse Transform Method": "cdf", "Generating Truncated Random Variates": "curtains", "Algorithms for Sampling Without Replacement": "bar", "The Restart Acceleration Trick: A Cure for the Heavy Tail of Wasted Time": "restart", "Faster Reservoir Sampling by Waiting": "wait", "The Likelihood-Ratio Gradient": "toss", "Steepest Ascent": "normball", "Black-Box Optimization": "blackbox", "Backprop Is Not Just the Chain Rule": "relay", "Estimating Means in a Finite Universe": "jar", "How to Test Gradient Implementations": "straddle", "Counterfactual Reasoning and Learning from Logged Data": "whatif", "Heaps for Incremental Computation": "heaptree", "Reversing a Sequence with Sublinear Space": "checkpoint", "Evaluating ∇f(x) Is as Fast as f(x)": "twins", "Fast Sigmoid Sampling": "slide", "Sqrt-Biased Sampling": "chef", "The Optimal Proposal Distribution Is Not P": "notp", "Dimensional Analysis of Gradient Ascent": "peg", "Gradient-Based Hyperparameter Optimization and the Implicit Function Theorem": "puppet", "Multidimensional Array Index": "unroll", "Gradient of a Product": "duck", "Multiclass Logistic Regression and Conditional Random Fields Are the Same Thing": "costume", "Conditional Random Fields as Deep Learning Models?": "trenchcoat", "Log-Real Number Class": "mirror", "Importance Sampling": "reweigh", "Numerically Stable P-Norms": "balloon", "KL-Divergence as an Objective Function": "umbrella", "Complex-Step Derivative": "sidestep", "Gumbel-Max Trick and Weighted Reservoir Sampling": "throne", "Gumbel-Max Trick": "gumbel", "Rant Against Grid Search": "rant", "Expected Value of a Quadratic and the Delta Method": "hug", "Visualizing High-Dimensional Functions with Cross-Sections": "section", "Exp-Normalize Trick": "ceiling", "Gradient-Vector Product": "shadow", "Semirings: A Powerful Abstraction for Dynamic Programming": "distribute", "Weighted Context-Free Grammars": "sprout", "Weighted Grammars as Algebraic Systems": "stairs", "Solving Linear Grammars Exactly": "halves", "Newton's Method for Weighted Grammars": "apple", "From Weighted Grammars to Dyna Programs": "template", "Discrete KL Divergence: N-gram Distillation": "mixmatch", "Control Variates Are Just Linear Regression": "leash", "How to Think About Bad Luck": "luckydraw", "The Simple Idea Behind EM": "fillin", "Bandit Feedback: Fill in the Blanks": "oneanswer", "Importance Sampling for Variance Reduction": "lighten", "A Tempting Algorithm for Inverting Max": "vanish", "Learn Automatic Differentiation": "plusequals", "Importance Sampling with Auxiliary Randomness": "samegang"};
// The critters. Every <canvas data-act="name"> on the page is a little stage; ACTS[name] sets it up.
// An act may define: cr (critters), act() (what a poke does, also done now and then), pre/post(dt), under/over(c) (extra drawing).
const R = '#d4261c', B = '#0d4f9e', Y = '#f5b414', K = '#14110f', W = '#fffdf6', PAPER = '#f7f0dd', DIM = '#e2d6b8';
const COL = [R, B, Y], FOUR = [R, B, Y, K], GRAV = 900, TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a), any = a => a[Math.floor(Math.random() * a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = w => { let u = Math.random() * w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && (u -= w[i]) > 0) i++; return i; };
const gumbel = () => -Math.log(-Math.log(Math.random() || 1e-9));
const spring = (o, k, to, dt, s, d) => { const v = 'v_' + k; o[v] = (o[v] || 0) + (s * (to - o[k]) - d * (o[v] || 0)) * dt; o[k] += o[v] * dt; };

// ---------- drawing ----------
const line = (c, pts, col = K, w = 2.5) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
const poly = (c, pts, col, edge, w = 3) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (col) { c.fillStyle = col; c.fill(); } if (edge) { c.strokeStyle = edge; c.lineWidth = w; c.stroke(); } };
const disc = (c, x, y, r, col) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fillStyle = col; c.fill(); };
const ring = (c, x, y, r, col = K, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
const curve = (c, a, m, b, col = K, w = 2.5) => { c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], b[0], b[1]); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
const SHAPE = {
  rect(c, w, h) { c.rect(-w / 2, -h, w, h); },
  circ(c, w, h) { c.ellipse(0, -h / 2, w / 2, h / 2, 0, 0, TAU); },
  tri(c, w, h) { c.moveTo(0, -h); c.lineTo(w / 2, 0); c.lineTo(-w / 2, 0); c.closePath(); },
  nabla(c, w, h) { c.moveTo(-w / 2, -h); c.lineTo(w / 2, -h); c.lineTo(0, 0); c.closePath(); },
  half(c, w, h) { c.moveTo(-w / 2, 0); c.lineTo(-w / 2, -h / 2); c.ellipse(0, -h / 2, w / 2, h / 2, 0, Math.PI, TAU); c.lineTo(w / 2, 0); c.closePath(); },
  bun(c, w, h) { c.moveTo(-w / 2, -h); c.lineTo(w / 2 - h / 2, -h); c.arc(w / 2 - h / 2, -h / 2, h / 2, -Math.PI / 2, Math.PI / 2); c.lineTo(-w / 2, 0); c.closePath(); },
  bowl(c) { c.moveTo(-18, -60); c.lineTo(-5, -60); c.arc(-5, -30, 30, -Math.PI / 2, Math.PI / 2); c.lineTo(-18, 0); c.closePath(); },
  peak(c) { c.moveTo(-25, -100); c.lineTo(25, -54); c.lineTo(25, 0); c.lineTo(-25, 0); c.closePath(); }
};
const EYE = { rect: 0.62, circ: 0.58, tri: 0.34, nabla: 0.7, half: 0.56, bowl: 0.52, bun: 0.54, peak: 0.34 };
function face(c, x, y, r, o, nap) {
  const g = r * 1.25, shut = nap || o.sleep || o.blink < 0, happy = o.glad > 0 && !nap;
  [-1, 1].forEach(i => {
    const ex = x + i * g;
    if (shut || happy) curve(c, [ex - r * 0.75, y], [ex, y + (happy ? -r * 1.2 : r * 0.9)], [ex + r * 0.75, y], o.c === Y || o.c === DIM ? K : W, Math.max(1.3, r * 0.42));
    else { disc(c, ex, y, r, W); disc(c, ex + o.lx * r * 0.45, y + o.ly * r * 0.45, r * 0.52, K); }
  });
}
// The gradient sign, drawn the way type does it: one heavy side.
const nablaInk = (c, o) => { const w = o.w, h = o.h; line(c, [[-w / 2, -h], [w / 2, -h], [0, 0]], K, 1.7); line(c, [[-w / 2, -h], [0, 0]], K, 3.6); };
class Crit {
  constructor(o) {
    Object.assign(this, { x: 0, y: 80, w: 24, h: 24, z: 0, vz: 0, air: false, sq: 1, c: R, shape: 'circ', legs: true, rot: 0, lx: 0, ly: 0, blink: rnd(0.5, 5), glad: 0, gx: 0, gy: 0, gaze: 0, ph: rnd(0, 6) }, o);
    ['x', 'w', 'h'].forEach(k => { if (o['t' + k] === undefined) this['t' + k] = this[k]; });
  }
  hop(px) { if (this.air) return this; this.vz = Math.sqrt(2 * GRAV * px); this.air = true; this.v_sq = 3; return this; }
  jumpTo(x, y, up = 14) { this.z += y - this.y; this.y = y; this.tx = x; this.vz = Math.sqrt(2 * GRAV * (Math.max(0, -this.z) + up)); this.air = true; this.v_sq = 3; return this; }
  size(v) { this.tw = this.th = v; return this; }
  step(dt, p) {
    spring(this, 'x', this.tx, dt, 90, 14); spring(this, 'w', this.tw, dt, 130, 13); spring(this, 'h', this.th, dt, 130, 13);
    if (this.air) { this.vz -= GRAV * dt; this.z += this.vz * dt; if (this.vz < 0 && this.z <= 0) { this.v_sq = clamp(this.vz / 60, -9, -1); this.z = this.vz = 0; this.air = false; if (this.onland) { const f = this.onland; this.onland = null; f(); } } }
    spring(this, 'sq', 1, dt, 260, 13); this.sq = clamp(this.sq, 0.55, 1.4);
    this.glad = Math.max(0, this.glad - dt); this.blink -= dt; if (this.blink < -0.13) this.blink = rnd(1.5, 6);
    this.gaze -= dt; if (this.gaze < 0) { this.gaze = rnd(0.8, 3); this.gx = rnd(-1, 1); this.gy = rnd(-0.6, 0.5); }
    let a = this.gx, b = this.gy; const q = this.eye || p;
    if (q) { const dx = q.x - this.x, dy = q.y - (this.y - this.z - this.h / 2), m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 20); a = dx / m * k; b = dy / m * k; }
    const e = Math.min(1, dt * 12); this.lx += (a - this.lx) * e; this.ly += (b - this.ly) * e;
  }
  get lift() { return this.lf !== undefined ? this.lf : this.legs ? clamp(this.h * 0.22, 3, 8) : 0; }
  draw(c, t, nap) {
    if (this.w < 1.5 || this.h < 1.5) return;
    const br = nap ? 0 : Math.sin(t * 2.2 + this.ph) * 0.018, s = this.sq + br, air = this.z > 2.5, go = !nap && (this.run || Math.abs(this.v_x || 0) > 9) && !air;
    const lift = this.lift, bob = go ? Math.abs(Math.sin(t * 16)) * lift * 0.35 : 0, Yy = this.y - this.z - bob - lift;
    c.save(); c.translate(this.x, Yy); if (this.rot) { c.translate(0, -this.h / 2); c.rotate(this.rot); c.translate(0, this.h / 2); }
    if (this.legs || (air && this.h > 40)) {
      const g = this.shape === 'nabla' ? this.w * 0.09 : Math.min(14, this.w * 0.2), l = this.legs ? lift : 8, L = air ? l * 1.5 : lift + (this.rot ? 0 : bob), k = go ? Math.sin(t * 16) * l * 0.6 : 0, o = air ? l * 0.35 : 0, f = l * 0.36, w = clamp(l * 0.32, 1.6, 2.5);
      if (this.edge > 2.5) [-1, 1].forEach(i => line(c, [[i * g, -2], [i * (g + o) - i * k, L - 1], [i * (g + o + f) - i * k, L - 1]], PAPER, w + 2.4));
      line(c, [[-g, -2], [-g - o + k, L - 1], [-g - o + k - f, L - 1]], K, w); line(c, [[g, -2], [g + o - k, L - 1], [g + o - k + f, L - 1]], K, w);
    }
    c.scale(1 / Math.sqrt(s), s); c.beginPath(); SHAPE[this.shape](c, this.w, this.h);
    if (this.edge) { c.strokeStyle = PAPER; c.lineWidth = this.edge; c.stroke(); }
    c.fillStyle = this.c; c.fill();
    if (this.deco) this.deco(c, this, t, nap);
    if (!this.blind) face(c, 0, -this.h * (this.eyeAt || EYE[this.shape]), clamp(Math.min(this.w, this.h) * 0.15, 1.9, 7.5), this, nap);
    c.restore();
  }
  arm(c, side, p, w = 2.5) { const y = this.y - this.z - this.lift - this.h * 0.42, x = this.x + side * this.w * 0.36; curve(c, [x, y], [(x + p[0]) / 2, Math.max(y - 4, p[1]) + this.h * 0.12], p, K, w); }
}
class Stage {
  constructor(cv) { this.cv = cv; this.t = rnd(0, 9); this.q = []; this.cr = []; this.auto = [2.5, 6]; this.next = rnd(0.5, 5); this.c = cv.getContext('2d'); }
  after(s, f) { this.q.push({ at: this.t + s, f }); }
  val(v, k = 90, d = 12) { const o = { v, to: v, k, d }; (this.vals = this.vals || []).push(o); return o; } // a number that springs to .to
  seq(...L) { L.forEach(([t, f]) => this.after(t, f)); }
  add(o) { const k = new Crit(o); this.cr.push(k); return k; }
  step(dt, p, nap) {
    this.t += dt; if (this.q.length) { const due = this.q.filter(e => e.at <= this.t); this.q = this.q.filter(e => e.at > this.t); due.forEach(e => e.f()); }
    if (!nap && this.act && this.auto) { this.next -= dt; if (this.next < 0) { this.next = rnd(...this.auto); this.act(); } }
    if (this.vals) this.vals.forEach(o => spring(o, 'v', o.to, dt, o.k, o.d)); if (this.pre) this.pre(dt, p, nap); this.cr.forEach(k => k.step(dt, p)); if (this.post) this.post(dt, p, nap);
  }
  paint(nap) {
    const c = this.c; c.lineCap = c.lineJoin = 'round';
    if (this.floor) line(c, [[2, this.floor], [this.W - 2, this.floor]], K, 2);
    if (this.under) this.under(c, this.t, nap); if (!this.own) this.cr.forEach(k => k.draw(c, this.t, nap)); if (this.over) this.over(c, this.t, nap);
  }
}
const lsq = P => { const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n, b = P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / P.reduce((a, p) => a + (p[0] - mx) ** 2, 0); return x => my + b * (x - mx); };
const ACTS = {};

// ---------- acts used big and small ----------
function caterpillar(s, o) { // tokenization: same letters, new cuts; o.keep holds the pre-tokenizer's boundaries, which are always cut
  const n = o.n, lz = Array.from({ length: n }, () => ({ z: 0 })), head = s.add({ x: o.x + n * o.cw + o.head * 0.45, y: o.G, w: o.head, h: o.head, c: K });
  let cuts = o.cuts; const leg = o.h * 0.21, wave = i => 0.085 * o.h * (1 + Math.sin(s.t * 3 - i * 0.55));
  s.cuts = () => cuts; s.act = () => { const keep = o.keep || [], free = Array.from({ length: n - 1 }, (_, i) => i + 1).filter(i => !keep.includes(i)).sort(() => Math.random() - 0.5), all = keep.concat(free.slice(0, Math.floor(rnd(keep.length ? 0 : 1, n * 0.55 - keep.length))));
    head.hop(o.h * 0.75).glad = 1.2; lz.forEach((l, i) => s.after((n - i) * 0.035, () => { l.v_z = rnd(5, 6.5) * o.h; })); s.after(0.24, () => { cuts = all; if (s.say) s.say(all.length + 1); }); };
  s.pre = dt => lz.forEach(l => spring(l, 'z', 0, dt, 170, 9));
  s.under = (c, t, nap) => {
    const e = [0, ...cuts.slice().sort((a, b) => a - b), n];
    for (let k = 0; k < e.length - 1; k++) {
      const a = e[k], b = e[k + 1]; let z = 0; for (let i = a; i < b; i++) z += (lz[i].z + (nap ? 0 : wave(i))) / (b - a);
      const x = o.x + a * o.cw, w = (b - a) * o.cw - (o.cw > 15 ? 2 : 1.5), y = o.G - leg - z, col = COL[k % 3];
      for (let i = a; i < b; i++) { const f = x + (i - a + 0.45) * o.cw; line(c, [[f, y - 2], [f + (nap ? 0 : Math.sin(t * 3 - i * 0.55) * 2), Math.min(o.G - 1, y + leg * 1.7)]], K, o.cw > 15 ? 2.5 : 1.7); }
      c.fillStyle = col; c.fillRect(x, y - o.h, w, o.h);
      if (o.text) { c.fillStyle = col === Y ? K : W; c.font = "17px 'Libre Caslon Text', Georgia, serif"; c.textAlign = 'center'; for (let i = a; i < b; i++) c.fillText(o.text[i] === ' ' ? '\u2423' : o.text[i], o.x + (i + 0.45) * o.cw, y - o.h * 0.34); }
    }
    const hy = head.y - head.z - head.lift, H = o.head, sw = nap ? 0 : Math.sin(t * 3.4) * H * 0.06;
    [-1, 1].forEach(i => curve(c, [head.x + i * H * 0.17, hy - H * 0.87], [head.x + i * H * 0.26 + sw, hy - H * 1.26], [head.x + i * H * 0.37 + sw, hy - H * 1.35], K, H > 30 ? 2.5 : 1.7));
  };
}
function jumpers(s, o) { // Gumbel: random jumps, highest head wins
  const pr = [0.5, 0.3, 0.2], cr = pr.map((p, i) => s.add({ x: o.x + i * o.gap, y: o.G, w: o.w, h: o.base + o.k * (Math.log(p) + 2.6), shape: 'rect', c: COL[i] })); let busy = false; s.mark = null; s.count = [0, 0, 0];
  s.act = () => {
    if (busy) return; busy = true; s.mark = null; const g = pr.map(gumbel), k = g.map((v, i) => v + Math.log(pr[i])), win = k.indexOf(Math.max(...k)); let left = 3;
    cr.forEach(c => { c.v_sq = -7; }); s.after(0.22, () => cr.forEach((c, i) => { const up = clamp(o.k * (g[i] + 1.5), 2, o.max); c.hop(up); if (i === win) s.after(Math.sqrt(2 * up / GRAV), () => { s.mark = [c.x, c.y - c.lift - c.h - up, c.c]; });
      c.onland = () => { if (--left === 0) { s.count[win]++; if (s.say) s.say(s.count); cr[win].glad = 1.6; s.after(0.12, () => cr[win].hop(o.k)); s.after(0.6, () => { busy = false; }); } }; }));
  };
  s.over = c => { if (s.mark) line(c, [[s.mark[0] - o.w * 0.75, s.mark[1]], [s.mark[0] + o.w * 0.75, s.mark[1]]], s.mark[2], o.w > 30 ? 3 : 2); if (o.tally) cr.forEach((k, i) => { for (let j = 0; j < Math.min(24, s.count[i]); j++) disc(c, k.x - 38 + (j % 12) * 7, o.G + 8 + Math.floor(j / 12) * 7, 2.5, k.c); }); };
}
function litter(s, o) { // sequential Monte Carlo: weigh, then resample
  const n = o.slots.length, z0 = o.size; let dr = o.slots.map((x, i) => new Crit({ x, y: o.G, w: z0, h: z0, c: FOUR[i] })), gone = [], busy = false; const sync = () => { s.cr = gone.concat(dr); }; sync();
  const mono = () => dr.every(d => d.c === dr[0].c);
  s.act = () => {
    if (busy) return; busy = true;
    if (mono()) { dr.forEach(d => d.size(0)); gone = gone.concat(dr); dr = o.slots.map((x, i) => new Crit({ x, y: o.G, z: o.G * (0.9 + i * 0.15), vz: -10, air: true, w: z0, h: z0, c: FOUR[i] })); sync(); s.after(1, () => { busy = false; gone = []; sync(); }); if (s.say) s.say(false); return; }
    const w = dr.map(() => Math.pow(Math.random(), 1.7)), tot = w.reduce((a, b) => a + b, 0), p = w.map(v => v / tot), u = Math.random() / n, kids = []; let c = p[0], i = 0;
    for (let k = 0; k < n; k++) { while (u + k / n > c && i < n - 1) c += p[++i]; kids.push(i); }
    dr.forEach((d, j) => { d.size(Math.max(z0 * 0.2, z0 * Math.sqrt(p[j] * n))); if (kids.includes(j)) d.glad = 1; });
    s.after(0.95, () => { const old = dr, seen = {}; old.forEach((d, j) => { if (!kids.includes(j)) { d.size(0); gone.push(d); } });
      dr = kids.map((j, k) => { const m = kids.filter(v => v === j).length, z = old[j].w / Math.sqrt(m); seen[j] = (seen[j] || 0) + 1; const b = new Crit({ x: old[j].x + (seen[j] - (m + 1) / 2) * z * 0.5, y: o.G, tx: o.slots[k], w: z, h: z, tw: z0, th: z0, c: old[j].c }); b.glad = m > 1 ? 1 : 0; return b.hop(z0 * (m > 1 ? 0.7 : 0.3)); }); sync(); if (s.say) s.say(mono()); });
    s.after(1.9, () => { busy = false; gone = []; sync(); });
  };
}
function pyramid(s, o) { // dynamic programming: two finished parts and the rest
  const st = { f: 0.4, ap: 0 }; let tf = 0.4, joined = true; const lf = o.w > 150 ? 8 : 4, r = s.add({ c: R, shape: 'tri', y: o.G, lf }), b = s.add({ c: B, shape: 'tri', y: o.G, lf }), y = new Crit({ c: Y }), k = o.w / 236;
  s.act = () => { if (joined) { joined = false; st.v_ap = 6; s.after(0.12, () => { let n; do { n = rnd(0.28, 0.72); } while (Math.abs(n - tf) < 0.12); tf = n; }); } else { joined = true; s.after(0.28, () => [r, b, y].forEach(c => { c.glad = 1.3; c.v_sq = -3; })); } };
  s.pre = (dt, p) => { spring(st, 'f', tf, dt, 90, 15); spring(st, 'ap', joined ? 0 : 1, dt, 80, 10); const a = st.f * o.w, d = o.w - a;
    [[r, o.x + a / 2 - st.ap * 20 * k, a], [b, o.x + a + d / 2 + st.ap * 20 * k, d]].forEach(q => { q[0].x = q[0].tx = q[1]; q[0].w = q[0].tw = q[2]; q[0].h = q[0].th = q[2] / 2 * 0.98; }); y.x = y.tx = o.x + a / 2 + o.w / 4; y.y = o.G - o.w / 4; y.step(dt, p); };
  s.over = (c, t, nap) => { const a = st.f * o.w, d = o.w - a, j = o.x + a, bob = nap ? 0 : Math.sin(t * 2.6) * 3 * k * Math.max(0, st.ap), up = Math.max(-6 * k, st.ap * 30 * k) + bob, g = o.G - r.lift - up, S = 0.98, V = [[j, g], [j - a / 2, g - a / 2 * S], [j - a / 2 + d / 2, g - o.w / 2 * S], [j + d / 2, g - d / 2 * S]];
    poly(c, V, Y); if (st.ap > 0.3) [[V[1], -1], [V[3], 1]].forEach(q => curve(c, q[0], [q[0][0] + q[1] * 9 * k, q[0][1]], [q[0][0] + q[1] * 15 * k, q[0][1] - (9 - bob * 2) * k], K, k > 0.6 ? 2.5 : 1.7)); face(c, (V[0][0] + V[2][0]) / 2, g - o.w / 4 * S, Math.max(2.6, 7 * k), y, nap); };
}
function bench(s, o) { // sampling without replacement
  const n = o.p.length, cr = o.p.map((p, i) => s.add({ y: o.shelf, h: o.h, shape: 'rect', c: FOUR[i] })); let got = [];
  const seat = now => { const left = o.p.map((p, i) => got.includes(i) ? 0 : p), tot = left.reduce((a, b) => a + b, 0); let x = o.x; cr.forEach((c, i) => { if (got.includes(i)) return; const w = left[i] / tot * o.W; c.tw = w - 2; c.th = o.h; c.tx = x + w / 2; x += w; if (now) { c.w = c.tw; c.x = c.tx; } }); }; seat(true);
  s.act = () => { if (got.length === n) { got = []; seat(); cr.forEach(c => c.jumpTo(c.tx, o.shelf, 12)); if (s.say) s.say(0); return; }
    const i = pick(o.p.map((p, j) => got.includes(j) ? 0 : p)), c = cr[i]; got = got.concat(i); c.jumpTo(o.slots[got.length - 1], o.G, 16).size(o.size); c.glad = 1.4; seat(); if (s.say) s.say(got.length); };
  s.under = c => line(c, [[o.x - 2, o.shelf], [o.x + o.W + 2, o.shelf]], K, 2);
}

// ---------- big stages ----------
// The crowd builds the logo: pairs carry in the letters of VIEIRA, then toss TIM up on top. Poke a letter and it comes loose
// (with whatever stands on it) and gets put back: carried, hoisted on a wire, or (for TIM) hauled up a rolling scaffold. [path, left, right, base, stands on, hands, feet, living part]
// Everybody forgets the second I in Vieira (letter 6). So does the crew: R and A close up to spell VIERA until it drops in.
const LOGO = [
  ['M0 0H84V30H57V100H27V30H0Z', 0, 84, 100, 3, [[13, 31], [71, 31]], [11, 73]], ['M94 0H124V100H94Z', 94, 124, 100, 4], ['M234 0L184 46V100H234Z', 134, 234, 100, 5, 0, 0, [159, 100, 50, 100, 'peak', R]],
  ['M0 118H34L47 168L60 118H94L47 218Z', 0, 94, 218, -1, [[27, 176], [67, 176]], [10, 84]], ['M104 118H134V218H104Z', 104, 134, 218, -1], ['M146 118H212V143H176V156H204V180H176V193H212V218H146Z', 146, 212, 218, -1], ['', 223, 253, 218, -1, 0, 0, [238, 218, 30, 100, 'rect', R]],
  ['M265 118H295V218H265ZM295 178H316L346 218H311L295 196Z', 265, 346, 218, -1, 0, 0, [313, 178, 36, 60, 'bowl', B]], ['M388 118L436 218H415L388 162L361 218H340Z', 340, 436, 218, -1, 0, 0, [388, 218, 54, 56, 'tri', Y]]];
ACTS.builders = s => {
  const h1 = document.querySelector('h1'), sh = ['circ', 'rect', 'half', 'tri']; let k = 1, ox = 0, G = 0, lo = 0, hi = 0, street = 0, party = false; // off duty they stand between lo and hi: on the pavement in front of the doors
  s.own = true; s.floor = 0; s.auto = [1, 2.4];
  new ResizeObserver(() => { if (s.lay && h1.offsetWidth && !s.cv.closest('.walking')) { s.lay(); if (nap && s.paintNow) s.paintNow(); } }).observe(document.querySelector('#lobby .wrap'));
  const L = LOGO.map(([d, a, b, base, on, hands, feet, live], i) => { const cx = (a + b) / 2, w = b - a, l = { i, d: new Path2D(d), cx, w, base, on, st: 'away', x: 0, y: 0, vy: 0, rot: 0, sq: 1, hands: (hands || [[a + w * 0.18, base], [b - w * 0.18, base]]).map(q => [q[0] - cx, q[1] - base]), feet: feet && feet.map(x => x - cx) };
    if (live) l.live = new Crit({ x: live[0] - cx, y: live[1] - base, w: live[2], h: live[3], shape: live[4], c: live[5], legs: false }); return l; });
  const gap = s.val(nap ? 0 : 1, 70, 15), home = (l, plan) => [ox + (l.cx - (l.i > 6 && !plan ? 42 * gap.v : 0)) * k, G - (218 - l.base) * k], solid = l => l.on < 0 || L[l.on].st === 'set', stand = (l, i, c) => l.feet ? l.feet[i] * k : (i ? 1 : -1) * Math.max(l.w * k * 0.27, c.w / 2 + 1);
  s.lay = () => { const a = h1.getBoundingClientRect(), b = s.cv.getBoundingClientRect(); k = a.width / 452; ox = a.left - b.left + 6 * k; G = a.bottom - b.top; street = document.getElementById('pavement').getBoundingClientRect().bottom - a.bottom; lo = 20; hi = s.W - 20; s.cr.forEach(c => { c.y = G + (c.job ? 0 : street); if (!c.job) c.goal = clamp(c.goal, lo, hi); }); if (nap) s.cr.forEach((c, i) => { c.x = c.tx = c.goal = lo + (i + 0.5) / s.cr.length * (hi - lo); }); L.forEach(l => { if (l.st === 'set') [l.x, l.y] = home(l); else if (l.st === 'down' || l.st === 'away') l.y = G; }); };
  s.lay(); const n = clamp(Math.round((hi - lo) / 62), 8, 16);
  for (let i = 0; i < n; i++) { const z = s.W < 700 ? rnd(21, 30) : rnd(23, 36), x = lo + (i + 0.5) / n * (hi - lo), c = s.add({ x, w: z * rnd(0.9, 1.12), h: z, c: FOUR[i % 4], shape: sh[(i * 3 + (i >> 2)) % 4], edge: 3 }); c.goal = x; }
  s.lay();
  const free = c => !c.job, order = [8, 7, 5, 4, 3, 2, 1, 0, 6];
  const hire = (l, crew) => { l.crew = crew.sort((a, b) => a.x - b.x); crew.forEach(c => { c.job = l; }); l.st = 'fetch'; };
  const done = l => { if (l.crew) l.crew.forEach((c, i) => { c.job = null; c.glad = 1.2; c.hop(9); s.after(0.35, () => { if (free(c)) c.goal = rnd(lo, hi); }); }); l.crew = null; };
  const crook = l => { l.tilt = any([-1, 1]) * rnd(0.07, 0.12) * Math.min(1.5, Math.sqrt(66 / l.w)); l.v_rot = 0; l.wonky = 0; };
  const settle = l => { [l.x, l.y] = home(l); l.st = 'set'; l.rot = l.vy = l.tilt = 0; if (!nap && l.i !== 6 && (l.i === 4 && !l.met || (!L.some(u => u.tilt) && Math.random() < 0.2))) crook(l); l.met = true; if (!nap && l.i === 6) [0.3, 0.75, 1.2].forEach((t, i) => s.after(t, () => { if (l.st === 'set') l.live.hop(26 - i * 6).glad = 2; if (i === 2 && l.st === 'set' && !weld) { const c = s.cr.filter(free).sort((a, b) => Math.abs(a.x - l.x) - Math.abs(b.x - l.x))[0]; if (c) weld = { c, t: 0 }, c.job = { st: 'fetch', tool: 'torch', side: -1, t: 0 }; } })); l.v_sq = -5; if (l.on >= 0) L[l.on].v_sq = -3; if (l.live) l.live.hop(9).glad = 1; };
  const loose = (l, dir) => { if (l.st !== 'set') return; l.st = 'fall'; l.tilt = 0; l.late = 0; if (l.i === 6) s.after(0.55, () => { if (l.st !== 'set') { gap.to = 1; [7, 8].forEach(i => { if (L[i].st === 'set') L[i].live.hop(8); }); } }); l.vy = -rnd(190, 260); l.vx = dir * rnd(50, 130); l.rot = dir * 0.01; l.to = dir * TAU + rnd(-0.1, 0.1); l.v_rot = 0; if (l.live) l.live.glad = 0; party = false; L.forEach(u => { if (u.on === l.i) s.after(0.12, () => loose(u, -dir)); }); };
  // The wire: somebody rides down on it, hooks the letter, and lowers it into place. The scaffold: two push, one rides on top.
  const TOP = l => 100 * k + 15 * k, rider = c => new Crit({ w: 21, h: 21, c, shape: any(['circ', 'half']), edge: 3 });
  let cart = null, polish = null, weld = null; const leaving = [];
  const wire = l => { l.how = 'wire'; l.rig = rider(any(COL)); if (l.st === 'away') { l.x = home(l)[0]; l.y = -10 - 30 * k; l.st = 'lower'; } else { l.st = 'hook'; l.ry = -20; } };
  const roll = (l, crew) => { l.how = 'cart'; cart = { l, crew, st: 'fetch', x: -l.w * k / 2 - 60, w: l.w, side: l.i ? -1 : 1, up: rider(any([R, B])), load: l.st === 'away' }; crew.sort((a, b) => a.x - b.x).forEach(c => { c.job = cart; }); l.st = cart.load ? 'ride' : 'wait'; };
  const ends = q => [q.x - q.w * k / 2 - 7 - (q.side < 0 ? 26 : 0), q.x + q.w * k / 2 + 7 + (q.side > 0 ? 26 : 0)];
  const toward = (v, to, d) => v + clamp(to - v, -d, d);
  if (nap) { L.forEach(l => { settle(l); if (l.live) Object.assign(l.live, { z: 0, vz: 0, air: false }); }); party = true; s.slip = 20; } else order.forEach((i, q) => { const l = L[i]; l.x = -l.w * k * 0.6 - 24; l.y = G; l.first = ({ 0: 'cart', 1: 'throw', 2: 'wire', 6: 'wire' })[i] || 'carry'; if (q < 4) { l.x -= q * 118 * k; const two = [s.cr[q * 2 + 1], s.cr[q * 2]]; two.forEach((c, m) => { c.x = c.tx = c.goal = l.x + (m ? 1 : -1) * 20; }); hire(l, two); } });
  s.finish = () => { L.forEach(l => { if (l.st !== 'set' || l.tilt) { done(l); settle(l); l.rig = null; l.tilt = l.rot = 0; } l.first = null; if (l.fix) l.fix = null; }); if (cart) done(cart); cart = polish = weld = null; leaving.length = 0; s.cr.forEach(c => { c.job = null; }); gap.v = gap.to = 0; party = true; s.slip = s.t + rnd(12, 20); };
  s.bare = false; s.open = 1; s.clear = 0;
  s.act = p => {
    if (nap) { s.cr.forEach(c => { c.glad = 1; }); return; }
    if (p) { const l = p.key ? any(L) : L.find(l => l.st === 'set' && Math.abs(p.x - l.x) < l.w * k / 2 + 3 && p.y < l.y && p.y > l.y - 100 * k - 6), c = !p.key && s.cr.find(c => Math.abs(p.x - c.x) < c.w * 0.6 && Math.abs(p.y - c.y + c.h * 0.6) < c.h * 0.7); if (l && !c) { loose(l, any([-1, 1])); s.cr.forEach(c => { if (free(c)) c.hop(rnd(4, 12)); }); return; } s.cr.forEach(c => s.after(Math.abs(c.x - p.x) / 900, () => { if (free(c)) c.hop(rnd(14, 30)).glad = 1; })); return; }
    const c = any(s.cr); if (free(c)) { if (Math.random() < 0.7) c.goal = clamp(c.x + rnd(-150, 150), lo, hi); else c.hop(rnd(8, 22)); }
    if (party) { if (Math.random() < 0.3) any(L.filter(l => l.live)).live.hop(rnd(8, 18)); if (!polish && Math.random() < 0.12) { const l = any(L); polish = { c: rider(any([R, B, Y])), l, y: -20, t: 0 }; } if (s.t > s.slip) { s.slip = s.t + rnd(15, 24); const l = Math.random() < 0.3 ? L[6] : any(L); if (l.i !== 6 && Math.random() < 0.55) { crook(l); party = false; } else loose(l, any([-1, 1])); } }
  };
  s.pre = (dt, p) => {
    if (nap) L.forEach(l => { if (l.st !== 'set') { done(l); settle(l); l.rig = null; } if (l.tilt) l.tilt = l.rot = 0; }); if (nap) gap.v = gap.to = 0; if (nap) { if (cart) { done(cart); cart = null; } polish = weld = null; leaving.length = 0; s.cr.forEach(c => { c.job = null; }); L.forEach(l => { l.fix = null; }); }
    order.forEach(i => { const l = L[i]; if ((l.st !== 'down' && l.st !== 'away') || !(solid(l) || ['carry', 'ready'].includes(L[l.on].st))) return; if (i === 6) { l.late = (l.late || 0) + (L.every(u => u === l || u.st === 'set') || !l.first ? dt : 0); if (l.late < 1.3) return; }
      let how = i === 6 ? 'wire' : l.first; if (!how) { const topped = L.some(u => u.on === i && u.st === 'set'); how = l.on >= 0 ? any(cart ? ['throw', 'wire'] : ['throw', 'wire', 'cart']) : !topped && Math.random() < 0.3 ? 'wire' : 'carry'; }
      if (how === 'cart' && cart) return; if (how === 'wire') { l.first = null; wire(l); return; }
      const f = s.cr.filter(free).sort((a, b) => Math.abs(a.x - l.x) - Math.abs(b.x - l.x)); if (f.length > 1) { l.first = null; how === 'cart' ? roll(l, f.slice(0, 2)) : hire(l, f.slice(0, 2)); } });
    // Crooked letters: on the ground row somebody runs over with a hammer; up top, somebody drops in on the wire.
    L.forEach(l => {
      if (l.fix && (l.st !== 'set' || !l.tilt)) { l.fix.job = null; l.fix.goal = rnd(lo, hi); l.fix = null; }
      if (l.st !== 'set' || !l.tilt) return; l.wonky += dt; if (l.wonky < 1.5) return;
      const straight = () => { l.tilt = 0; l.v_rot = -Math.sign(l.rot) * 1.5; if (l.live) l.live.glad = 1; };
      if (l.on >= 0) { if (!polish) polish = { c: rider(any([R, B, Y])), l, y: -20, t: 0, fix: straight }; return; }
      if (!l.fix) { const f = s.cr.filter(free).sort((a, b) => Math.abs(a.x - l.x) - Math.abs(b.x - l.x))[0]; if (!f) return; f.job = { st: 'fetch', tool: 'hammer', side: -Math.sign(l.tilt), t: 0, n: 0 }; l.fix = f; }
      const c = l.fix; c.goal = l.x + Math.sign(l.tilt) * (l.w * k / 2 + c.w / 2 + 10), j = c.job; if (!c.air && Math.abs(c.x - c.goal) < 4) j.on = true; if (j.on) { j.t += dt; if (j.t > 0.3 + j.n * 0.42) { j.n++; l.v_sq = -1.6; if (j.n < 3) l.tilt *= 0.6; else { straight(); c.hop(9).glad = 1; } } }
    });
    // The welder makes sure nobody loses the second I again.
    if (weld) { const c = weld.c, l = L[6]; c.goal = l.x + l.w * k / 2 + c.w / 2 + 9; if (!c.air && Math.abs(c.x - c.goal) < 4) weld.on = true; if (weld.on) weld.t += dt; if (l.st !== 'set' || weld.t > 2) { c.job = null; c.goal = rnd(lo, hi); if (l.st === 'set') { c.hop(9).glad = 1; l.live.glad = 1.5; } weld = null; } }
    if (cart) {
      const q = cart, l = q.l, e = ends(q), out = -(e[1] - e[0]) / 2 - 70, v = Math.max(140, 210 * k) * dt; q.crew.forEach((c, i) => { c.goal = i ? e[1] + c.w / 2 + 9 : e[0] - c.w / 2 - 9; });
      const deck = G - 118 * k; q.up.x = q.up.tx = q.x + q.side * (q.w * k / 2 + 17); q.up.y = deck; q.up.eye = { x: l.x, y: l.y - 40 * k }; q.up.step(dt);
      if (q.st === 'fetch') { if (q.crew.every(c => !c.air && Math.abs(c.x - c.goal) < 6)) q.st = 'carry'; }
      else if (q.gone) { q.x = toward(q.x, out, v * 1.2); if (q.x <= out + 0.5) { cart = null; done(q); } }
      else if (l.st === 'wait') { if (l.fell) l.fell = false; q.x = toward(q.x, l.x, v * 1.2); if (Math.abs(q.x - l.x) < 0.5) l.st = 'haul'; }
      else if (l.st === 'haul') { l.y = toward(l.y, deck, 125 * k * dt); l.rot = Math.sin(s.t * 5) * 0.03; if (l.y === deck) { l.st = 'ride'; l.v_sq = -3; } }
      else if (l.st === 'ride') { const hx = home(l)[0]; q.x = toward(q.x, hx, v); l.rot = Math.abs(q.x - hx) > 1 ? Math.sin(s.t * 11) * 0.015 : 0; if (q.x === hx && solid(l)) { settle(l); q.gone = true; q.up.hop(12).glad = 1.4; q.crew.forEach(c => { c.glad = 1.2; }); } }
      if (l.st === 'ride' && !q.gone) { l.x = q.x; l.y = deck; }
    }
    for (let i = leaving.length; i--;) { const g = leaving[i]; g.c.step(dt); g.y -= Math.max(150, 200 * k) * Math.max(1, G / 300) * dt; if (g.y < -30) leaving.splice(i, 1); }
    if (polish) { const q = polish, l = q.l, to = l.y - 42 * k; q.t += dt; q.c.step(dt); if (l.st !== 'set') q.up = true; if (q.up) { q.y -= 200 * Math.max(1, G / 300) * dt; if (q.y < -30) polish = null; } else if (q.y < to - 1) { q.y = toward(q.y, to, 150 * Math.max(1, G / 300) * dt); q.t = 0; } else { if (q.fix && q.t > 0.7) { q.fix(); q.fix = null; } if (l.live) l.live.glad = 0.4; if (q.t > 3.4) { q.up = true; q.c.glad = 1; } } }
    L.forEach(l => {
      const [hx, hy] = home(l), crew = l.crew, held = l.feet ? 11 * k : crew ? (crew[0].h + crew[1].h) / 2 + 9 : 0; spring(l, 'sq', 1, dt, 240, 13);
      if (l.live) { l.live.legs = false; l.live.step(dt, p && { x: (p.x - l.x) / k, y: (p.y - l.y) / k }); }
      if (l.st === 'set') { l.x = hx; spring(l, 'rot', l.tilt || 0, dt, 130, 9); return; }
      if (crew) crew.forEach((c, i) => { c.goal = l.x + stand(l, i, c); });
      const wait = (t, f) => { l.clock = (l.clock || 0) + dt; if (l.clock > t) { l.clock = 0; f(); } };
      if (l.rig) {
        const v = Math.max(105, 150 * k) * Math.max(1, hy / 230) * dt, high = hy - (l.i === 6 ? 112 : 24) * k; if (l.i === 6 && l.st === 'lower' && l.y > high - 12 * k && l.x === hx && gap.to) { gap.to = 0; [7, 8].forEach((i, m) => { if (L[i].st === 'set') s.after(m * 0.08, () => L[i].live.hop(14)); }); } l.rig.step(dt); l.rig.eye = { x: l.x, y: l.y };
        if (l.st === 'hook') { spring(l, 'rot', 0, dt, 60, 9); l.ry = toward(l.ry, l.y - TOP(l), v * 1.7); if (l.ry === l.y - TOP(l)) l.st = 'hoist'; }
        else if (l.st === 'hoist') { l.y = toward(l.y, high, v); if (l.y === high) l.st = 'cross'; }
        else if (l.st === 'cross') { l.x = toward(l.x, hx, v); if (l.x === hx) l.st = 'lower'; }
        else if (l.st === 'lower') { l.x = toward(l.x, hx, v); const to = solid(l) && (l.i !== 6 || Math.abs(gap.v) < 0.03) ? hy : high; l.y = toward(l.y, to, v); if (l.y === hy && l.x === hx && to === hy) { const g = l.rig; l.rig = null; settle(l); g.glad = 1.2; leaving.push({ c: g, x: l.x, y: l.y - TOP(l) }); return; } }
        if (l.st !== 'hook') { l.rot = Math.sin(s.t * 2.6 + l.i) * 0.045; l.ry = l.y - TOP(l); }
        return;
      }
      if (l.st === 'fall') { l.vy += GRAV * dt; l.y += l.vy * dt; l.x = clamp(l.x + l.vx * dt, l.w * k / 2 + 3, ox + 440 * k - l.w * k / 2); spring(l, 'rot', l.to, dt, 60, 9); if (l.y > G && l.vy > 0) { l.y = G; if (l.vy > 160) { l.vy *= -0.28; l.vx *= 0.4; l.v_sq = -5; s.cr.forEach(c => { if (free(c) && Math.abs(c.x - l.x) < 130) c.hop(6); }); } else { l.st = 'down'; l.rot -= Math.sign(l.to) * TAU; l.v_rot = 0; } } }
      else if (l.st === 'down') spring(l, 'rot', 0, dt, 60, 9);
      else if (l.st === 'fetch') { spring(l, 'rot', 0, dt, 60, 9); if (crew.every(c => !c.air && Math.abs(c.x - c.goal) < 4)) { l.st = 'lift'; l.clock = 0; crew.forEach(c => { c.v_sq = -4; }); } }
      else if (l.st === 'lift') { l.y += (G - held - l.y) * Math.min(1, dt * 11); wait(0.38, () => { l.st = 'carry'; }); }
      else if (l.st === 'carry') { const d = hx - l.x; l.x += clamp(d, -1, 1) * Math.min(Math.abs(d), Math.max(150, 235 * k) * dt); l.y = G - held - Math.abs(Math.sin(s.t * 9)) * 2; l.rot += ((l.feet ? 0 : Math.atan2(crew[0].h - crew[1].h, 60)) * 0.5 + Math.sin(s.t * 9) * 0.02 - l.rot) * dt * 8; if (Math.abs(d) < 0.6) { l.st = 'ready'; l.clock = 0; } }
      else if (l.st === 'ready') { l.rot *= 1 - Math.min(1, dt * 10); if (l.on < 0) { l.vy += GRAV * dt; l.y += l.vy * dt; if (l.y >= hy) { settle(l); done(l); } } else if (solid(l)) { crew.forEach(c => { c.sq = Math.min(c.sq, 0.8); }); l.y += (G - held * 0.72 - l.y) * Math.min(1, dt * 10); wait(0.34, () => { l.st = 'throw'; l.vy = -Math.sqrt(2 * GRAV * (l.y - hy + 20 * k)); crew.forEach(c => c.hop(12)); }); } }
      else if (l.st === 'throw') { l.vy += GRAV * dt; l.y += l.vy * dt; l.rot = Math.sin(clamp(l.vy / 300, -1, 1) * Math.PI) * 0.05; if (l.vy > 0 && l.y >= hy) { if (solid(l)) { settle(l); done(l); } else { done(l); l.st = 'fall'; l.vx = 0; l.to = 0; } } }
    });
    const busy = L.find(l => l.st === 'set' && l.tilt) || (L[6].st !== 'set' && L[6].late && L[6]) || L.find(l => ['throw', 'fall', 'carry', 'ready', 'lower', 'hoist', 'cross', 'haul', 'ride'].includes(l.st));
    if (!party && L.every(l => l.st === 'set' && !l.tilt)) { party = true; s.slip = s.t + rnd(12, 20); s.cr.forEach((c, i) => s.after(0.25 + i * 0.03, () => { if (free(c)) c.hop(rnd(14, 30)).glad = 1.6; })); }
    if (s.clear) { s.cr.forEach(c => { const d = c.x < s.W / 2 ? -1 : 1; c.tx = c.x += d * 1000 * dt; c.run = true; }); return; }
    s.cr.forEach(c => {
      if (free(c)) { s.cr.forEach(d => { if (c !== d && free(d)) { const g = c.goal - d.goal, m = (c.w + d.w) / 2 + 5; if (Math.abs(g) < m) c.goal = clamp(c.goal + (g < 0 || (g === 0 && c.ph < d.ph) ? -1 : 1) * 60 * dt, lo, hi); } }); if (p && p.y > G + street - 60 && p.y < G + street + 20 && Math.abs(p.x - c.x) < 170 && Math.abs(p.x - c.x) > 40) c.goal = clamp(c.goal + Math.sign(p.x - c.x) * 45 * dt, lo, hi); }
      { const y = G + (c.job ? 0 : street); if (!c.air && Math.abs(c.y - y) > 1) c.jumpTo(c.tx, y, 14); } const v = !c.job ? (c.x < lo - 5 ? 230 : 120) : c.job.st === 'fetch' ? 400 : 900; c.tx += clamp(c.goal - c.tx, -v * dt, v * dt); { const hold = c.job && ['lift', 'carry', 'ready'].includes(c.job.st); c.run = hold && c.job.st === 'carry'; if (hold) { c.x += (c.goal - c.x) * Math.min(1, dt * 40); c.tx = c.x; c.v_x = 0; } } c.eye = busy ? { x: busy.i === 6 && !busy.rig ? home(busy)[0] : busy.x, y: busy.y - 50 * k } : null;
    });
  };
  const at = (c, l, f) => { c.save(); c.translate(l.x, l.y - 50 * k - (l.st === 'set' ? Math.abs(Math.sin(l.rot)) * l.w * k * 0.4 : 0)); c.rotate(l.rot); c.scale(k / Math.sqrt(l.sq), k * l.sq); c.translate(0, 50); f(); c.restore(); };
  const both = (c, l, f) => { c.save(); c.translate(-l.cx, -l.base); f(l.d); c.restore(); if (l.live) { c.save(); c.translate(l.live.x, l.live.y); c.beginPath(); SHAPE[l.live.shape](c, l.live.w, l.live.h); f(); c.restore(); } };
  const halo = (c, pts, col, w) => { line(c, pts, PAPER, w + 3); line(c, pts, col, w); };
  const hang = (c, q, x, y, t, sway) => { q.x = q.tx = x + sway; q.y = y; halo(c, [[x, -4], [x + sway * 0.8, y - q.h - 16]], K, 1.8); q.draw(c, t, false); [-1, 1].forEach(e => q.arm(c, e, [x + sway * 0.8 + e * 1.5, y - q.h - 15 + e * 3], 2.2)); };
  const tower = (c, q) => {
    const [a, b] = ends(q), y = G - 118 * k, m = (y + G) / 2, g = G - 11, n = b - a > 100 ? 2 : 1, bar = (p, w = 2.6) => halo(c, p, Y, w);
    for (let i = 0; i < n; i++) { const u = a + (b - a) * i / n, v = a + (b - a) * (i + 1) / n; [[y, m], [m, g]].forEach(z => { bar([[u, z[0]], [v, z[1]]], 1.7); bar([[v, z[0]], [u, z[1]]], 1.7); }); }
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; bar([[x, y], [x, g]], 3.4); } bar([[a, m], [b, m]]); bar([[a, g], [b, g]], 3.4); halo(c, [[a - 5, y + 2.5], [b + 5, y + 2.5]], B, 5);
    [a, b].forEach(x => { disc(c, x, G - 6, 8, PAPER); disc(c, x, G - 6, 6.5, K); const w = q.x / 6.5; line(c, [[x - Math.cos(w) * 4, G - 6 - Math.sin(w) * 4], [x + Math.cos(w) * 4, G - 6 + Math.sin(w) * 4]], Y, 1.6); });
  };
  s.under = (c, t, nap) => {
    if (s.open > 0.01) [G, G + street - 37, G + street].forEach((y, i) => { const w = s.W * s.open, x = i % 2 ? s.W - w : 0; line(c, [[x, y + 1], [x + w, y + 1]], K, 2); }); if (s.bare) { s.cr.forEach(q => q.draw(c, t, nap)); return; }
    L.forEach(l => { if (l.st === 'set') return; const [x, y] = home(l, true); at(c, { x, y, rot: 0, sq: 1 }, () => both(c, l, d => { c.fillStyle = c.strokeStyle = DIM; c.lineWidth = 0.8; d ? c.fill(d) : c.fill(); d ? c.stroke(d) : c.stroke(); })); });
    const letter = l => at(c, l, () => { if (l.st !== 'set') both(c, l, d => { c.strokeStyle = PAPER; c.lineWidth = 6 / k; d ? c.stroke(d) : c.stroke(); }); c.save(); c.translate(-l.cx, -l.base); c.fillStyle = K; c.fill(l.d); c.restore(); if (l.live) l.live.draw(c, t, nap); });
    L.forEach(l => { if (l.st === 'set') letter(l); }); if (cart) tower(c, cart); s.cr.forEach(q => { if (free(q)) q.draw(c, t, nap); }); L.forEach(l => { if (l.st !== 'set') letter(l); });
    if (cart) { const q = cart, l = q.l, u = q.up; u.draw(c, t, nap); if (!q.gone) { const top = l.y - 98 * k; if (l.st === 'haul') { const h = [u.x - q.side * 12, u.y - u.h * 0.6]; halo(c, [h, [l.x, top]], K, 1.8); u.arm(c, -q.side, h, 2.2); u.arm(c, -q.side, [h[0], h[1] + 4], 2.2); } else if (l.st === 'ride') u.arm(c, -q.side, [l.x + q.side * l.w * k * 0.3, u.y - u.h * 0.8], 2.2); } q.crew.forEach((c2, i) => { c2.draw(c, t, nap); if (q.st === 'carry') { const x = ends(q)[i ? 1 : 0]; c2.arm(c, i ? -1 : 1, [x, G - c2.h * 0.9], 2.4); c2.arm(c, i ? -1 : 1, [x, G - c2.h * 0.55], 2.4); } }); }
    L.forEach(l => { if (!l.rig) return; const y = l.ry === undefined ? -20 : l.ry, off = Math.sin(l.rot) * 50 * k; if (l.st !== 'hook') { const g = l.i === 8 ? [0, 0] : l.i === 7 ? [-0.45, 0.25] : [-0.42, 0.42]; g.forEach(e => halo(c, [[l.x + off, y - 3], [l.x + off + e * l.w * k, l.y - 99 * k + e * l.w * k * Math.sin(l.rot)]], K, 1.8)); } hang(c, l.rig, l.x, y, t, off); });
    s.cr.forEach(q => { // whoever has a tool out
      const j = q.job; if (!j || !j.tool) return; const d = j.side, y = q.y - q.lift, hy = y - q.h * 0.5; q.draw(c, t, nap);
      if (j.tool === 'hammer') {
        const u = j.on ? ((j.t - 0.3 + 0.42) % 0.42) / 0.42 : 0.4, a = j.on ? (u < 0.75 ? u / 0.75 : (1 - u) * 4) * 1.5 : 0.9, h = [q.x + d * (q.w * 0.4 + 3), hy], dir = [d * Math.cos(a), -Math.sin(a)], e = [h[0] + dir[0] * 13, h[1] + dir[1] * 13], nrm = [-dir[1], dir[0]];
        halo(c, [h, e], '#a8652a', 2.6); halo(c, [[e[0] - nrm[0] * 5, e[1] - nrm[1] * 5], [e[0] + nrm[0] * 5, e[1] + nrm[1] * 5]], K, 6); q.arm(c, d, h, 2.4);
      } else {
        const r = Math.min(q.w, q.h) * 0.3, my = y - q.h * EYE[q.shape], h = [q.x + d * (q.w * 0.5 + 2), y - 7], tip = [h[0] + d * 7, y - 2]; q.arm(c, d, h, 2.4); halo(c, [h, tip], K, 2.6);
        c.fillStyle = PAPER; c.fillRect(q.x - r * 1.5 - 1.5, my - r - 1.5, r * 3 + 3, r * 2.3 + 3); c.fillStyle = K; c.fillRect(q.x - r * 1.5, my - r, r * 3, r * 2.3); c.fillStyle = Y; c.fillRect(q.x - r, my - r * 0.45, r * 2, r * 0.7);
        if (weld && weld.on) { disc(c, tip[0], tip[1], 3.4, PAPER); disc(c, tip[0], tip[1], 2.2, Y); const S = Array.from({ length: 9 }, (_, i) => { const u = (t * 2.1 + i * 0.37) % 1, a = -0.3 - (i * 0.61) % 2.5, v = 20 + (i * 7) % 18, x = tip[0] + Math.cos(a) * v * u, z = tip[1] + Math.sin(a) * v * u + 24 * u * u; return [[[x, z], [x - Math.cos(a) * 4.5, z - Math.sin(a) * 4.5]], i % 3 ? Y : R, 2.6 * (1.1 - u)]; }); S.forEach(o => line(c, o[0], PAPER, o[2] + 2)); S.forEach(o => line(c, ...o)); }
      }
    });
    leaving.forEach(g => hang(c, g.c, g.x, g.y, t, Math.sin(t * 4) * 3));
    if (polish) { const q = polish, w = Math.max(8, q.l.w * k * 0.26), sw = q.up || q.t === 0 ? Math.sin(t * 3) * 3 : Math.sin(q.t * 3.7) * w; hang(c, q.c, q.l.x, q.y, t, sw); if (!q.up && q.t > 0) { const x = q.c.x + 15, y = q.y - 10 + Math.sin(t * 14) * 5; q.c.arm(c, 1, [x, y], 2.2); c.fillStyle = PAPER; c.fillRect(x - 5, y - 6, 12, 12); c.fillStyle = Y; c.fillRect(x - 3.5, y - 4.5, 9, 9); } }
    L.forEach(l => { if (!l.crew) return; l.crew.forEach((q, i) => { q.draw(c, t, nap); if (['lift', 'carry', 'ready'].includes(l.st)) { const h = l.hands[i], a = [l.x + h[0] * k - Math.sin(l.rot) * h[1] * k, l.y + h[1] * k + Math.sin(l.rot) * h[0] * k]; [-1, 1].forEach(e => q.arm(c, e, l.feet ? a : [q.x + e * q.w * 0.46, l.y + Math.sin(l.rot) * (q.x - l.x)], 2.4)); } }); });
  };
};
ACTS.tokenizer = s => caterpillar(s, { n: 12, text: 'Hello, world', x: 18, cw: 20, h: 38, head: 46, G: 170, cuts: [2, 5, 6], keep: [5, 6] }), ACTS.tokenizer.floor = 170;
ACTS.gumbels = s => { s.auto = [4, 8]; jumpers(s, { x: 62, gap: 98, w: 56, base: 24, k: 14, max: 118, G: 200, tally: true }); }; ACTS.gumbels.floor = 200;
ACTS.drafts = s => { s.auto = [4, 7]; litter(s, { slots: [46, 122, 198, 274], size: 48, G: 170 }); }; ACTS.drafts.floor = 170;
ACTS.parse = s => { s.auto = [3, 5]; pyramid(s, { x: 42, w: 236, G: 190 }); }; ACTS.parse.floor = 190;
ACTS.parade = s => { // a crowd that strolls, gathers round the pointer and jumps when poked
  const n = Math.max(6, Math.min(16, Math.round(s.W / 78))), sh = ['circ', 'rect', 'tri', 'half']; s.floor = s.H - 4; s.auto = [1, 2.6];
  for (let i = 0; i < n; i++) { const z = rnd(22, 46); s.add({ x: (i + 0.5) / n * s.W, y: s.floor, w: z * rnd(0.85, 1.15), h: z, c: FOUR[i % 4], shape: sh[(i * 3 + (i >> 2)) % 4] }); }
  s.act = p => { if (p) { s.cr.forEach(c => s.after(Math.abs(c.x - p.x) / 900, () => { c.hop(rnd(16, 40)).glad = 1; })); return; } const c = any(s.cr); if (Math.random() < 0.7) c.tx = clamp(c.x + rnd(-130, 130), 24, s.W - 24); else c.hop(rnd(8, 24)); };
  s.pre = (dt, p) => { s.cr.forEach(c => { c.x = clamp(c.x, 0, s.W); s.cr.forEach(d => { if (c !== d) { const g = c.tx - d.tx, m = (c.w + d.w) / 2 + 5; if (Math.abs(g) < m) c.tx = clamp(c.tx + (g < 0 || (g === 0 && c.ph < d.ph) ? -1 : 1) * 60 * dt, 24, s.W - 24); } }); if (p && p.y > -40 && p.y < s.H + 20 && Math.abs(p.x - c.x) < 170 && Math.abs(p.x - c.x) > 40) c.tx += Math.sign(p.x - c.x) * 45 * dt; }); };
};
ACTS.perch = s => { s.floor = 0; [[0.16, 30, R, 'circ'], [0.36, 24, Y, 'tri'], [0.72, 34, B, 'half']].forEach(q => s.add({ x: q[0] * s.W, y: s.H, w: q[1], h: q[1], c: q[2], shape: q[3] })); s.act = () => { const c = any(s.cr); c.hop(rnd(6, 16)).glad = 0.8; }; };
ACTS.journey = s => { // four places, one traveler
  const st = [['UIUC', R], ['UMass', B], ['Hopkins', Y], ['ETH', K]], G = s.H - 26; s.floor = G; const X = i => (i + 0.5) / 4 * s.W; let at = 3;
  const w = s.add({ x: X(0), tx: X(0), y: G, w: 34, h: 34, c: R }); w.deco = c => { c.fillStyle = K; c.fillRect(-20, -24, 7, 15); };
  let go = 0; at = 0; const to = i => { at = i; go = 1; };
  s.auto = [2.5, 4]; s.act = p => { if (p) { to(clamp(Math.floor(p.x / s.W * 4), 0, 3)); w.hop(12); } else to((at + 1) % 4); };
  s.pre = dt => { const d = X(at) - 22 - w.x, v = Math.sign(d) * Math.min(Math.abs(d), 150 * dt); w.tx = w.x + v * 6; if (Math.abs(d) < 3 && go) { go = 0; w.glad = 1.2; w.hop(14); if (s.say) s.say(at); } };
  s.under = (c, t, nap) => st.forEach((q, i) => { const x = X(i) + 14, up = i === at && !go ? 8 : 0, f = nap ? 0 : Math.sin(t * 3 + i) * 3; line(c, [[x, G], [x, G - 64 - up]], K, 2.5); poly(c, [[x, G - 64 - up], [x + 34, G - 53 - up + f], [x, G - 42 - up]], q[1]); c.fillStyle = K; c.font = "15px 'Libre Caslon Text', Georgia, serif"; c.textAlign = 'center'; c.fillText(q[0], X(i), G + 20); });
};

// ---------- little acts, one per paper or post (120 x 90, floor at 80) ----------
const G = 80, mini = (n, f, floor = G) => { ACTS[n] = f; f.floor = floor; };
mini('tokens', s => caterpillar(s, { n: 6, x: 6, cw: 13.5, h: 20, head: 25, G, cuts: any([[2, 4], [1, 4], [3], [2, 3, 5]]) }));
mini('split', s => litter(s, { slots: [22, 60, 98], size: 26, G }));
mini('gumbel', s => jumpers(s, { x: 24, gap: 36, w: 24, base: 12, k: 6, max: 34, G }));
mini('stack', s => pyramid(s, { x: 14, w: 92, G }));
mini('bar', s => bench(s, { p: [0.5, 0.3, 0.2], x: 8, W: 104, h: 20, shelf: 38, G, size: 20, slots: [24, 60, 96] }));
mini('states', s => { // a finite machine, one state at a time
  const X = [22, 60, 98]; let i = 0; const w = s.add({ x: 22, y: 72, w: 22, h: 22, c: K, shape: 'half' }); s.floor = 0; s.auto = [1.2, 2.4];
  s.under = c => { X.forEach((x, k) => { c.beginPath(); c.ellipse(x, 74, 15, 6, 0, 0, TAU); c.fillStyle = COL[k]; c.fill(); if (k === 2) { c.beginPath(); c.ellipse(x, 74, 18.5, 8.5, 0, 0, TAU); c.strokeStyle = K; c.lineWidth = 1.6; c.stroke(); } if (k < 2) { line(c, [[x + 17, 74], [x + 20, 74]], K, 1.6); } }); };
  s.act = () => { i = Math.random() < 0.25 ? i : (i + 1) % 3; w.jumpTo(X[i], 72, 18); if (i === 2) w.glad = 1; };
});
mini('relay', s => { // backprop: values go forward, then come back
  const X = [22, 60, 98]; X.forEach((x, i) => s.add({ x, y: G, w: 22, h: 24, c: COL[i], shape: any(['circ', 'rect', 'half']) })); let b = null, leg = 0; const seq = [0, 1, 2, 1, 0];
  s.act = () => { if (!b) { leg = 0; b = { u: 0 }; } };
  s.post = dt => { if (!b) return; b.u += dt * 2.3; if (b.u >= 1) { b.u = 0; leg++; s.cr[seq[leg]].hop(5).glad = 0.4; if (leg === 4) b = null; } };
  s.over = c => { if (!b) { disc(c, 22, 42, 4.5, K); return; } const p = X[seq[leg]], q = X[seq[leg + 1]]; const x = p + (q - p) * b.u, y = 42 - 80 * b.u * (1 - b.u); if (leg < 2) disc(c, x, y, 4.5, K); else { c.save(); c.translate(x, y + 7); c.beginPath(); SHAPE.nabla(c, 15, 14); c.fillStyle = R; c.fill(); nablaInk(c, { w: 15, h: 14 }); c.restore(); } };
});
mini('therefore', s => { // if red and blue, then black
  const a = s.add({ x: 22, y: G, c: R, shape: 'rect', w: 22, h: 22 }), b = s.add({ x: 56, y: G, c: B, w: 24, h: 24 }), k = s.add({ x: 98, y: G, c: K, shape: 'half', w: 0, h: 0 }); s.auto = [3.4, 6];
  s.act = () => { a.hop(12).glad = 1; s.after(0.35, () => { b.hop(12).glad = 1; }); s.after(0.8, () => { k.tw = 28; k.th = 30; k.glad = 1.4; }); s.after(2.6, () => k.size(0)); };
});
mini('beam', s => { // a flashlight: only what the beam reaches stays awake
  s.floor = 0; const h = s.add({ x: 16, y: 62, w: 24, h: 24, c: K }), P = [[104, 28, R], [92, 56, B], [104, 86, R]].map(q => s.add({ x: q[0], y: q[1], w: 19, h: 19, c: q[2], shape: 'half' })); let a = 0, kick = 0; const O = [32, 48];
  s.act = () => { kick = 1.2; };
  s.pre = (dt, p) => { kick = Math.max(0, kick - dt); const to = p && p.x > 30 && p.x < 140 ? Math.atan2(p.y - O[1], Math.max(10, p.x - O[0])) : Math.sin(s.t * (kick ? 5 : 1)) * 0.42; a += (clamp(to, -0.55, 0.55) - a) * Math.min(1, dt * 9); h.eye = { x: 32 + 60 * Math.cos(a), y: 48 + 60 * Math.sin(a) }; P.forEach((k, i) => { const on = Math.abs(Math.atan2(k.y - 13 - O[1], k.x - O[0]) - a) < 0.24; if (on && k.sleep) k.hop(5); k.sleep = !on; k.c = on ? [R, B, R][i] : DIM; }); };
  s.under = c => { poly(c, [O, [O[0] + 95 * Math.cos(a - 0.22), O[1] + 95 * Math.sin(a - 0.22)], [O[0] + 95 * Math.cos(a + 0.22), O[1] + 95 * Math.sin(a + 0.22)]], Y); };
  s.over = c => { line(c, [[24, 50], [O[0] + 3 * Math.cos(a), O[1] + 3 * Math.sin(a)]], K, 6); };
});
mini('nest', s => { const o = s.add({ x: 60, y: G, w: 74, h: 66, c: Y, eyeAt: 0.76 }), i = s.add({ x: 77, y: G - 11, w: 22, h: 22, c: R, legs: false }); s.act = () => { i.hop(12).glad = 0.9; s.after(0.3, () => { o.v_sq = -2.5; o.glad = 0.8; }); }; });
mini('seesaw', s => { // red should come out ahead of blue
  const st = { a: 0.2 }; let to = 0.2; const r = s.add({ x: 22, w: 24, h: 24, c: R }), b = s.add({ x: 98, w: 24, h: 24, c: B, shape: 'rect' });
  s.act = () => { b.hop(12); to = -0.2; b.glad = 0.8; s.after(1, () => { to = 0.2; r.hop(10).glad = 1.4; }); };
  s.pre = dt => { spring(st, 'a', to, dt, 60, 7); [r, b].forEach(c => { c.y = 60 + (c.x - 60) * Math.sin(st.a); }); };
  s.under = c => { poly(c, [[60, 62], [70, 80], [50, 80]], Y); line(c, [[12, 62 - 48 * Math.sin(st.a)], [108, 62 + 48 * Math.sin(st.a)]], K, 4); };
});
mini('coin', s => { // act, get reward
  let on = true; const k = s.add({ x: 60, y: G, w: 26, h: 26, c: B, shape: 'half' }); s.auto = [1.6, 3.2];
  s.act = () => { if (!on) return; k.v_sq = -6; s.after(0.15, () => k.hop(34)); }; s.post = () => { if (on && k.z > 22) { on = false; k.glad = 1.2; s.after(1.1, () => { on = true; }); } };
  s.over = (c, t, nap) => { if (on) { const w = nap ? 1 : Math.abs(Math.cos(t * 2.4)); c.beginPath(); c.ellipse(60, 20, Math.max(1.5, 9 * w), 9, 0, 0, TAU); c.fillStyle = Y; c.fill(); c.strokeStyle = K; c.lineWidth = 1.8; c.stroke(); } };
});
mini('fitline', s => { // the line refits as they change height
  [16, 45, 75, 104].forEach((x, i) => s.add({ x, y: G, w: 17, h: 16 + i * 7, c: [R, B, Y, R][i], shape: 'rect' })); s.act = () => s.cr.forEach(c => { c.th = rnd(12, 50); if (Math.random() < 0.5) c.hop(6); });
  s.over = c => { const f = lsq(s.cr.map(k => [k.x, k.y - k.z - k.lift - k.h])); line(c, [[2, f(2)], [118, f(118)]], K, 2.6); };
});
mini('arcs', s => { // a dependency parse holding itself up
  [16, 45, 75, 104].forEach((x, i) => s.add({ x, y: G, w: 20, h: 20, c: [R, B, Y, K][i], shape: ['circ', 'rect', 'tri', 'half'][i] })); s.act = () => s.cr.forEach((c, i) => s.after(i * 0.11, () => { c.hop(11).glad = 0.5; }));
  s.under = c => [[1, 0, R], [1, 3, B], [3, 2, Y]].forEach(q => { const a = s.cr[q[0]], b = s.cr[q[1]], ya = a.y - a.z - a.h - a.lift - 1, yb = b.y - b.z - b.h - b.lift - 1, h = Math.abs(a.x - b.x) * 0.72; c.beginPath(); c.moveTo(a.x, ya); c.bezierCurveTo(a.x, ya - h, b.x, yb - h, b.x, yb); c.strokeStyle = q[2]; c.lineWidth = 3; c.stroke(); });
});
mini('box', s => { // three samples as unit vectors, one wall each; the more they differ, the bigger the box
  const OX = 36, OY = 65, SC = 37, RAD = Math.PI / 180, add = (...v) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]), mul = (v, k) => v.map(x => x * k), proj = p => [OX + SC * (p[0] + 0.5 * p[1]), OY - SC * (p[2] + 0.36 * p[1])];
  const vec = (th, ph) => { const a = th * RAD, b = ph * RAD; return [[1, 0, 0], [Math.cos(a), -Math.sin(a), 0], [-0.94 * Math.cos(b), 0.34 * Math.cos(b), Math.sin(b)]]; };
  const th = s.val(78, 46, 6.5), ph = s.val(80, 46, 6.5), r = s.add({ w: 18, h: 18, c: R, edge: 2.4 }), y = s.add({ w: 20, h: 18, c: Y, shape: 'tri', edge: 2.4 }), b = s.add({ w: 18, h: 16, c: B, shape: 'rect', edge: 2.4 });
  const vol2 = () => (Math.sin(th.v * RAD) * Math.sin(ph.v * RAD)) ** 2; s.own = true; s.floor = 0; s.auto = [1.8, 3.4];
  const place = now => { const u = vec(th.v, ph.v), B0 = proj(add(u[1], mul(u[0], 0.36))), Y0 = proj(add(u[2], mul(u[0], 0.5), mul(u[1], 0.5))), R0 = proj(add(u[0], mul(u[1], 0.9))); [[r, R0[0] + 15, R0[1] + 5], [b, B0[0], B0[1] + 11], [y, Y0[0], Y0[1] + 1]].forEach(q => { q[0].tx = q[1]; q[0].y = q[2]; if (now) q[0].x = q[1]; }); }; place(true);
  s.act = p => { if (p || Math.random() < 0.4) { let a, c; do { a = rnd(30, 90); c = rnd(34, 90); } while (Math.abs(a - th.to) + Math.abs(c - ph.to) < 30); th.to = a; ph.to = c; s.cr.forEach((k, i) => s.after(i * 0.1, () => k.hop(6))); } else if (Math.random() < 0.5) { th.to = rnd(30, 90); b.hop(4); } else { ph.to = rnd(34, 90); y.hop(5); } };
  s.pre = () => { th.v = clamp(th.v, 24, 96); ph.v = clamp(ph.v, 28, 98); place(); if (vol2() > 0.9) s.cr.forEach(c => { c.glad = Math.max(c.glad, 0.25); }); };
  s.under = (c, t, nap) => {
    const u = vec(th.v, ph.v), D = [-0.5, 1, -0.36], cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    [[1, 2, 0, R], [0, 2, 1, B], [0, 1, 2, Y]].forEach(z => { let n = cross(u[z[0]], u[z[1]]); if (dot(n, u[z[2]]) < 0) n = mul(n, -1); const o = dot(n, D) < 0 ? u[z[2]] : [0, 0, 0]; poly(c, [o, add(o, u[z[0]]), add(o, u[z[0]], u[z[1]]), add(o, u[z[1]])].map(proj), z[3], PAPER, 1.2); });
    const fear = !nap && vol2() < 0.2 ? Math.sin(t * 46) * 0.7 : 0;
    s.cr.forEach(k => { const x = k.x; k.x += fear * (k === y ? -1 : 1);
      if (k === r) [0.24, 0.44].forEach(q => k.arm(c, -1, proj(add(u[0], u[1], mul(u[2], q))), 1.7));
      if (k === b) [[-1, 0.06], [1, 0.66]].forEach(q => k.arm(c, q[0], proj(add(u[1], mul(u[0], q[1]), mul(u[2], 0.42))), 1.7));
      if (k === y) [[-1, 0.06], [1, 0.94]].forEach(q => k.arm(c, q[0], proj(add(u[2], mul(u[0], q[1]), mul(u[1], 0.5))), 1.7));
      k.draw(c, t, nap); k.x = x; });
  };
});
mini('venn', s => { // what belongs to both
  let to = 19; const st = { d: 19 }, a = s.add({ y: G, w: 58, h: 58, c: R }), b = s.add({ y: G, w: 58, h: 58, c: B }), k = new Crit({ c: K }); s.act = () => { to = rnd(12, 24); [a, b].forEach(c => { c.v_sq = -2; }); s.after(1, () => { to = 19; }); };
  s.pre = (dt, p) => { spring(st, 'd', to, dt, 60, 7); a.x = a.tx = 60 - st.d; b.x = b.tx = 60 + st.d; k.x = 60; k.y = 60; k.step(dt, p); }; s.own = true;
  s.over = (c, t, nap) => { [a, b].forEach(q => { q.blind = true; q.draw(c, t, nap); }); const r = 29, h = Math.sqrt(r * r - st.d ** 2), g = Math.acos(st.d / r), y = G - a.lift - 29; c.beginPath(); c.arc(60 - st.d, y, r, -g, g); c.arc(60 + st.d, y, r, Math.PI - g, Math.PI + g); c.fillStyle = K; c.fill(); face(c, 60 - st.d - 13, y - 5, 4, a, nap); face(c, 60 + st.d + 13, y - 5, 4, b, nap); if (h > 8) face(c, 60, y, Math.min(3, (29 - st.d) * 0.28), k, nap); };
});
mini('table', s => { // turn it until it stops wobbling
  const st = { a: 0 }, k = s.add({ x: 0, y: -28, w: 24, h: 24, c: R }); s.floor = 0; s.own = true; s.act = () => { st.v_a = any([-3.4, 3.4]); s.after(1.6, () => { k.glad = 1; }); }; s.pre = dt => { spring(st, 'a', 0, dt, 90, 2.6); k.tx = clamp(st.a * 60, -24, 24); };
  s.over = (c, t, nap) => { c.beginPath(); c.moveTo(2, 82); c.bezierCurveTo(30, 74, 44, 88, 62, 81); c.bezierCurveTo(82, 74, 96, 88, 118, 80); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); c.save(); c.translate(60, 80); c.rotate(st.a); c.fillStyle = B; c.fillRect(-42, -28, 84, 7); line(c, [[-34, -21], [-36, 0]], B, 5); line(c, [[34, -21], [36, 0]], B, 5); k.draw(c, t, nap); c.restore(); };
});
mini('swap', s => { const a = s.add({ x: 34, y: G, w: 28, h: 28, c: R }), b = s.add({ x: 86, y: G, w: 28, h: 28, c: B, shape: 'rect' }); s.auto = [1.8, 3.6]; s.act = () => { const x = a.tx; a.jumpTo(b.tx, G, 34); b.tx = x; }; });
mini('crown', s => { // best of several
  [18, 46, 74, 102].forEach((x, i) => s.add({ x, y: G, w: 20, h: 20, c: [R, B, K, R][i] })); const o = { x: 46, y: 30 }; let k = s.cr[1]; k.size(28); s.act = () => { s.cr.forEach(c => c.size(rnd(13, 25))); k = any(s.cr); k.size(31); s.after(0.35, () => { k.hop(8).glad = 1.2; }); };
  s.post = dt => { spring(o, 'x', k.x, dt, 80, 12); spring(o, 'y', k.y - k.z - k.lift - k.h, dt, 260, 18); }; s.over = c => { const x = o.x, y = o.y + 2; poly(c, [[x - 9, y], [x - 10, y - 11], [x - 4, y - 6], [x, y - 13], [x + 4, y - 6], [x + 10, y - 11], [x + 9, y]], Y); line(c, [[x - 9, y], [x + 9, y]], K, 1.6); };
});
mini('root', s => { // exactly one may hang from the root
  const r = s.add({ x: 60, y: 28, w: 22, h: 22, c: K, legs: false }), P = [16, 45, 75, 104].map(x => s.add({ x, y: G, w: 19, h: 19, c: B })); let k = 1; P[1].c = R; const o = { x: 45 }; s.act = () => { P[k].c = B; k = (k + 1 + Math.floor(rnd(0, 3))) % 4; P[k].c = R; P[k].hop(9).glad = 1; };
  s.post = dt => { spring(o, 'x', P[k].x, dt, 90, 10); r.eye = { x: o.x, y: 60 }; }; s.under = c => { curve(c, [60, 24], [60, 46], [o.x, P[k].y - P[k].z - 24], K, 2.2); line(c, [[34, 28], [86, 28]], K, 2); };
});
mini('dash', s => { // in a hurry
  const k = s.add({ x: 58, y: G, w: 28, h: 26, c: any([R, B]), shape: any(['circ', 'half', 'rect']), run: true }); let v = 1; s.act = () => { v = 2.6; k.tx = 84; k.hop(10); k.glad = 0.9; s.after(0.9, () => { v = 1; k.tx = 58; }); }; let o = 0; s.floor = 0; s.pre = (dt, p, nap) => { if (!nap) o += dt * 90 * v; k.rot += ((v > 1 ? 0.2 : 0.08) - k.rot) * dt * 8; };
  s.under = c => { c.save(); c.beginPath(); c.rect(2, 0, 116, 90); c.clip(); for (let i = -1; i < 6; i++) { const x = i * 26 + 26 - (o % 26); line(c, [[x, G], [x + 16, G]], K, 2); } [34, 48, 62].forEach((y, i) => { const x = k.x - 24 - ((o * 1.3 + i * 17) % 22); line(c, [[x, y], [x - 12, y]], [Y, K, Y][i], 2.4); }); c.restore(); };
});
mini('inspect', s => { // looking for bugs
  const k = s.add({ x: 30, y: G, w: 30, h: 30, c: Y, shape: 'half' }), b = s.add({ x: 88, y: G, w: 11, h: 9, c: R }); s.auto = [1.4, 3]; s.act = () => { b.tx = b.tx > 74 ? rnd(56, 68) : rnd(90, 110); }; s.pre = () => { k.tx = b.x - 44; k.eye = { x: b.x, y: 74 }; };
  s.over = c => { const x = b.x - 3, y = 66; line(c, [[k.x + 11, 64], [x - 11, y + 2]], K, 3.4); ring(c, x, y, 12, K, 3); };
});
mini('write', s => { // drafting the next post
  const k = s.add({ x: 20, y: G, w: 26, h: 26, c: B, shape: 'half' }); let x = 34, n = 0; s.auto = null; s.act = () => { k.hop(10).glad = 0.8; x = 34; }; s.pre = (dt, p, nap) => { if (!nap) x += dt * 16; if (x > 112) { x = 34; n++; k.hop(6); } k.tx = x - 24; k.eye = { x, y: G }; };
  s.over = (c, t, nap) => { const P = []; for (let q = 30; q <= x; q += 1.5) P.push([q, 75 - Math.abs(Math.sin(q * 0.55)) * 6 - Math.sin(q * 0.21) * 2]); if (P.length > 1) line(c, P, K, 1.8); const y = 73 + (nap ? 0 : Math.sin(t * 18) * 2); poly(c, [[x, y], [x + 1, y - 7], [x - 9, y - 28], [x - 15, y - 25], [x - 5, y - 5]], Y); poly(c, [[x, y], [x + 1, y - 6], [x - 4, y - 4]], K); };
});
mini('carry', s => { // too many papers
  const k = s.add({ x: 60, y: G, w: 30, h: 26, c: R, shape: 'rect' }), st = { a: 0 }; let d = 1; s.auto = [3, 6]; s.act = () => { st.v_a = any([-4, 4]); k.hop(8); }; s.pre = dt => { if (Math.abs(k.x - 60) > 24) d = -Math.sign(k.x - 60); k.tx = k.x + d * 3; spring(st, 'a', 0, dt, 60, 2.6); };
  s.over = (c, t) => { for (let i = 0; i < 6; i++) { const y = k.y - k.z - k.lift - k.h - 5 - i * 6, x = k.x + st.a * i * i * 1.3 + Math.sin(t * 5 + i * 0.5) * i * 0.3; c.fillStyle = [W, Y, W, B, W, W][i]; c.fillRect(x - 13, y, 26, 5); c.strokeStyle = K; c.lineWidth = 1.2; c.strokeRect(x - 13, y, 26, 5); } };
});

mini('ask', s => { // questions and citations: a small one tosses its "?" to a bookworm, who takes it down into the stack to look it up and comes back with a "!" (on top of the box at the end of every article)
  const a = s.add({ x: 24, y: G, w: 24, h: 22, c: B, shape: 'half' }), b = new Crit({ x: 86, y: 40, w: 17, h: 17, c: R }), up = s.val(1, 150, 13), pop = s.val(1, 220, 13), g = { ch: '?', at: a, from: null, f: 1, x: 0, y: 0 };
  const books = [[86, 58, 10, B], [83, 48, 9, Y], [88, 50, 9, K]].map(([x, w, h, c]) => ({ x, w, h, c, j: s.val(0, 260, 9) })), top = G - 28; let busy = false; s.auto = [1.6, 3.2];
  const head = () => [86 + (reduced ? 0 : Math.sin(s.t * 2.1) * 2.5) * up.v, top + 12 - 31 * up.v], over = k => k === a ? [a.x + 9, topOf(a) - 13] : [head()[0], head()[1] - 21], turn = ch => { g.ch = ch; pop.v = 0.3; }, toss = to => { g.from = [g.x, g.y]; g.at = to; g.f = 0; };
  let reduced = false;
  s.act = () => { if (busy) return; busy = true; a.hop(7); const rustle = i => () => { books[i].j.v_v = any([-1, 1]) * 75; };
    s.seq([0.12, () => toss(b)], [0.95, () => { up.to = 0; pop.to = 0; }], [1.25, rustle(2)], [1.5, rustle(1)], [1.75, rustle(0)], [2.05, rustle(1)], [2.3, rustle(2)], [2.5, () => { up.to = 1; pop.to = 1; turn('!'); b.glad = 1.4; }],
      [3.4, () => toss(a)], [4, () => { a.v_sq = -4; a.glad = 2; a.hop(13); }], [4.45, () => a.hop(8)], [6.1, () => { turn('?'); a.hop(4); busy = false; }]); };
  s.pre = (dt, p, nap) => { reduced = nap; b.x = b.tx = head()[0]; b.y = head()[1] + 8; g.f = Math.min(1, g.f + dt / 0.6); const q = over(g.at), f = g.f, o = g.from || q; g.x = o[0] + (q[0] - o[0]) * f; g.y = o[1] + (q[1] - o[1]) * f - 40 * f * (1 - f);
    a.eye = g.at === a && f === 1 ? { x: b.x, y: b.y } : up.to ? { x: g.x, y: g.y } : { x: 86, y: G - 14 }; b.eye = g.at === a && f === 1 ? { x: a.x, y: 66 } : { x: g.x, y: g.y }; b.step(dt, p); };
  s.under = (c, t, nap) => { const [x, y] = head();
    if (up.v > 0.05) { c.save(); c.beginPath(); c.rect(0, -40, 120, top + 40); c.clip(); const m = [86 - (x - 86), (y + top) / 2 + 3]; curve(c, [86, top + 10], m, [x, y], R, 17);
      [9, 14, 19].forEach(d => { const yy = y + d; curve(c, [x - 5, yy], [x, yy + 2.5], [x + 5, yy], K, 1.3); });
      face(c, x, y - 0.5, 2.9, b, nap); [-1, 1].forEach(i => ring(c, x + i * 4.3, y - 0.5, 4.1, K, 1.4)); c.restore(); }
    let y0 = G; books.forEach(k => { const l = k.x + k.j.v - k.w / 2; y0 -= k.h; c.fillStyle = k.c; c.fillRect(l, y0, k.w, k.h - 0.6); c.fillStyle = W; c.fillRect(l + 6, y0 + 2, k.w - 6, k.h - 4.6); line(c, [[l + 9, y0 + k.h / 2 - 0.3], [l + k.w - 3, y0 + k.h / 2 - 0.3]], DIM, 1); }); };
  s.over = (c, t, nap) => { const held = g.at === a && g.f === 1, w = nap || !held || g.ch === '!' ? 0 : Math.sin(t * 7) * 0.16; if (held) a.arm(c, 1, [g.x + 2, g.y + 11]); if (pop.v < 0.05) return;
    c.save(); c.beginPath(); c.rect(-20, -40, 160, g.at === b ? top + 40 : 140); c.clip(); c.translate(g.x, g.y + 9); c.rotate(w + (g.f < 1 ? Math.sin(g.f * Math.PI) * 0.5 * (g.at === b ? 1 : -1) : 0)); c.scale(pop.v, pop.v); say(c, g.ch, 0, 0, 25, R); c.restore(); };
}, 0);

// Drafts: a crew in hard hats builds the page out of its title, lines and figure, nails everything straight, and then the foreman has second thoughts, crumples it up and kicks it into the bin.
// With robots (a draft written with AI), an arm on treads does the lifting, with one of the crew driving, and a drone welds. They stand on the box at the top of a draft (240 wide).
const drafting = (s, bots) => {
  s.own = true; s.auto = null; const PX = 122, SLOT = [[PX, 29, 36, 7, R], [PX, 39.5, 52, 4, K], [PX, 47, 52, 4, K], [PX, 54.5, 52, 4, K], [PX, 66.5, 52, 12, B]], TOP = 20, TALL = 57, HOME = bots ? 72 : 76;
  const hats = [], hat = o => { const v = s.val(0, 120, 9), f = (c, k) => { c.save(); c.translate(0, -k.h + (k.shape === 'rect' ? 0.6 : 3.4) - Math.max(0, v.v)); c.beginPath(); c.ellipse(0, 0, k.w * 0.4, 6.4, 0, Math.PI, TAU); c.closePath(); c.fillStyle = o; c.fill(); c.strokeStyle = K; c.lineWidth = 1.3; c.stroke(); line(c, [[-k.w * 0.54, 0], [k.w * 0.54, 0]], K, 2.2); c.restore(); }; hats.push(v); return f; };
  const a = s.add(bots ? { x: HOME, y: 52, w: 16, h: 15, c: R, deco: hat(Y), eyeAt: 0.45 } : { x: HOME, y: G, w: 23, h: 22, c: R, deco: hat(Y), eyeAt: 0.5 }), n = s.add({ x: 167, y: SLOT[2][1] + 12, w: 18, h: 18, c: B, shape: 'half', deco: hat(Y), eyeAt: 0.42 }), f = s.add({ x: 200, y: G, w: 21, h: 26, c: Y, shape: 'rect', deco: hat(W), eyeAt: 0.68 });
  const arm = { x: 92, y: 24, to: [92, 24], grip: 0 }, fly = { x: 200, y: 20, to: null }, ball = { f: 0, x: PX, y: 70, on: false, spin: 0 }, st = { page: 1, pile: 0, swing: 0, roll: 0, binned: 1, at: null, no: 0 }; let L = [], i = 2, still = true;
  const stock = k => { let y = G - 1; L = SLOT.map(([x, sy, w, h, c]) => ({ w, h, c, x: 29, y: 0, rot: 0, st: 'pile' })); L.slice().reverse().forEach(b => { b.y = y - b.h / 2; y -= b.h + 1; }); for (let j = 0; j < k; j++) Object.assign(L[j], { x: SLOT[j][0], y: SLOT[j][1], st: 'set' }); }; stock(2); L[2].st = 'held';
  const toward = (v, to, d) => v + clamp(to - v, -d, d), near = (k, x) => () => Math.abs(k.x - x) < 2 && !k.air, there = () => Math.hypot(arm.x - arm.to[0], arm.y - arm.to[1]) < 0.6;
  function* script() { // yields seconds to wait, or something to wait for
    for (;;) {
      for (; i < SLOT.length; i++) { const b = L[i], [x, y] = SLOT[i], perch = Math.min(G, y + 12); if (n.y !== perch) n.jumpTo(167, perch, 5);
        if (bots) { if (b.st === 'pile') { arm.to = [b.x, b.y - b.h / 2]; yield there; yield 0.12; b.st = 'held'; arm.to = [64, 13]; yield there; } arm.to = [x, y - b.h / 2]; yield there; b.st = 'set'; a.glad = 0.8; }
        else { if (b.st === 'pile') { a.tx = 38; yield near(a, 38); a.v_sq = -5; b.st = 'held'; yield 0.2; a.tx = HOME; yield near(a, HOME); } else yield 0.5; a.hop(8); yield 0.07; Object.assign(b, { st: 'toss', f: 0, x0: b.x, y0: b.y }); yield () => b.st === 'set'; }
        b.rot = any([-1, 1]) * rnd(0.09, 0.13); st.at = b; if (bots) { arm.to = [62, 21]; const q = [x - b.w / 2 + 8, y - b.h / 2]; fly.to = [q[0] + 1, q[1] - 12]; fly.spot = q; } yield bots ? 0.45 : 0.2;
        for (let j = 0; j < 3; j++) { st.swing = 1; yield 0.3; st.swing = 0; yield 0.07; b.rot *= j === 2 ? 0 : 0.5; n.v_sq = -1; f.v_sq = -0.8; yield 0.1; } st.at = null; fly.to = null; n.glad = 0.8; }
      [a, n, f].forEach(k => { k.glad = 1.3; k.hop(k === f ? 14 : 8); }); yield 1.7; // done! or is it?
      st.no = 1; yield 1.1; st.no = 0; n.jumpTo(180, G, 4); f.tx = 104; yield near(f, 104); f.hop(12); yield 0.25; ball.on = true; Object.assign(ball, { f: 0, x: PX, y: 70, spin: 0 }); st.page = 0; yield () => ball.f === 1; yield 0.25;
      f.v_sq = -5; f.hop(5); ball.go = 0; yield () => !ball.on; st.binned = st.binned % 4 + 1; f.tx = 200; stock(0); st.pile = 1; st.roll = 1; i = 0; yield () => st.page === 1 && st.pile === 0; }
  }
  let job = script(), wait = 0.8;
  s.act = p => { if (!p) return; hats.forEach(h => { h.v_v = rnd(120, 190); }); s.cr.forEach(k => { if (!k.air) k.hop(rnd(5, 9)); k.glad = 1; }); };
  s.pre = (dt, p, nap) => {
    if (nap) { if (!still) return; } else { still = false; if (typeof wait === 'number' ? (wait -= dt) <= 0 : wait()) wait = job.next().value; }
    if (st.roll) { st.page = toward(st.page, 1, dt / 0.8); st.pile = toward(st.pile, 0, dt / 1.1); if (st.page === 1 && !st.pile) st.roll = 0; }
    const v = 105 * dt, d = Math.hypot(arm.to[0] - arm.x, arm.to[1] - arm.y); if (d > 0) { const q = Math.min(1, v / d); arm.x += (arm.to[0] - arm.x) * q; arm.y += (arm.to[1] - arm.y) * q; }
    const go = fly.to || [204, 20]; spring(fly, 'x', go[0], dt, 60, 13); spring(fly, 'y', go[1], dt, 60, 13);
    L.forEach(b => { if (b.st === 'held') { if (bots) { b.x = arm.x; b.y = arm.y + b.h / 2; } else { const q = Math.min(1, dt * 16); b.x += (a.x - b.x) * q; b.y += (topOf(a) - 6 - b.h / 2 - b.y) * q; } }
      if (b.st === 'toss') { const [x, y] = SLOT[i]; b.f = Math.min(1, b.f + dt / 0.55); b.x = b.x0 + (x - b.x0) * b.f; b.y = b.y0 + (y - b.y0) * b.f - 72 * b.f * (1 - b.f); b.rot = b.f * TAU; if (b.f === 1) { b.st = 'set'; b.rot = 0; } } });
    if (ball.on) { if (ball.go === undefined) ball.f = Math.min(1, ball.f + dt / 0.45); else { ball.go = Math.min(1, ball.go + dt / 0.75); const g = ball.go; ball.x = PX + (225 - PX) * g; ball.y = 70 - 5 * g - 190 * g * (1 - g); ball.spin = g * 9; if (g === 1) { ball.on = false; delete ball.go; } } }
    const work = L[Math.min(i, 4)]; a.eye = ball.on ? ball : work; n.eye = ball.on ? ball : work; f.eye = ball.on ? ball : st.no ? { x: f.x + Math.sin(s.t * 13) * 30, y: 66 } : p || { x: PX, y: 45 }; f.rot = st.no ? Math.sin(s.t * 13) * 0.09 : 0;
  };
  const bar = (c, b, dy = 0) => { c.save(); c.translate(b.x, b.y + dy); c.rotate(b.rot); c.fillStyle = b.c; c.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); if (b.c === B) { poly(c, [[-20, b.h / 2 - 2], [-9, -b.h / 2 + 2.5], [2, b.h / 2 - 2]], Y); disc(c, 14, 0, 3.4, W); } c.restore(); };
  const wad = (c, x, y, r, spin) => { c.save(); c.translate(x, y); c.rotate(spin); poly(c, [1, 0.8, 1.05, 0.85, 1, 0.78, 1.05, 0.88].map((q, j) => [Math.cos(j / 8 * TAU) * r * q, Math.sin(j / 8 * TAU) * r * q]), W, K, 1.6); line(c, [[-r * 0.4, -r * 0.3], [r * 0.1, 0], [-r * 0.1, r * 0.45]], K, 1.1); line(c, [[r * 0.1, 0], [r * 0.5, -r * 0.3]], K, 1.1); c.restore(); };
  const bolt = (c, x, y, w, h, r = 2) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fillStyle = W; c.fill(); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); };
  const screen = (c, x, y, w, h, look, nap) => { c.fillStyle = K; c.fillRect(x - w / 2, y - h / 2, w, h); const on = nap || Math.sin(s.t * 1.7) > -0.96, dx = clamp((look[0] - x) / 30, -1, 1) * w * 0.1, dy = clamp((look[1] - y) / 30, -1, 1) * h * 0.14; [-1, 1].forEach(q => { c.fillStyle = Y; c.fillRect(x + q * w * 0.23 + dx - w * 0.09, y + dy - (on ? h * 0.22 : 0.5), w * 0.18, on ? h * 0.44 : 1); }); };
  s.under = (c, t, nap) => {
    if (st.pile > 0) { const y = -92 * st.pile; line(c, [[29, -10], [29, y + 38]], K, 1.6); line(c, [[6, y + 50], [29, y + 38], [52, y + 50]], K, 1.6); }
    L.forEach(b => { if (b.st === 'pile') bar(c, b, -92 * st.pile); });
    [[89, 80], [155, 80]].forEach(([x, y]) => line(c, [[x, y], [x, 15]], K, 2.5)); // the frame, with a roll of paper on top
    if (st.page > 0) { c.fillStyle = W; c.fillRect(92, TOP - 2, 60, TALL * st.page + 2); c.strokeStyle = K; c.lineWidth = 1.6; c.strokeRect(92, TOP - 2, 60, TALL * st.page + 2); }
    c.fillStyle = DIM; c.fillRect(91, 13, 62, 8); c.strokeStyle = K; c.lineWidth = 1.8; c.strokeRect(91, 13, 62, 8); const r = (st.page * 24) % 8; if (st.roll) line(c, [[92, 13 + r], [152, 13 + r]], K, 1);
    [160, 174].forEach(x => line(c, [[x, G], [x, 27]], K, 2)); for (let y = 34; y < G; y += 9) line(c, [[160, y], [174, y]], K, 2);
    if (ball.on && ball.go === undefined) { const q = ball.f; if (q < 0.75) { c.save(); c.translate(PX, 70 - 21 * (1 - q)); c.rotate(Math.sin(q * 20) * 0.12); c.scale(1 - q * 0.75, 1 - q * 0.75); poly(c, [[-30, -29], [-6 * q, -29 + 16 * q], [30, -29], [30 - 14 * q, 0], [30, 28], [4 * q, 28 - 14 * q], [-30, 28], [-30 + 14 * q, 0]], W, K, 1.8); c.translate(-PX, -49); L.forEach(b => bar(c, b)); c.restore(); } else wad(c, PX, 70, 9, 0); }
    else if (st.page > 0) L.forEach(b => { if (b.st === 'set') bar(c, b); });
    for (let j = 0; j < Math.min(3, st.binned); j++) wad(c, [221, 230, 226][j], [63, 63, 57][j], 5.5, j * 2);
    if (ball.on && ball.go !== undefined) wad(c, ball.x, ball.y, 9 - 3 * ball.go, ball.spin);
    poly(c, [[215, 63], [236, 63], [233, G - 1], [218, G - 1]], R, K, 1.8); [221, 225.5, 230].forEach(x => line(c, [[x, 67], [225.5 + (x - 225.5) * 0.8, G - 4]], K, 1.2));
    if (bots) { // the arm on treads
      const x = HOME, busy = !nap && !there(), j = busy ? Math.sin(t * 40) * 0.4 : 0; c.fillStyle = K; c.beginPath(); c.roundRect ? c.roundRect(x - 17, G - 9, 34, 9, 4.5) : c.rect(x - 17, G - 9, 34, 9); c.fill(); [-11, 0, 11].forEach(q => disc(c, x + q, G - 4.5, 2.2, DIM)); bolt(c, x - 14, 52 + j, 28, 19); screen(c, x - 2, 61 + j, 17, 10, [arm.x, arm.y], nap);
      const P = [x + 11, 57], dx = arm.x - P[0], dy = arm.y - P[1], m = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, 900 - m * m / 4)) * Math.abs(dx) / m, sg = dx >= 0 ? 1 : -1, E = [P[0] + dx / 2 + sg * dy / m * h, P[1] + dy / 2 - sg * dx / m * h];
      [[K, 7], [W, 3.4]].forEach(([col, w]) => line(c, [P, E, [arm.x, arm.y - 4]], col, w)); [P, E].forEach(q => { disc(c, q[0], q[1], 3.8, K); disc(c, q[0], q[1], 1.7, R); }); const g = L.some(b => b.st === 'held') ? 4 : 7; line(c, [[arm.x - g, arm.y + 1], [arm.x - g, arm.y - 4], [arm.x + g, arm.y - 4], [arm.x + g, arm.y + 1]], K, 2.4);
    }
    s.cr.forEach(k => { if (k !== f) k.draw(c, t, nap); });
    L.forEach(b => { if (b.st === 'held' || b.st === 'toss') bar(c, b); });
    if (!bots) L.forEach(b => { if (b.st === 'held') [-1, 1].forEach(q => a.arm(c, q, [a.x + q * 13, b.y + b.h / 2])); });
    { const y = n.y - n.z - n.lift - 7, hx = n.x - 9, an = st.at ? (st.swing ? -1.25 : 0.12) : -0.9; st.an = nap || st.an === undefined ? an : st.an + (an - st.an) * 0.4; const ex = hx - Math.cos(st.an) * 10, ey = y + Math.sin(st.an) * 10, px = Math.sin(st.an), py = Math.cos(st.an); line(c, [[hx + 2, y], [ex, ey]], K, 2.2); line(c, [[ex - px * 3.4, ey - py * 3.4], [ex + px * 3.4, ey + py * 3.4]], K, 5); }
    f.draw(c, t, nap);
    { const x = f.x - 11, y = f.y - f.z - f.lift - 5; c.save(); c.translate(x, y); c.rotate(-0.12 + f.rot); c.fillStyle = B; c.fillRect(-7, -6, 14, 12); c.strokeStyle = K; c.lineWidth = 1.3; c.strokeRect(-7, -6, 14, 12); line(c, [[-4, -2.5], [1, -2.5]], W, 1.3); line(c, [[-4, 0.5], [4, 0.5]], W, 1); line(c, [[-4, 3], [4, 3]], W, 1); c.restore(); }
    if (bots) { // the drone
      const x = fly.x, y = fly.y + (nap ? 0 : Math.sin(t * 3.1) * 1.4), w = nap ? 9 : 9 * Math.abs(Math.cos(t * 31)); line(c, [[x, y - 5], [x, y - 9]], K, 1.8); line(c, [[x - w, y - 9.5], [x + w, y - 9.5]], K, 2); bolt(c, x - 8.5, y - 5, 17, 11, 4); screen(c, x, y + 0.5, 11, 6, fly.to || [PX, 45], nap);
      if (fly.to) { const q = fly.spot; const on = Math.hypot(x - fly.to[0], fly.y - fly.to[1]) < 5; line(c, [[x, y + 6.5], on ? [q[0], q[1] - 1] : [x, y + 10]], K, 2); if (!nap && on) for (let j = 0; j < 6; j++) { const g = rnd(0, TAU), r = rnd(4, 9); line(c, [[q[0] + Math.cos(g) * 2, q[1] + Math.sin(g) * 2], [q[0] + Math.cos(g) * r, q[1] + Math.sin(g) * r]], j % 2 ? R : Y, 1.6); } }
      else line(c, [[x, y + 6.5], [x, y + 10]], K, 2);
    }
  };
};
mini('drafting', s => drafting(s, false)); mini('draftbots', s => drafting(s, true));

// ---------- acts made for one or two papers ----------
mini('measure', s => { // same word, different units
  const k = s.add({ x: 17, y: G, w: 25, h: 26, c: R }), w = s.add({ x: 76, y: 60, w: 74, h: 24, c: B, shape: 'rect', legs: false }), X0 = 39, UNIT = [[74], [30, 44], [24.7, 24.7, 24.6], [12.4, 12.3, 12.3, 12.4, 12.3, 12.3]], st = { l: 0 }; let u = 1, to = 0, busy = false; s.auto = [3.4, 4.6];
  s.act = () => { if (busy) return; busy = true; u = (u + 1 + Math.floor(rnd(0, 3))) % 4; to = 74; k.hop(6); s.after(0.9, () => { k.glad = 1; w.hop(4); }); s.after(2.5, () => { to = 0; }); s.after(2.75, () => { k.v_sq = -7; k.hop(9); busy = false; }); };
  s.pre = dt => { st.l += clamp(to - st.l, -420 * dt, 120 * dt); k.eye = { x: X0 + st.l, y: 66 }; };
  s.over = c => { c.fillStyle = Y; c.fillRect(30, 64, X0 - 30 + st.l, 10); let x = X0; line(c, [[X0, 64], [X0, 74]], K, 1.8); UNIT[u].forEach(d => { x += d; if (x <= X0 + st.l + 0.5) { line(c, [[x, 64], [x, 74]], K, 1.8); line(c, [[x, 37], [x, 59]], PAPER, x > 112 ? 0.01 : 1.8); } }); line(c, [[X0 + st.l, 62], [X0 + st.l, 77]], K, 2.6); c.fillStyle = K; c.fillRect(24, 60, 13, 16); disc(c, 30.5, 68, 4, Y); };
});
mini('bestfirst', s => { // always serve the best one next
  const cr = [0, 1, 2, 3].map(i => s.add({ x: 58 + i * 17, y: G, w: 15, h: 16, c: FOUR[i], shape: 'rect' })); let q = cr.slice(); const deal = () => { q = cr.slice(); cr.forEach((c, i) => { c.th = rnd(13, 44); c.tx = 58 + i * 17; }); }; deal(); s.auto = [1.3, 2]; s.under = c => { c.fillStyle = Y; c.fillRect(8, G - 7, 28, 7); };
  s.act = () => { if (q.length === 1) { deal(); cr.forEach(c => { if (c.y !== G) c.jumpTo(c.tx, G, 10); }); return; } cr.forEach(c => { if (c.y !== G) c.size(0); }); const k = q.reduce((a, b) => a.th > b.th ? a : b); q = q.filter(c => c !== k); k.jumpTo(22, G - 7, 18); k.glad = 1; s.after(1.1, () => { if (k.y !== G) { k.y = G; k.tw = 15; k.th = 0; k.x = k.tx = 130; } }); };
});
mini('prune', s => { // learning which branches to cut
  const k = s.add({ x: 22, y: G, w: 24, h: 24, c: R, shape: 'half' }), L = [[60, 26], [84, 20], [106, 34]].map((q, i) => ({ x: q[0], y: q[1], g: 1, f: 0, c: [B, Y, B][i] })); let snip = 0, cut = 2; s.auto = [2.6, 4.2];
  s.act = () => { cut = Math.floor(rnd(0, 3)); k.tx = L[cut].x - 22; s.after(0.8, () => { k.hop(16); snip = 1; s.after(0.2, () => { L[cut].f = 0.01; k.glad = 1; }); }); s.after(2, () => { k.tx = 22; }); };
  s.pre = dt => { snip = Math.max(0, snip - dt * 2.5); L.forEach(l => { if (l.f) { l.f += dt; if (l.f > 1.3) { l.f = 0; l.g = 0; } } else l.g = Math.min(1, l.g + dt * 0.9); }); };
  s.under = c => { line(c, [[84, G], [84, 52]], K, 4); L.forEach(l => { const x = 84 + (l.x - 84) * l.g, y = 52 + (l.y - 52) * l.g, d = l.f ? 500 * l.f * l.f : 0; if (!l.f) line(c, [[84, 52], [x, y]], K, 3); disc(c, x, Math.min(G - 6, y + d), 8 * l.g, l.c); }); };
  s.over = c => { const x = k.x + 12, y = k.y - k.z - 25, o = 0.25 + 0.5 * Math.abs(Math.sin(snip * 6)); [-1, 1].forEach(i => { line(c, [[x, y], [x + 13 * Math.cos(-0.9 + i * o), y + 13 * Math.sin(-0.9 + i * o)]], K, 2.6); ring(c, x - 4 + i * 3, y + 5 + i * 1.5, 3, K, 2); }); };
});
mini('waiter', s => { // go faster, drop more
  const k = s.add({ x: 56, y: G, w: 28, h: 26, c: B, run: true }); let v = 1, o = 0, n = 5, D = []; s.floor = 0; s.auto = [2.8, 4.4]; s.act = () => { v = 2.8; k.tx = 72; [0.4, 0.75, 1.1].forEach(t => s.after(t, () => { if (n > 1) { n--; D.push({ x: k.x, y: 24, v: -60 }); } })); s.after(1.5, () => { v = 0.7; k.tx = 56; }); s.after(3, () => { n = 5; v = 1; k.glad = 0.7; }); };
  s.pre = (dt, p, nap) => { if (!nap) o += dt * 80 * v; D.forEach(d => { d.v += 500 * dt; d.y += d.v * dt; d.x -= 70 * dt; }); D = D.filter(d => d.y < 96); };
  s.over = (c, t) => { for (let i = 0; i < 5; i++) { const x = ((i * 26 - o) % 130 + 130) % 130 - 6; line(c, [[Math.max(2, x), G], [clamp(x + 14, 2, 118), G]], K, 2); } const P = (x, y) => { c.beginPath(); c.ellipse(x, y, 13, 2.6, 0, 0, TAU); c.fillStyle = W; c.fill(); c.strokeStyle = K; c.lineWidth = 1.5; c.stroke(); }; for (let i = 0; i < n; i++) P(k.x + Math.sin(t * 9 * v + i * 0.6) * i * 0.5 * v, k.y - k.lift - k.h - 4 - i * 4.5); D.forEach(d => P(d.x, d.y)); };
});
mini('dot', s => { // Earley's dot moves through the rule
  const X = [22, 60, 98], cr = X.map((x, i) => s.add({ x, y: G, w: 23, h: 23, c: COL[i], shape: ['rect', 'circ', 'tri'][i] })), D = [4, 41, 79, 116], d = s.add({ x: 6, y: G, w: 11, h: 11, c: K, legs: false }); let i = 0; cr.forEach(c => { c.sleep = true; }); s.auto = [0.9, 1.5];
  s.act = () => { if (i === 3) { i = 0; cr.forEach(c => { c.sleep = true; }); d.jumpTo(6, G, 44); return; } const c = cr[i++]; d.jumpTo(clamp(D[i], 6, 114), G, 40); s.after(0.35, () => { c.sleep = false; c.glad = 0.7; c.hop(4); if (i === 3) s.after(0.4, () => cr.forEach(q => { q.glad = 0.9; q.hop(9); })); }); };
});
mini('slide', s => { // down the sigmoid
  const y = x => 27 + 47 / (1 + Math.exp(-(x - 60) / 9)), k = s.add({ x: 12, y: y(12), w: 22, h: 22, c: R, legs: false }), st = { x: 12, v: 0, on: false }; s.floor = 0; s.auto = [2.6, 4]; s.act = () => { if (st.on) return; if (st.x > 60) { st.x = 12; k.jumpTo(12, y(12), 4); k.x = 12; } st.on = true; st.v = 12; };
  s.pre = dt => { if (!st.on) return; st.v += (y(st.x + 1) - y(st.x)) * 260 * dt - (st.x > 84 ? st.v * 3.2 * dt : 0); st.x += st.v * dt; if (st.x > 106 || st.v < 3) { st.on = false; st.x = Math.min(st.x, 106); } k.x = k.tx = st.x; k.y = y(st.x); k.glad = st.x > 40 ? 0.5 : 0; k.rot = Math.atan(y(st.x + 1) - y(st.x - 1)) * 0.45; };
  s.under = c => { const P = []; for (let x = 2; x <= 118; x += 3) P.push([x, y(x) + 1.5]); line(c, P, K, 2.4); line(c, [[8, y(8)], [8, 82]], K, 2); };
});
mini('wait', s => { // sleep through the ones you can skip
  const k = s.add({ x: 22, y: G, w: 32, h: 32, c: B, shape: 'half', sleep: true }), P = []; let gap = 0, left = 4; s.auto = null; s.act = () => { left = 0; };
  s.pre = (dt, p, nap) => { if (nap) return; gap -= dt; if (gap < 0) { gap = 0.62; left--; const u = new Crit({ x: 128, y: G, w: 14, h: 14, c: left < 0 ? Y : DIM, shape: any(['circ', 'rect']), run: true }); u.gold = left < 0; if (u.gold) left = 3 + Math.floor(rnd(0, 5)); P.push(u); }
    P.forEach(u => { if (u.got) return; u.x -= 38 * dt; u.tx = u.x; u.step(dt, null); if (u.gold && u.x < 62 && k.sleep) { k.sleep = false; k.hop(14); } if (u.gold && u.x < 42) { u.got = true; k.glad = 1.3; k.v_sq = -3; s.after(1.5, () => { k.sleep = true; }); } }); for (let i = P.length; i--;) if (P[i].got || P[i].x < 24) P.splice(i, 1); };
  s.under = (c, t, nap) => { c.save(); c.beginPath(); c.rect(36, 0, 82, 90); c.clip(); P.forEach(u => u.draw(c, t, nap)); c.restore(); }; s.over = (c, t) => { if (k.sleep) [0, 1].forEach(i => { const u = (t * 0.5 + i * 0.5) % 1, x = 38 + u * 9, y = 40 - u * 22, z = 3 + u * 3; line(c, [[x, y], [x + z, y], [x, y + z], [x + z, y + z]], K, 1.5); }); };
});
mini('restart', s => { // gone too long? start over
  const k = s.add({ x: 16, y: G, w: 24, h: 24, c: R }); let v = 26, goal = 74; s.auto = null; const back = () => { k.x = Math.min(k.x, 112); k.jumpTo(16, G, 40); v = rnd(16, 58); goal = 0; k.onland = () => { goal = 1; }; }; s.act = back; goal = 1;
  s.pre = (dt, p, nap) => { if (nap || !goal) return; k.tx = k.x + v * 0.17; if (k.x > 96) { if (v > 40) { if (goal === 1) { goal = 2; k.glad = 1.3; k.hop(14); s.after(1.2, back); } k.tx = k.x; } } s.clock = (s.clock || 0) + dt; if (goal === 1 && s.clock > 2.1) { s.clock = 0; back(); } if (k.air) s.clock = 0; };
  s.under = c => { line(c, [[106, G], [106, 38]], K, 2.4); poly(c, [[106, 38], [90, 45], [106, 52]], Y); const u = clamp((s.clock || 0) / 2.1, 0, 1); ring(c, 60, 20, 11, K, 2); c.beginPath(); c.moveTo(60, 20); c.arc(60, 20, 9.5, -Math.PI / 2, -Math.PI / 2 + TAU * u); c.closePath(); c.fillStyle = u > 0.8 ? R : B; c.fill(); };
});
mini('rankone', s => { // a column times a row nudges the whole matrix
  const u = s.add({ x: 14, y: 82, w: 17, h: 52, c: R, shape: 'rect', legs: false, eyeAt: 0.8 }), v = s.add({ x: 71, y: 20, w: 76, h: 15, c: B, shape: 'rect', legs: false }), M = Array.from({ length: 12 }, () => ({ z: 1 })); s.floor = 0; s.auto = [2, 3.4];
  s.act = () => { u.v_sq = -5; v.v_sq = -5; u.glad = v.glad = 0.9; M.forEach((m, i) => s.after(0.12 + 0.07 * (i % 4 + Math.floor(i / 4)), () => { m.v_z = 8; })); }; s.pre = dt => M.forEach(m => spring(m, 'z', 1, dt, 190, 9));
  s.under = c => M.forEach((m, i) => { const x = 42 + (i % 4) * 19.4, y = 38 + Math.floor(i / 4) * 18, z = 15 * clamp(m.z, 0.5, 1.4); c.fillStyle = m.z > 1.06 ? K : Y; c.fillRect(x - z / 2, y - z / 2, z, z); });
});
mini('pushdown', s => { // push, push, pop
  const S = []; let up = true, n = 0; s.auto = [0.8, 1.3]; s.act = () => { if (S.length >= 4) up = false; if (!S.length) up = true; if (up) { const u = new Crit({ x: 60, y: G - S.length * 17, w: 30, h: 17, c: FOUR[n++ % 4], shape: 'rect', legs: false, z: 60, air: true }); S.push(u); } else { const u = S.pop(); u.glad = 1; u.jumpTo(104, G, 16); u.onland = () => u.size(0); s.gone = (s.gone || []).filter(g => g.w > 2).concat(u); } s.cr = S.concat(s.gone || []); };
  for (let i = 0; i < 2; i++) s.act(); s.under = c => { line(c, [[41, 14], [41, G], [79, G], [79, 14]], K, 2.4); };
});
mini('failure', s => { // no arc here? fall back and try again
  const pads = [[22, 74], [60, 52], [98, 30]], k = s.add({ x: 22, y: 74, w: 21, h: 21, c: R }); let i = 0, busy = false; s.floor = 0; s.auto = [1.3, 2.2];
  s.act = () => { if (busy) return; if (i === 2) { i = 0; k.jumpTo(22, 74, 6); return; } if (Math.random() < 0.45) { busy = true; k.jumpTo((pads[i][0] + pads[i + 1][0]) / 2 + 6, 84, 34); k.onland = () => { i = 0; k.jumpTo(22, 74, 24); k.onland = () => { busy = false; }; }; } else { i++; k.jumpTo(pads[i][0], pads[i][1], 12); if (i === 2) k.glad = 1.2; } };
  s.under = (c, t, nap) => { pads.forEach((p, j) => { c.beginPath(); c.ellipse(p[0], p[1] + 2, 15, 5, 0, 0, TAU); c.fillStyle = [B, Y, K][j]; c.fill(); }); c.setLineDash([3, 4]); curve(c, [92, 40], [76, 86], [38, 80], K, 1.6); c.setLineDash([]); poly(c, [[34, 78], [43, 76], [41, 85]], K); };
});
mini('adjoin', s => { // a tree squeezes into the middle of another tree
  const st = { g: 0 }; let open = false; const w = s.add({ x: 104, y: G, w: 24, h: 14, c: Y, shape: 'rect', lf: 3 }), t0 = new Crit({ c: R }); s.auto = [2, 3.2]; s.act = () => { open = !open; if (open) { w.jumpTo(52, G - 30, 24); w.tw = 42; w.glad = 1; } else { w.jumpTo(104, G, 20); w.tw = 24; } }; s.pre = (dt, p) => { spring(st, 'g', open ? 18 : 0, dt, 80, 9); t0.x = 52; t0.y = 40 - st.g; t0.glad = open ? 0.2 : 0; t0.step(dt, p); };
  s.under = c => { poly(c, [[37, 50], [67, 50], [82, 78], [22, 78]], B); poly(c, [[52, 20 - st.g + 0], [67.5, 49 - st.g], [36.5, 49 - st.g]].map(q => [q[0], q[1]]), R); face(c, 52, 41 - st.g, 2.8, t0, nap); };
});
mini('merge', s => { // byte-pair encoding: the closest pair becomes one
  let cr = []; const lay = () => { let x = 60 - cr.reduce((a, c) => a + c.n * 17, 0) / 2; cr.forEach(c => { c.tx = x + c.n * 8.5; c.tw = c.n * 17 - 3; x += c.n * 17; }); s.cr = cr; }; const fresh = () => { cr = [R, B, Y, R, B, Y].map((c, i) => { const u = new Crit({ x: 17 + i * 17, y: G, w: 14, h: 22, c, shape: 'rect', z: 40 + i * 9, air: true }); u.n = 1; return u; }); lay(); }; fresh(); s.auto = [1.2, 1.9];
  s.act = () => { if (cr.length === 1) { fresh(); return; } const i = Math.floor(rnd(0, cr.length - 1)), a = cr[i], b = cr[i + 1]; a.tx += 5; b.tx -= 5; a.hop(8); b.hop(8); s.after(0.22, () => { if (!cr.includes(a) || !cr.includes(b)) return; a.x = (a.x * a.n + b.x * b.n) / (a.n + b.n); a.w += b.w; a.n += b.n; a.glad = 0.9; a.v_sq = -4; cr.splice(i + 1, 1); lay(); }); };
});

// ---------- scenes for topics that had none ----------
mini('growth', s => { // d(xy): the corner is too small to matter
  const g = s.val(8, 40, 8), k = s.add({ x: 100, y: G, w: 28, h: 27, c: R, shape: 'nabla', deco: nablaInk }), b = s.add({ x: 40, y: 20, w: 20, h: 15, c: B, shape: 'half', legs: false }), y = new Crit({ c: Y }); s.auto = [1.7, 2.8]; s.act = () => { g.to = g.to > 9 ? rnd(3, 6) : rnd(12, 16); [k, b].forEach(c => c.hop(5)); y.glad = 0.6; }; s.pre = (dt, p) => { k.tx = 72 + g.v + 16; b.y = 36 - g.v - 1; y.x = 45; y.y = 60; y.step(dt, p); };
  s.under = (c, t, nap) => { const d = g.v; c.fillStyle = Y; c.fillRect(14, 36, 54, 43); c.fillStyle = R; c.fillRect(69.5, 36, d, 43); c.fillStyle = B; c.fillRect(14, 34.5 - d, 54, d); c.fillStyle = K; c.fillRect(69.5, 34.5 - d, d, d); face(c, 41, 58, 5, y, nap); };
});
mini('treebeam', s => { // grow every branch, keep the best two
  const X = [12, 44, 76, 108]; let L = [[{ y: 50, k: 1, p: 0 }]]; const cr = []; s.floor = 0; s.auto = [1.1, 1.6]; const show = (x, q, c) => { const u = s.add({ x, y: q.y + 8, w: 4, h: 4, tw: 17, th: 17, c, legs: false }); q.u = u; }; show(X[0], L[0][0], K);
  s.act = () => { if (L.length === 4) { s.cr = []; L = [[{ y: 50, k: 1, p: 0 }]]; show(X[0], L[0][0], K); return; } const n = L.length, P = L[n - 1].filter(q => q.k), N = [18, 40, 62, 84].slice(0, n === 1 ? 3 : 4).map((y, i) => ({ y: n === 1 ? 24 + i * 27 : y, p: n === 1 ? 0 : Math.floor(i / 2), v: Math.random() })); N.forEach(q => { q.from = P[q.p]; show(X[n], q, DIM); }); L.push(N); s.after(0.5, () => { const o = N.slice().sort((a, b) => b.v - a.v); N.forEach(q => { q.k = q === o[0] || q === o[1]; if (q.k) { q.u.c = q === o[0] ? R : B; q.u.hop(4).glad = 0.7; } else q.u.sleep = true; }); }); };
  s.under = c => L.forEach((N, i) => N.forEach(q => { if (q.from) line(c, [[X[i - 1], q.from.y], [X[i], q.y]], q.k ? K : DIM, q.k ? 2.6 : 1.8); }));
});
mini('verdict', s => { // which of the two do you like better?
  const a = s.add({ x: 24, y: G, w: 28, h: 28, c: R }), b = s.add({ x: 96, y: G, w: 28, h: 28, c: B, shape: 'rect' }), j = s.add({ x: 60, y: G, w: 22, h: 30, c: K, shape: 'half' }), h = { x: 60, u: 0 }; s.auto = [2.2, 3.4]; s.act = () => { const w = Math.random() < 0.6 ? a : b, l = w === a ? b : a; j.eye = { x: l.x, y: 60 }; s.after(0.5, () => { j.eye = { x: w.x, y: 60 }; }); s.after(1, () => { h.x = w.x; h.u = 1; w.glad = 1.4; w.hop(16); w.size(32); l.size(24); j.hop(5); }); };
  s.pre = dt => { h.u = Math.max(0, h.u - dt * 0.6); }; s.over = c => { if (!h.u) return; const x = h.x, y = 12 + h.u * 16; c.beginPath(); c.moveTo(x, y + 9); c.bezierCurveTo(x - 14, y - 1, x - 7, y - 11, x, y - 3); c.bezierCurveTo(x + 7, y - 11, x + 14, y - 1, x, y + 9); c.fillStyle = Y; c.fill(); c.strokeStyle = K; c.lineWidth = 1.6; c.stroke(); };
});

// Award winners (70 wide): one for the prize, one for the ribbon. Very pleased with themselves.
const proud = cup => s => {
  const k = s.add({ x: 35, y: s.H - 5, w: 27, h: 29, c: cup ? R : B, shape: 'half' }); let up = 0; const st = { u: 0 }; s.auto = [2.4, 4.6];
  s.act = () => { up = 1; k.tw = 34; k.th = 33; k.glad = 2; k.hop(7); s.after(2, () => { up = 0; k.tw = 27; k.th = 29; }); };
  s.pre = dt => { spring(st, 'u', up, dt, 120, 10); k.eye = { x: 48, y: -20 }; };
  const rays = (c, x, y, r) => { if (st.u > 0.3) for (let i = 0; i < 7; i++) { const q = Math.PI + i * Math.PI / 6, a = r + 1.5 * Math.sin(s.t * 9 + i), b = a + 5 * st.u; line(c, [[x + a * Math.cos(q), y + a * Math.sin(q)], [x + b * Math.cos(q), y + b * Math.sin(q)]], K, 1.6); } };
  k.deco = c => { if (cup) return; const y = -k.h * 0.2; poly(c, [[-5, y], [-7, y + 11], [-1, y + 8], [0, y]], R); poly(c, [[5, y], [7, y + 11], [1, y + 8], [0, y]], R); for (let i = 0; i < 8; i++) disc(c, 5 * Math.cos(i * TAU / 8 + s.t * 0.6 * st.u), y + 5 * Math.sin(i * TAU / 8 + s.t * 0.6 * st.u), 2.6, Y); disc(c, 0, y, 3, W); };
  s.over = c => {
    const top = k.y - k.z - k.lift - k.h, x = k.x;
    if (!cup) { [-1, 1].forEach(i => curve(c, [x + i * k.w * 0.48, top + k.h * 0.5], [x + i * (k.w * 0.5 + 9), top + k.h * 0.62], [x + i * k.w * 0.47, top + k.h * 0.82], K, 2.2)); rays(c, x, top + 8, 21); return; }
    const y = top - 3 - 5 * st.u; [-1, 1].forEach(i => curve(c, [x + i * k.w * 0.46, top + k.h * 0.55], [x + i * (k.w * 0.5 + 7), top + 4], [x + i * 6, y], K, 2.2));
    [-1, 1].forEach(i => { c.beginPath(); c.arc(x + i * 7, y - 12, 3.6, 0, TAU); c.strokeStyle = K; c.lineWidth = 1.7; c.stroke(); }); c.beginPath(); c.moveTo(x - 8, y - 17); c.lineTo(x + 8, y - 17); c.quadraticCurveTo(x + 7, y - 6, x + 1.8, y - 5); c.lineTo(x + 1.8, y - 2.5); c.lineTo(x + 6, y); c.lineTo(x - 6, y); c.lineTo(x - 1.8, y - 2.5); c.lineTo(x - 1.8, y - 5); c.quadraticCurveTo(x - 7, y - 6, x - 8, y - 17); c.closePath(); c.fillStyle = Y; c.fill(); c.strokeStyle = K; c.lineWidth = 1.5; c.stroke(); rays(c, x, y - 11, 13);
  };
};
ACTS.trophy = proud(true); ACTS.rosette = proud(false); ACTS.trophy.floor = ACTS.rosette.floor = 0;
// An oral has an orator (112 wide): up on a crate behind the lectern, with a small crowd hanging on every word.
ACTS.orator = s => {
  const F = s.H - 4, X = 30, k = s.add({ x: X, y: F - 10, w: 25, h: 25, c: R, shape: 'half', legs: false }), crowd = [64, 81, 98].map((x, i) => s.add({ x, y: F, w: 13, h: [12, 14, 11][i], c: [B, Y, K][i], shape: ['circ', 'half', 'rect'][i] })), arm = { u: 0 }; let up = 0, talk = 0; s.auto = [4, 5.5];
  s.act = () => { s.q = []; up = 1; talk = 2.4; k.th = 30; k.hop(4); crowd.forEach((q, i) => s.after(2.5 + i * 0.13, () => { q.glad = 1.5; q.hop(9); s.after(0.45, () => q.hop(6)); })); s.after(2.5, () => { up = 0; k.th = 25; k.glad = 1.6; }); };
  s.pre = (dt, p, nap) => { if (nap) return; spring(arm, 'u', up, dt, 130, 11); talk = Math.max(0, talk - dt); k.eye = { x: 82, y: F - 14 }; if (talk > 0) k.sq = 1 + 0.05 * Math.sin(s.t * 19); crowd.forEach(q => { q.eye = { x: X, y: F - 34 }; }); };
  s.under = c => { box(c, X, F, 30, 10, '#8a7a5c'); };
  s.over = c => {
    const top = k.y - k.z - k.h, w = up ? 4 * Math.sin(s.t * 7) : 0, u = arm.u; line(c, [[3, F], [109, F]], K, 2);
    curve(c, [X - 9, top + 14], [X - 21, top + 16 - 8 * u], [X - 15 - w * 0.6, top + 20 - 25 * u], K, 2.3); curve(c, [X + 9, top + 14], [X + 15, top + 18], [X + 17, F - 22], K, 2.3);
    poly(c, [[X + 7, F - 19], [X + 24, F - 25], [X + 25, F - 21], [X + 21, F - 19], [X + 21, F], [X + 11, F], [X + 11, F - 18]], K); curve(c, [X + 21, F - 23], [X + 23, F - 31], [X + 17, F - 33], K, 1.6); disc(c, X + 16.5, F - 33.5, 2.5, K);
    if (talk > 0) for (let i = 0; i < 3; i++) { const r = 5 + ((s.t * 16 + i * 7) % 21); c.save(); c.globalAlpha = clamp((26 - r) / 9, 0, 1); c.beginPath(); c.arc(X + 19, F - 35, r, -0.75, 0.3); c.strokeStyle = R; c.lineWidth = 2; c.stroke(); c.restore(); }
  };
};
// A spotlight has a spotlight (112 wide): it follows the star, who will not stand still, and who bows once it has caught up.
ACTS.spotlight = s => {
  const F = s.H - 4, k = s.add({ x: 62, y: F, w: 20, h: 20, c: B, shape: 'half' }), at = s.val(62, 26, 7.5), L = [56, 7], S = [24, 62, 91]; let i = 1; s.auto = [2.3, 3.2];
  s.act = () => { i = (i + 1 + (Math.random() < 0.5 ? 1 : 0)) % 3; k.glad = 0; k.jumpTo(S[i], F, 13); s.q = []; s.after(0.45, () => { at.to = S[i]; }); s.after(1.15, () => { k.glad = 1.3; k.v_sq = -5; k.arms = true; }); k.arms = false; };
  k.arms = true;
  s.under = c => { const a = Math.atan2(at.v - L[0], F - L[1]), n = [Math.cos(a), Math.sin(a)], p = [L[0] + 13 * Math.sin(a), L[1] + 13 * Math.cos(a)]; c.save(); c.globalAlpha = 0.5; poly(c, [[p[0] - 5 * n[0], p[1] + 5 * n[1]], [p[0] + 5 * n[0], p[1] - 5 * n[1]], [at.v + 17, F], [at.v - 17, F]], Y); c.restore(); c.beginPath(); c.ellipse(at.v, F, 17, 3.4, 0, 0, TAU); c.fillStyle = Y; c.fill(); line(c, [[3, F], [109, F]], K, 2);
    line(c, [[30, 1.5], [82, 1.5]], K, 2.4); line(c, [[L[0], 1], [L[0], L[1]]], K, 2.4); c.save(); c.translate(L[0], L[1]); c.rotate(-a); poly(c, [[-4, -2], [4, -2], [7, 12], [-7, 12]], K); line(c, [[-6, 12.5], [6, 12.5]], Y, 2.6); c.restore(); };
  s.over = c => { if (!k.arms) return; const y = k.y - k.z - k.lift - k.h * 0.45; [-1, 1].forEach(j => curve(c, [k.x + j * k.w * 0.46, y], [k.x + j * (k.w * 0.5 + 6), y + 1], [k.x + j * (k.w * 0.5 + 8), y - 8], K, 2.2)); };
};
ACTS.orator.floor = ACTS.spotlight.floor = 0;

// ---------- off the clock (200 x 170, floor at 156) ----------
const fun = (n, f) => { ACTS[n] = f; f.floor = 156; }, H0 = 156;
fun('climb', s => {
  const H = [[50, 128], [86, 112], [58, 90], [98, 76], [70, 54], [112, 42], [92, 20]], C = [R, Y, K, R, Y, R, Y]; let i = 0; const k = s.add({ x: 66, y: 156, w: 32, h: 32, c: B, legs: false }), p = { x: 68, y: 140 }; let fall = false; s.auto = [0.9, 1.7]; s.own = true;
  s.act = u => { if (fall) return; if (u && i > 1) { fall = true; } else if (i < H.length - 2) i++; else { k.glad = 1.4; s.after(1, () => { fall = true; }); } };
  s.pre = dt => { if (fall) { p.v_y = (p.v_y || 0) + 700 * dt; p.y += p.v_y * dt; if (p.y > 140) { p.y = 140; p.v_y = 0; p.v_x = 0; fall = false; i = 0; k.v_sq = -9; } } else { const a = H[i], b = H[i + 1]; spring(p, 'x', (a[0] + b[0]) / 2, dt, 70, 11); spring(p, 'y', Math.max(a[1], b[1]) + 6, dt, 70, 11); } k.x = k.tx = p.x; k.y = p.y + 16; k.eye = fall ? { x: p.x, y: 300 } : { x: H[i + 1][0], y: H[i + 1][1] }; };
  s.over = (c, t, nap) => { poly(c, [[24, 156], [38, 6], [150, 6], [128, 156]], DIM); H.forEach((h, j) => { c.beginPath(); c.ellipse(h[0], h[1], 8, 5.5, j, 0, TAU); c.fillStyle = C[j]; c.fill(); }); const f = Math.sin(t * 20) * 6, A = fall ? [[p.x - 26, p.y - 22 + f], [p.x + 26, p.y - 22 - f]] : [H[i], H[i + 1]].sort((a, b) => a[0] - b[0]); [[-1, A[0]], [1, A[1]]].forEach(q => curve(c, [p.x + q[0] * 11, p.y - 3], [p.x + q[0] * 24, p.y - 4], q[1], K, 3)); [-1, 1].forEach(q => line(c, [[p.x + q * 7, p.y + 13], [p.x + q * 13, p.y + 21 + (nap ? 0 : Math.sin(t * 3 + q) * 2)], [p.x + q * 9, p.y + 27]], K, 3)); k.draw(c, t, nap); };
});
fun('handstand', s => {
  const k = s.add({ x: 60, y: H0, w: 40, h: 42, c: R, shape: 'half' }); let d = 1, tip = 0; s.own = true; s.auto = [3, 6]; s.act = () => { k.hop(20); k.glad = 1; tip = 1; }; s.pre = (dt, p, nap) => { tip = Math.max(0, tip - dt); if (nap) return; if (k.x > 160) d = -1; if (k.x < 40) d = 1; k.tx = k.x + d * 5; };
  s.over = (c, t, nap) => { const go = nap ? 0 : Math.sin(t * 9), y = k.y - k.z - 18, x = k.x, l = (nap ? 0 : Math.sin(t * 4) * 5) + tip * Math.sin(t * 24) * 6; [-1, 1].forEach(i => { const hx = x + i * 13 + go * i * 7, hy = Math.min(H0, y + 18 - Math.max(0, go * i) * 5 + k.z * 0); line(c, [[x + i * 11, y - 6], [hx, y + 17 - Math.max(0, go * i) * 5], [hx + 5, y + 17 - Math.max(0, go * i) * 5]], K, 3); line(c, [[x + i * 9, y - 40], [x + i * 12 + l, y - 56], [x + i * 6 + l * 1.6, y - 66], [x + i * 6 + l * 1.6 + 6, y - 66]], K, 3); }); c.save(); c.translate(x, y - 42 / 2); c.rotate(Math.PI + d * 0.06); c.translate(0, 21); c.scale(1 / Math.sqrt(k.sq), k.sq); c.beginPath(); SHAPE.half(c, 40, 42); c.fillStyle = R; c.fill(); const o = Object.assign({}, k, { lx: -k.lx, ly: -k.ly }); face(c, 0, -23, 6, o, nap); c.restore(); };
});
fun('skate', s => { // a bout: round they go, hip checks and all. The one with the star is trying to get through
  const N = [[B, 'half', 34], [R, 'rect', 30], [B, 'circ', 31], [R, 'half', 32]], S = N.map((q, i) => { const k = s.add({ x: 35 + i * 43, y: H0 - 6, w: q[2], h: q[2] + 2, c: q[0], shape: q[1], legs: false, eyeAt: 0.36 }); return Object.assign(k, { px: 35 + i * 43, pv: 0, want: 35 + i * 43, down: 0, lean: 0, hit: 0 }); }), stars = []; s.own = true; s.auto = [0.9, 1.8]; let o = 0;
  S.forEach((k, i) => { k.deco = (c, m) => { const w = m.w / 2 + 2, y = -m.h + 15; c.beginPath(); c.ellipse(0, y, w, 17, 0, Math.PI, TAU); c.fillStyle = m.c === B ? Y : K; c.fill(); line(c, [[-w, y], [w, y]], K, 2.5); if (!i) { c.beginPath(); for (let a = 0; a < 10; a++) { const z = a % 2 ? 2.6 : 6, g = a * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(g) * z, y - 8 + Math.sin(g) * z); } c.closePath(); c.fillStyle = K; c.fill(); } [-9, 9].forEach(x => { line(c, [[x - 6, 0], [x + 6, 0]], K, 4); disc(c, x - 4, 4, 3, i % 2 ? Y : R); disc(c, x + 4, 4, 3, i % 2 ? Y : R); }); }; });
  s.act = p => { const L = S.filter(k => !k.down), a = p ? L.reduce((m, k) => Math.abs(k.px - p.x) < Math.abs(m.px - p.x) ? k : m, L[0]) : Math.random() < 0.45 ? S[0] : any(L); if (!a || a.down) return; const b = L.filter(k => k !== a).sort((m, n) => Math.abs(m.px - a.px) - Math.abs(n.px - a.px))[0]; if (!b) return; a.pv = Math.sign(b.px - a.px || 1) * (p ? 330 : 250); a.hit = p ? 2 : 1; a.lean = Math.sign(a.pv) * 0.3; };
  s.pre = (dt, p, nap) => { if (nap) return; o += 120 * dt;
    S.forEach(k => { if (Math.random() < dt * 0.7) k.want = rnd(26, 174); if (k.down) { k.down = Math.max(0, k.down - dt); k.pv += (-70 - k.pv) * dt * 4; if (!k.down) { k.hop(14); k.glad = 0.8; } } else k.pv += (clamp((k.want - k.px) * 1.4, -45, 45) - k.pv) * dt * 3; k.px += k.pv * dt; if (k.px < 22) { k.px = 22; k.pv = Math.abs(k.pv) * 0.4; } if (k.px > 178) { k.px = 178; k.pv = -Math.abs(k.pv) * 0.4; } k.lean *= 1 - Math.min(1, dt * 5); k.hit = Math.max(0, k.hit - dt * 1.4); const lie = k.down ? Math.min(1, k.down * 5, 1) : 0; k.rot += ((k.side || 1) * lie * 1.45 + k.lean + Math.sin(s.t * 6 + k.ph) * 0.08 - k.rot) * Math.min(1, dt * 14); k.x = k.tx = k.px; k.sleep = k.down > 0.25; });
    for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) { const a = S[i], b = S[j], g = (a.w + b.w) / 2 + 1, d = b.px - a.px; if (Math.abs(d) >= g || a.air || b.air) continue; const n = Math.sign(d || 1), rel = (a.pv - b.pv) * n, m = (g - Math.abs(d)) / 2; a.px -= n * m; b.px += n * m; if (rel > 0) { const pow = rel * 0.5 + (rel > 90 ? 60 : 12); a.pv = -n * pow * (a.hit ? 0.35 : 0.9); b.pv = n * pow * (b.hit ? 0.35 : 1); a.v_sq = b.v_sq = -clamp(rel / 45, 1, 5); if (rel > 90) { const v = a.hit > b.hit ? b : a, w = v === a ? -n : n; v.lean = w * 0.5; stars.push({ x: (a.px + b.px) / 2, t: 0 }); (v === a ? b : a).glad = 0.9; if (Math.max(a.hit, b.hit) > 1.4 || Math.random() < 0.35) { v.down = 1.25; v.side = w; } else v.hop(9); } } }
    for (let i = stars.length; i--;) if ((stars[i].t += dt) > 0.4) stars.splice(i, 1); };
  s.under = c => { for (let i = 0; i < 6; i++) { const x = 200 - ((o + i * 40) % 240); line(c, [[clamp(x, 2, 198), H0 + 7], [clamp(x + 18, 2, 198), H0 + 7]], K, 2); } };
  s.over = (c, t, nap) => { [...S].sort((a, b) => (b.down > 0) - (a.down > 0)).forEach(k => { k.y = H0 - 7 + (k.down ? 3 : 0); k.draw(c, t, nap); if (!nap && k.down > 0.25) [0, 1, 2].forEach(i => { const a = t * 6 + i * 2.1; disc(c, k.x + (k.side || 1) * 14 + Math.cos(a) * 13, H0 - 36 + Math.sin(a) * 4, 2.2, Y); ring(c, k.x + (k.side || 1) * 14 + Math.cos(a) * 13, H0 - 36 + Math.sin(a) * 4, 2.2, K, 1); }); });
    stars.forEach(q => { for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.3, z = 8 + q.t * 50; line(c, [[q.x + Math.cos(a) * z, 122 + Math.sin(a) * z], [q.x + Math.cos(a) * (z + 9 - q.t * 18), 122 + Math.sin(a) * (z + 9 - q.t * 18)]], i % 2 ? R : K, 3 * (1 - q.t / 0.45) + 0.4); } }); };
});
fun('streetboard', s => { // vert: up the walls, a grab on the left, and on the right the big one, a McTwist (an upside-down 540). Feet strapped in, so the board comes along
  const k = s.add({ x: 0, y: 0, w: 34, h: 34, c: Y, shape: 'rect', legs: false }), g = 430, L = 31, RR = 169, B0 = 149, r = 52, up = 13, flat = RR - L - 2 * r, q = Math.PI / 2 * r, len = 2 * (up + q) + flat, lipY = B0 - r - up;
  let u = len / 2, d = 1, air = null, big = 0; s.own = true; s.auto = null; s.act = p => { if (p) { big = 2; k.glad = 1.5; } };
  const at = v => { // a point on the ramp, and which way is up there
    if (v < up) return [L, lipY + v, Math.PI / 2]; if (v < up + q) { const a = (v - up) / r; return [L + r - r * Math.cos(a), B0 - r + r * Math.sin(a), Math.PI / 2 - a]; } if (v <= up + q + flat) return [L + r + v - up - q, B0, 0];
    if (v < up + 2 * q + flat) { const a = (v - up - q - flat) / r; return [RR - r + r * Math.sin(a), B0 - r + r * Math.cos(a), -a]; } return [RR, B0 - r - (v - up - 2 * q - flat), -Math.PI / 2]; };
  const st = { x: 100, y: B0, a: 0, f: 1, grab: 0, crouch: 0 };
  s.pre = (dt, p, nap) => { if (nap) return;
    if (air) { air.t += dt; const T = 2 * air.v / g, z = clamp(air.t / T, 0, 1), e = z * z * (3 - 2 * z), side = air.right ? -1 : 1; st.x = (air.right ? RR : L) + side * Math.sin(z * Math.PI) * (air.mc ? 20 : 5); st.y = lipY - (air.v * air.t - g * air.t * air.t / 2); st.a = side * Math.PI / 2 + (air.mc ? side * (Math.PI / 2 + 0.2) * Math.sin(z * Math.PI) ** 0.7 : side * -0.5 * Math.sin(z * Math.PI)); st.back = air.mc && Math.cos(Math.PI * 3 * e) < -0.1 && z < 0.8; st.f = Math.cos(Math.PI * (air.mc ? 3 : 1) * e) * air.f0; st.grab = Math.sin(z * Math.PI);
      if (z >= 1) { if (air.mc) { k.glad = 1.6; big = Math.max(0, big - 1); } st.f = air.f0 * -1; u = air.right ? len : 0; d = air.right ? -1 : 1; air = null; k.v_sq = -5; } }
    else { const right = d > 0, mc = right || big > 0, A = mc ? 50 : 24, [x, y, a] = at(u), h = B0 - y, v = Math.sqrt(2 * g * Math.max(4, lipY > 0 ? r + up + A - h : 0)); u += d * v * dt; st.x = x; st.y = y; st.a = a; st.grab = 0; st.back = false; st.crouch = Math.sin(clamp(h / (r + up), 0, 1) * Math.PI); if (u >= len || u <= 0) { u = clamp(u, 0, len); air = { t: 0, right: u > 0, mc, v: Math.sqrt(2 * g * A), f0: st.f < 0 ? -1 : 1 }; k.v_sq = 3; } }
    k.x = k.tx = st.x; k.eye = null; k.gx = d * st.f; };
  s.over = (c, t, nap) => {
    c.beginPath(); c.moveTo(6, H0); c.lineTo(6, lipY); c.lineTo(L, lipY); c.lineTo(L, B0 - r); c.arc(L + r, B0 - r, r, Math.PI, Math.PI / 2, true); c.lineTo(RR - r, B0); c.arc(RR - r, B0 - r, r, Math.PI / 2, 0, true); c.lineTo(RR, lipY); c.lineTo(194, lipY); c.lineTo(194, H0); c.closePath(); c.fillStyle = DIM; c.fill();
    c.beginPath(); c.moveTo(6, lipY); c.lineTo(L, lipY); c.lineTo(L, B0 - r); c.arc(L + r, B0 - r, r, Math.PI, Math.PI / 2, true); c.lineTo(RR - r, B0); c.arc(RR - r, B0 - r, r, Math.PI / 2, 0, true); c.lineTo(RR, lipY); c.lineTo(194, lipY); c.strokeStyle = K; c.lineWidth = 3; c.stroke(); disc(c, L, lipY, 3.6, R); disc(c, RR, lipY, 3.6, R);
    const z = 0.74, sq = nap ? 0 : st.crouch * 3, tw = nap || air ? 0 : Math.sin(s.t * 10); c.save(); c.translate(st.x, st.y); c.rotate(st.a); c.scale(z, z); c.translate(0, -8);
    const f = st.f, sx = (f < 0 ? -1 : 1) * Math.max(0.2, Math.abs(f)); c.save(); c.scale(sx, 1); line(c, [[-17, 0], [17, 0]], K, 3.5); [-1, 1].forEach(i => { const x = i * 21, w = 9 + 2.5 * tw * i; line(c, [[x - w, 0], [x + w, 0]], B, 5.5); disc(c, x - 3.5, 5, 3.3, R); disc(c, x + 3.5, 5, 3.3, R); disc(c, i * 13, 0, 2.6, K); line(c, [[i * 10, -18 + sq], [i * 20, -9], [i * 20, -2]], K, 3); line(c, [[i * 20 - 5, -4.5], [i * 20 + 5, -4.5]], K, 3); }); c.restore();
    const X = k.x; k.x = 0; k.y = -14 + sq; k.rot = tw * 0.1; k.blind = st.back; c.save(); if (air && air.mc) c.scale(0.5 + 0.5 * Math.abs(f), 1); k.draw(c, t, nap); c.restore(); const G = st.grab; [-1, 1].forEach(e => { const hold = e > 0; curve(c, [e * 15, -29 + sq], [e * 28, -30 + sq + (hold ? 6 : -14) * G], hold ? [e * (29 - 13 * G), -26 + 24 * G] : [e * 29, -26 - 26 * G], K, 3); }); k.x = X; c.restore();
  };
});
fun('lowrider', s => {
  const f = { a: 0, b: 0 }, k = s.add({ x: 92, y: 118, w: 26, h: 26, c: R, legs: false }); let a = 0, b = 0; s.own = true; s.auto = [1.4, 3]; const bump = (o, d) => { if (o) a = 30; else b = 30; s.after(d, () => { if (o) a = 0; else b = 0; }); };
  s.act = p => { if (p) { [0, 0.45, 0.9].forEach((t, i) => s.after(t, () => { bump(i % 2 === 0, 0.22); if (i === 2) bump(false, 0.22); })); k.glad = 1.6; } else bump(Math.random() < 0.6, 0.25); };
  s.pre = dt => { spring(f, 'a', a, dt, 190, 9); spring(f, 'b', b, dt, 190, 9); };
  s.over = (c, t, nap) => { const an = Math.atan2(f.b - f.a, 110), m = (f.a + f.b) / 2; c.save(); c.translate(100, 138 - m); c.rotate(-an * -1); k.x = k.tx = -14; k.y = -20; poly(c, [[-46, -19], [-32, -48], [24, -48], [42, -19]], null, B); c.save(); c.beginPath(); c.rect(-60, -80, 120, 62); c.clip(); k.draw(c, t, nap); c.restore(); poly(c, [[-90, -20], [88, -20], [92, -4], [92, 6], [-92, 6], [-92, -12]], B); line(c, [[-90, -7], [90, -7]], Y, 3); disc(c, 87, -14, 4, Y); c.restore(); [[-56, f.b], [56, f.a]].forEach(w => { disc(c, 100 + w[0], 141, 15, K); disc(c, 100 + w[0], 141, 10, Y); for (let i = 0; i < 6; i++) { const q = i * Math.PI / 6 + (nap ? 0 : t * 1.6); line(c, [[100 + w[0] - 9 * Math.cos(q), 141 - 9 * Math.sin(q)], [100 + w[0] + 9 * Math.cos(q), 141 + 9 * Math.sin(q)]], K, 1.1); } }); };
});
const husky = (c, o, t, nap) => { [-1, 1].forEach(i => poly(c, [[i * 15, -20], [i * 11 + (nap ? 0 : Math.sin(t * 5 + i)), -41], [i * 2, -27]], K)); c.beginPath(); c.ellipse(0, -7, 9, 7, 0, 0, TAU); c.fillStyle = W; c.fill(); disc(c, 0, -10, 2.6, K); if (o.glad > 0) { c.beginPath(); c.ellipse(2, -2, 3, 5, 0, 0, TAU); c.fillStyle = R; c.fill(); } };
fun('dog', s => {
  const k = s.add({ x: 70, y: H0, w: 50, h: 54, c: B, shape: 'half' }), d = s.add({ x: 0, y: 0, w: 32, h: 28, c: K, legs: false }); let dir = 1, out = false; s.own = true; s.auto = [4, 7];
  d.deco = husky; d.eyeAt = 0.68;
  s.act = () => { if (out) return; out = true; d.legs = true; d.z = 0; d.y = d.py; d.jumpTo(clamp(k.x - dir * 66, 24, 176), H0, 30); d.glad = 2; s.after(1.7, () => { d.jumpTo(k.x - dir * 25, H0 - 34, 26); s.after(0.5, () => { out = false; d.legs = false; d.air = false; d.z = 0; }); }); };
  s.pre = (dt, p, nap) => { if (k.x > 140) dir = -1; if (k.x < 60) dir = 1; if (!nap && !out) k.tx = k.x + dir * 4; d.py = k.y - k.z - 34; if (!out) { d.x = d.tx = k.x - dir * 25; d.y = d.py + (nap ? 0 : Math.sin(s.t * 6)); } };
  s.over = (c, t, nap) => { if (!out) d.draw(c, t, nap); c.fillStyle = Y; const x = k.x - dir * 28, y = k.y - k.z - 12; c.beginPath(); c.ellipse(x, y - 16, 14, 20, 0, 0, TAU); c.fill(); line(c, [[x - 8, y - 15], [x + 8, y - 15]], K, 2); k.draw(c, t, nap); if (out) { d.draw(c, t, nap); if (!nap) curve(c, [d.x + dir * -14, d.y - d.z - 12], [d.x - dir * 24, d.y - d.z - 16], [d.x - dir * 24, d.y - d.z - 28 + Math.sin(t * 22) * 5], K, 3.5); } };
});

fun('hair', s => { // the memorial's critter: off comes one hairdo, over the shoulder, and the next one drops on. Traced from the photos on /hair/, in that page's units: [head, eyes, [color, shape] twice]
  const WIGS = [["M-52 118V52C-52 16 -31 -8 1 -8C33 -8 54 16 54 52V118z",[37,55],[["#14110f","M76 -52 69 -56 62 -48 65 -56 60 -58 55 -55 57 -59 55 -59 31 -39 33 -45 48 -59 47 -60 34 -50 18 -33 17 -37 31 -65 26 -65 20 -55 24 -66 23 -66 20 -63 6 -33 6 -47 4 -49 3 -46 0 -46 0 -64 -2 -61 -2 -66 -7 -65 -7 -41 -10 -48 -14 -66 -26 -66 -26 -49 -28 -39 -32 -48 -32 -63 -34 -65 -36 -60 -32 -32 -39 -44 -42 -58 -46 -64 -46 -58 -48 -54 -44 -41 -45 -35 -54 -50 -61 -51 -60 -45 -65 -50 -67 -48 -52 -24 -65 -41 -71 -46 -70 -43 -73 -43 -73 -41 -67 -33 -68 -29 -57 -19 -72 -31 -63 -19 -80 -27 -78 -23 -83 -25 -86 -24 -86 -22 -81 -19 -73 -17 -64 -13 -90 -19 -71 -9 -76 -9 -84 -12 -75 -6 -89 -8 -83 -6 -95 -5 -86 3 -99 4 -103 9 -103 10 -99 10 -103 19 -103 33 -96 36 -96 42 -92 49 -94 53 -89 54 -91 56 -89 57 -90 61 -87 62 -89 64 -86 67 -87 72 -84 73 -78 68 -83 77 -80 75 -83 78 -82 82 -78 85 -74 83 -73 87 -64 93 -47 79 -27 67 -17 48 -10 44 -1 45 5 43 15 33 31 8 55 9 58 2 55 -4 55 -11 60 -20 64 -24 65 -32 70 -37 77 -49z"],["#33302f","M-100 6 -102 8 -98 10 -102 19 -102 33 -95 35 -95 40 -91 49 -93 53 -88 54 -87 64 -84 67 -86 72 -79 67 -77 68 -81 74 -79 75 -81 81 -77 84 -72 79 -72 87 -65 92 -46 76 -51 71 -57 72 -60 78 -64 79 -65 84 -71 66 -86 64 -82 61 -82 55 -77 51 -78 50 -77 47 -86 49 -78 43 -90 43 -93 40 -89 33 -94 31 -92 27 -95 25 -94 19 -77 17 -70 13 -94 13 -97 8 -92 5zM-92 9 -75 8 -65 3 -72 4 -88 -1 -85 3 -91 5zM-60 -4 -70 -10 -75 -8 -74 -6 -86 -4zM-69 -44 -69 -42 -72 -42 -66 -33 -67 -30 -56 -19 -59 -18 -62 -20 -64 -18 -49 -13zM76 -52 69 -55 62 -47 64 -55 60 -57 55 -52 58 -55 53 -56 56 -59 50 -55 48 -51 50 -47 47 -42 50 -38 46 -40 43 -38 43 -31 29 -15 29 -10 52 -36 59 -41 66 -41 49 -15 46 -17 39 -9 31 -7 28 -3 7 -7 -3 -5 -1 -7 -4 -8 -8 -4 -5 11 -8 21 -13 25 -16 23 -19 34 -29 49 -32 62 -42 74 -29 66 -18 47 -9 43 -1 44 4 42 15 31 30 8 54 9 57 2 54 -12 62 -23 65 -32 69 -37zM-6 -65 -4 -36 0 -31 7 -28 7 -26 14 -37 15 -26 26 -31 40 -44 35 -38 39 -37 46 -41 48 -47 45 -50 42 -45 30 -38 31 -44 38 -51 22 -34 17 -33 16 -37 30 -65 27 -65 20 -55 20 -60 9 -35 6 -32 5 -48 1 -44 -1 -46 0 -59 -4 -65 -5 -58zM-14 -65 -26 -65 -26 -40 -32 -40 -32 -31 -35 -33 -40 -43 -45 -62 -47 -52 -45 -46 -43 -46 -44 -42 -41 -40 -44 -39 -44 -35 -47 -35 -56 -49 -60 -50 -59 -43 -65 -49 -58 -34 -50 -28 -51 -24 -56 -26 -50 -22 -44 -29 -42 -25 -37 -24 -38 -35 -26 -25 -25 -30 -20 -24 -21 -30 -14 -33 -14 -48 -6 -36 -6 -43 -8 -40 -10 -43zM-20 -62 -18 -53 -17 -55 -15 -53 -20 -47 -23 -59z"]]],["M-54 118V52C-54 13 -38 -4 0 -4C38 -4 54 13 54 52V118z",[-20,50,27,50],[["#2e211f","M-71 -58 -64 -34 -58 -6 -60 5 -71 0 -61 11 -60 28 -65 34 -73 37 -112 41 -88 47 -74 61 -76 68 -90 76 -65 81 -63 78 -51 74 -49 35 -44 20 -33 8 -23 3 2 0 22 6 38 13 48 31 60 96 82 100 66 89 61 81 60 76 70 69 84 65 106 67 83 57 67 43 79 23 93 9 81 14 72 16 55 14 51 11 57 3 53 4 50 1 48 -44 56 -75 51 -70 42 -50 33 -38 26 -31 14 -24 12 -31 10 -52 5 -33 0 -23 -4 -28 -2 -31 -11 -69 -12 -79 -14 -79 -15 -76 -17 -57 -20 -41 -30 -15 -32 -12 -40 -15 -47 -22z"],["#573c34","M-56 53 -59 54 -60 73 -62 76 -52 73 -51 65zM46 6 48 16 54 20 63 17 79 18 87 13 72 17 56 16 50 12 55 4 49 3zM54 -73 44 -51 33 -36 16 -24 12 -24 13 -22 30 -32 36 -39 40 -30 46 -32zM-13 -78 -19 -42 -31 -12 -44 -17 -70 -54 -58 -12 -58 6 -67 3 -60 10 -60 30 -65 35 -76 38 -108 41 -101 43 -88 40 -82 42 -89 46 -75 57 -73 64 -75 68 -88 76 -83 77 -71 64 -66 64 -68 51 -64 46 -78 49 -79 46 -71 45 -52 36 -50 52 -50 33 -46 21 -33 7 -19 0 1 -1 34 9 -5 -7 -8 -7 -9 -3 -27 1 -23 -3 -25 -4 -23 -9 -8 -21 0 -18 10 -35 10 -51 4 -28 1 -23 -3 -24zM-42 11 -49 23 -55 23 -54 14 -46 10zM-51 -22 -37 -10 -34 4 -44 1 -54 10 -55 9 -52 -15 -54 -19z"]]],["M-52 118V52C-52 13 -33 -8 1 -8C35 -8 54 13 54 52V118z",[-27,46,14,48],[["#1f1712","M-123 10 -121 29 -123 36 -120 40 -121 49 -118 55 -118 62 -120 64 -118 68 -119 76 -116 78 -114 90 -115 98 -79 108 -69 114 -68 117 -63 122 -55 119 -48 121 -49 111 -44 107 -43 102 -44 88 -46 86 -50 73 -47 47 -44 43 -41 41 -38 42 -39 38 -40 39 -41 37 -38 36 -36 31 -33 29 -27 13 -22 6 -16 2 -2 2 -1 6 5 10 22 12 34 17 35 19 42 22 41 40 54 43 54 74 38 76 35 82 33 88 31 89 34 92 34 119 38 129 46 129 54 125 69 122 76 118 83 122 88 120 93 122 98 120 100 109 108 98 106 91 111 88 115 79 113 74 115 58 113 50 117 40 112 20 115 8 114 -1 112 -6 109 -7 104 -26 100 -29 98 -33 80 -36 76 -46 71 -49 52 -47 49 -54 44 -55 38 -56 37 -53 33 -52 24 -52 22 -57 6 -55 -6 -59 -18 -59 -21 -57 -31 -58 -35 -54 -46 -54 -49 -50 -56 -46 -72 -41 -76 -38 -76 -36 -86 -34 -91 -28 -97 -26 -101 -22 -102 -14 -109 -12 -111 -4 -115 -2 -116 2z"],["#46342a","M114 29 112 33 109 31 106 39 107 43 111 45 112 35 115 45zM95 15 93 21 96 28 104 30 105 24 102 22 97 24 101 16zM108 -3 104 2 109 11 111 5 113 8 114 6 113 -2zM-122 11 -120 30 -121 37 -117 54 -118 65 -113 94 -108 96 -110 99 -93 102 -69 112 -62 120 -55 118 -49 121 -50 112 -45 106 -48 105 -46 99 -56 101 -58 105 -60 104 -55 90 -59 85 -62 89 -59 94 -61 97 -66 96 -65 83 -71 79 -71 70 -67 69 -66 64 -63 69 -65 62 -60 59 -57 52 -54 59 -57 65 -60 66 -58 68 -59 74 -57 72 -54 77 -51 77 -51 69 -53 69 -54 65 -53 62 -50 66 -47 46 -45 42 -39 41 -42 37 -34 28 -24 6 -14 0 -1 1 1 6 6 9 23 11 35 16 43 23 42 40 44 41 44 36 45 41 55 42 54 75 48 76 44 82 44 79 43 80 40 88 37 89 44 91 42 96 40 93 40 101 44 102 45 107 40 107 49 116 44 123 37 123 40 117 37 115 37 109 34 107 35 121 39 128 45 128 54 124 68 122 76 117 83 120 90 119 79 112 84 110 83 107 88 103 94 107 95 103 92 99 98 102 96 98 103 96 99 92 99 78 104 78 106 81 105 84 104 81 101 84 104 89 106 87 109 88 114 79 108 64 110 61 108 62 106 56 105 61 93 49 95 43 82 16 82 7 75 2 78 7 77 8 68 0 65 -1 63 2 67 12 62 13 57 8 59 5 55 2 54 4 42 -2 32 0 24 -9 20 -6 20 -3 14 0 10 -5 -13 -7 -17 -10 -28 -9 -30 -3 -34 -3 -34 3 -41 3 -44 9 -54 0 -58 3 -58 -1 -66 4 -65 6 -69 11 -59 22 -52 19 -55 25 -62 24 -63 28 -68 27 -69 31 -69 21 -66 18 -70 12 -73 15 -71 28 -75 33 -77 28 -82 35 -84 32 -98 34 -105 38 -110 45 -110 35 -104 19 -89 15 -89 13 -85 14 -85 7 -89 3 -96 5 -108 0 -108 -4 -105 -1 -100 -5 -109 -8 -99 -10 -99 -15 -109 -10 -110 -3 -114 -1zM59 96 54 113 51 113 51 109 47 111 46 98 47 101 50 102 49 104 51 107 53 106 52 100 57 100zM75 89 71 96 69 93 59 96 58 89 61 91 70 84 70 92 73 87zM-81 50 -79 61 -85 70 -90 66 -92 61 -84 54 -86 60 -84 62zM53 20 60 18 69 31 72 27 69 20 76 28 73 29 78 30 75 38 78 45 72 42 70 47 76 65 80 63 83 67 84 64 89 64 89 74 84 69 83 70 90 79 82 76 82 72 79 75 78 72 75 73 75 69 77 68 79 70 75 67 67 68 66 58 62 64 60 62 63 59 67 36 60 28 62 26 58 24 54 28 54 24 57 22zM-66 10 -50 9 -48 14z"]]],["M-55 118V52C-55 9 -42 -4 0 -4C42 -4 55 9 55 52V118z",[-42,52,-6,54],[["#2d1208","M-33 -22 -52 -3 -55 11 -53 21 -49 15 -35 4 -12 3 4 7 26 17 26 18 31 21 30 36 32 53 40 65 56 70 57 73 54 98 34 105 32 137 44 155 61 158 76 154 81 146 82 140 79 136 82 138 80 132 78 131 76 105 69 94 68 81 65 77 66 75 64 74 66 72 63 66 65 61 63 57 65 40 64 29 58 16 59 11 56 4 48 -4 44 -11 46 -16 40 -21 26 -23 17 -29 16 -26 17 -24 14 -21 10 -22 9 -24 4 -22 -9 -28 -12 -25 -12 -29 -17 -22 -19 -24 -23 -24 -31 -17z"],["#5c2d18","M-33 -20 -50 -4 -53 14 -46 13 -34 3 -11 2 27 16 33 23 32 47 38 60 40 54 45 52 40 47 41 44 43 47 46 44 40 36 41 30 44 30 32 13 22 7 -17 -1 -18 -6 -16 -9 -22 0 -24 -3 -28 -1 -28 -11 -24 -15 -20 -13 -15 -17 -8 -12 -11 -9 -10 -4 -7 -8 -7 -6 0 -8 3 -6 3 -3 8 -2 10 -5 14 -4 11 -10 -5 -14 4 -18 7 -14 13 -13 16 -16 17 -13 21 -16 20 -21 24 -18 23 -11 27 -14 27 -17 33 -18 30 -14 37 -8 39 -2 38 1 42 2 46 -1 44 4 48 3 53 9 54 18 58 21 62 39 56 67 62 79 60 84 61 94 66 91 62 97 68 117 67 124 64 124 72 134 65 129 59 129 58 136 61 140 66 141 71 137 72 144 64 142 62 143 65 147 72 148 71 153 52 155 41 150 44 153 62 157 74 154 80 148 81 140 78 137 75 107 69 95 62 66 64 40 62 28 57 16 55 4 41 -13 41 -15 45 -16 17 -28 18 -23 15 -20 -6 -24 -14 -24 -19 -20 -22 -23 -31 -16z"]]],["M-55 118V52C-55 16 -33 -8 0 -8C33 -8 55 16 55 52V118z",[-37,52,-5,53],[["#45461a","M-54 -93 -55 -91 -44 -64 -31 -28 -31 -18 -36 5 6 0 26 1 31 21 33 38 31 43 30 55 50 48 55 49 59 52 64 79 73 80 85 48 93 -3 91 -4 90 -10 88 -12 87 -16 78 -27 75 -34 78 -41 77 -44 74 -45 73 -48 67 -50 66 -59 62 -60 61 -64 54 -69 43 -85 33 -87 28 -91 23 -93 12 -104 8 -104 5 -109 3 -105 -8 -102 -10 -99 -15 -98 -20 -104 -28 -99 -31 -101 -37 -103 -50 -91z"],["#7d7e2c","M-18 2 6 -1 27 0 34 38 31 54 48 47 46 45 47 38 42 24 37 14 37 7 34 6 35 0 18 -2 13 -6zM-54 -92 -51 -82 -51 -85 -46 -83 -44 -76 -43 -86 -36 -69 -35 -73 -38 -74 -37 -81 -32 -81 -37 -87 -30 -86 -25 -75 -24 -78 -28 -89 -20 -94 -19 -98 -12 -95 -10 -91 -7 -97 -5 -94 -5 -90 -11 -83 -13 -69 -16 -73 -18 -61 -22 -67 -27 -67 -29 -69 -27 -62 -32 -61 -34 -53 -38 -53 -40 -57 -35 -54 -39 -61 -41 -59 -30 -28 -31 -15 -25 -10 1 -7 5 -12 5 -18 10 -17 8 -29 14 -30 22 -25 25 -28 28 -27 26 -35 19 -41 20 -55 22 -58 28 -59 31 -64 38 -67 43 -62 43 -56 49 -55 49 -49 56 -53 59 -44 58 -37 64 -41 68 -36 66 -33 71 -33 69 -27 75 -24 76 -18 81 -18 80 -15 84 -12 85 2 92 -2 74 -34 77 -42 72 -47 65 -50 64 -58 53 -69 42 -84 30 -88 5 -106 -14 -98 -20 -103 -27 -98 -37 -101 -50 -90z"]]]];
  const P = WIGS.map(([head, eyes, hair]) => ({ head: new Path2D(head), eyes, hair: hair.map(([c, d]) => [c, new Path2D(d)]) })), Z = 0.58, k = s.add({ x: 100, y: H0, w: 68, h: 74, c: R, blind: true }); let i = 0, on = P[0], off = null, drop = null, dir = 1; s.own = true; s.auto = [2.2, 3.4];
  s.act = () => { if (off || drop) return; dir = -dir; off = { w: on, x: 0, y: 0, vx: dir * 150, vy: -230, a: 0 }; on = null; k.v_sq = -4; s.after(0.45, () => { i = (i + 1) % P.length; drop = { w: P[i], y: -190, v: 0 }; }); };
  s.pre = dt => { if (off) { off.vy += 620 * dt; off.x += off.vx * dt; off.y += off.vy * dt; off.a += dir * 5 * dt; if (off.y > 190 || Math.abs(off.x) > 240) off = null; } if (drop) { drop.v += 900 * dt; drop.y += drop.v * dt; if (drop.y >= 0) { on = drop.w; drop = null; k.v_sq = -7; k.glad = 1; s.after(0.12, () => k.hop(9)); } } };
  const wig = (c, w) => w.hair.forEach(([q, d]) => { c.fillStyle = q; c.fill(d, 'evenodd'); });
  s.over = (c, t, nap) => {
    const w = P[i], sq = k.sq + (nap ? 0 : Math.sin(t * 2.2) * 0.012), air = k.z > 2.5, put = f => { c.save(); c.translate(100, H0 - k.z); c.scale(Z / Math.sqrt(sq), Z * sq); c.translate(0, -141); f(); c.restore(); };
    put(() => { [-1, 1].forEach(j => line(c, [[j * 22, 112], [j * (air ? 28 : 22), 141], [j * (air ? 40 : 34), 141]], K, 5)); c.fillStyle = R; c.fill(w.head);
      const E = w.eyes, shut = !nap && k.blink < 0; for (let j = 0; j < E.length; j += 2) { if (shut) { line(c, [[E[j] - 11, E[j + 1]], [E[j] + 11, E[j + 1]]], K, 3); continue; } disc(c, E[j], E[j + 1], 13, W); disc(c, E[j] + k.lx * 5, E[j + 1] + (drop || off ? -5 : k.ly * 5), 6.5, K); }
      if (on) wig(c, on); if (drop) { c.translate(0, drop.y / Z); wig(c, drop.w); } });
    if (off) { c.save(); c.translate(100 + off.x, H0 - 80 + off.y); c.rotate(off.a); c.scale(Z, Z); c.translate(0, -12); wig(c, off.w); c.restore(); }
  };
});

// ---------- running the show ----------
// ---------- getting about ----------
ACTS.guide = s => { // stands on the name of the room you are in, and jumps to the next one
  const a = [...document.querySelectorAll('#doors a:not(#home)')], k = s.add({ w: 25, h: 23, c: R, shape: 'half' }); let at = 0; s.auto = [3, 7]; s.act = () => k.hop(5);
  const spot = () => { const r = a[at].getBoundingClientRect(), b = s.cv.getBoundingClientRect(); return [r.left - b.left + r.width / 2, r.top - b.top + 29]; };
  s.lay = () => { const [x, y] = spot(); k.x = k.tx = x; k.y = y; }; s.go = (i, jump) => { at = i; if (!jump) { s.lay(); return; } const [x, y] = spot(); k.jumpTo(x, y, 7).glad = 1; }; s.lay();
};
const sled = () => { // the husky tows something in, heading left; drawn with the rope's end at (0, 0) and the ground 18 below
  const d = new Crit({ y: 18, run: true, edge: 3, w: 44, h: 39, c: K, deco: husky, eyeAt: 0.68, glad: 1e9 }), m = new Crit({ y: 9, edge: 3, w: 38, h: 42, c: B, shape: 'half' });
  return { step: dt => { d.step(dt); m.step(dt); }, draw: (c, x, y, t) => {
    c.save(); c.translate(x, y); const rope = (a, b) => { line(c, [a, b], PAPER, 6); line(c, [a, b], K, 3); }; d.x = -192; m.x = -82; rope([-174, -2], [-118, -10]); rope([-54, 4], [0, 0]); d.draw(c, t); m.draw(c, t); curve(c, [-172, -4], [-158, -6], [-162, -20 + Math.sin(t * 22) * 5], K, 4); m.arm(c, -1, [-118, -10], 2.8);
    const q = m.y - m.lift - m.h * 0.62; [-1, 1].forEach(i => { c.beginPath(); c.ellipse(-82 + i * 8, q, 7.5, 6, 0, 0, TAU); c.fillStyle = K; c.fill(); }); line(c, [[-94, q - 2], [-70, q - 2]], K, 2.4); [[PAPER, 8], [R, 4.5]].forEach(z => line(c, [[-118, 13], [-112, 19], [-50, 19]], ...z)); c.restore(); } };
};
ACTS.entry = s => { // a door, with somebody from that room holding it; it opens as you come near
  const kind = s.cv.dataset.kind, F = 128, [a, b, y0] = [30, 92, 16], who = { papers: { c: R, shape: 'rect' }, blog: { c: B, shape: 'half' }, about: { c: Y }, fun: { c: R, shape: 'half' } }[kind], leaf = { papers: B, blog: Y, about: R }[kind];
  const k = s.add({ x: 75, y: F, w: 29, h: 29, ...who }), o = s.val(0.9, 55, 10); s.floor = 0; s.own = true; s.auto = [2.5, 6]; if (kind === 'fun') k.eyeAt = 0.36;
  s.act = p => { if (!s.wide) k.hop(p ? 16 : 7).glad = 1; }; s.enter = () => { s.wide = true; o.to = 2; k.tx = 61; k.hop(14).glad = 2; s.after(0.3, () => { k.size(14); }); }; s.reset = () => { s.wide = false; k.size(29); k.tx = 75; };
  s.pre = (dt, p) => { const near = s.focus || (p && p.x > -4 && p.x < 124 && p.y > -22 && p.y < 134); if (!s.wide) { o.to = near ? 1.65 : 0.9; if (near && !s.was) k.hop(12).glad = 1.4; s.was = near; } };
  const hole = c => { c.beginPath(); if (kind === 'blog' || kind === 'fun') { c.moveTo(a, F); c.lineTo(a, y0 + 26); c.ellipse(61, y0 + 26, 31, 26, 0, Math.PI, TAU); c.lineTo(b, F); } else c.rect(a, y0, b - a, F - y0); c.closePath(); };
  s.over = (c, t, nap) => {
    hole(c); c.fillStyle = K; c.fill(); c.strokeStyle = K; c.lineWidth = 7; c.stroke(); if (kind === 'about') poly(c, [[20, y0 - 3], [61, y0 - 16], [102, y0 - 3]], K); c.fillStyle = PAPER; hole(c); c.fill();
    c.save(); c.beginPath(); c.rect(a, -20, 200, F + 22); c.clip(); k.draw(c, t, nap); const top = k.y - k.z - k.lift - k.h, x = k.x;
    if (kind === 'papers') for (let i = 0; i < 5; i++) { const q = x + Math.sin(t * 3 + i * 0.6) * i * 0.35; c.fillStyle = [W, Y, W, B, W][i]; c.fillRect(q - 13, top - 5 - i * 6, 26, 5); c.strokeStyle = K; c.lineWidth = 1.2; c.strokeRect(q - 13, top - 5 - i * 6, 26, 5); }
    if (kind === 'blog') { const q = x + 16, y = top + 18; poly(c, [[q - 1, y + 16], [q - 4.5, y + 8], [q - 4.5, y - 20], [q + 3.5, y - 20], [q + 3.5, y + 8]], Y, K, 1.2); poly(c, [[q - 1, y + 16], [q - 3, y + 11], [q + 1.6, y + 11]], K); k.arm(c, 1, [q - 1, y], 2.4); }
    if (kind === 'about') { const y = top + k.h * 0.42; [-1, 1].forEach(i => { c.beginPath(); c.ellipse(x + i * 6, y, 5.6, 4.6, 0, 0, TAU); c.fillStyle = K; c.fill(); }); line(c, [[x - 11, y - 1.5], [x + 11, y - 1.5]], K, 2); }
    if (kind === 'fun') { c.beginPath(); c.ellipse(x, top + 11, 16, 14, 0, Math.PI, TAU); c.fillStyle = B; c.fill(); line(c, [[x - 16, top + 11], [x + 16, top + 11]], K, 2); }
    c.restore();
    const th = o.v, ex = a + (b - a) * Math.cos(th), sk = 9 * Math.sin(th), w = Math.abs(ex - a), sx = (ex - a) / (b - a); if (w > 1) { c.save(); c.transform(sx, sk / (b - a), 0, 1, a - sx * a, -sk * a / (b - a)); hole(c); c.save(); c.clip();
      if (leaf) { c.fillStyle = leaf; c.fillRect(a - 2, 0, 70, 140); c.strokeStyle = K; c.lineWidth = 1.6; if (kind === 'papers') { c.strokeRect(a + 9, 28, 44, 36); c.strokeRect(a + 9, 74, 44, 42); } else if (kind === 'about') { c.fillStyle = PAPER; c.beginPath(); c.arc(61, 48, 13, 0, TAU); c.fill(); c.stroke(); line(c, [[48, 48], [74, 48]], K, 1.6); line(c, [[61, 35], [61, 61]], K, 1.6); } else for (let i = 0; i < 4; i++) line(c, [[a + 12, 50 + i * 12], [a + 50 - i * 5, 50 + i * 12]], K, 1.8); }
      else [R, Y, B, R, Y, B].forEach((q, i) => { c.fillStyle = q; c.fillRect(a - 2, i * 24 - 6, 70, 24); });
      c.restore(); hole(c); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); disc(c, b - 8, 78, 3, kind === 'blog' ? K : W); c.restore(); }
  };
};
// The works: changing rooms takes the page apart and builds the next one. This canvas lies over the whole window; each job moves one real piece of the page.
ACTS.works = s => {
  s.floor = 0; s.own = true; s.auto = null; let J = [], T = 0, over = null; const H = () => s.H, W = () => s.W;
  const guy = (o = {}) => new Crit({ w: 28, h: 28, c: any(FOUR), shape: any(['circ', 'rect', 'half', 'tri']), edge: 3, run: true, ...o }), ease = u => 1 - (1 - u) ** 3, back = u => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2;
  s.start = f => { J = []; T = 0; over = f; }; s.stop = () => { J.forEach(j => j.el && (j.el.style.cssText = j.css)); J = []; over = null; };
  const job = (el, at, len, move, draw, more = 0) => { const j = { el, at, len, move, draw, more, css: el ? el.style.cssText : '', wait: move && !more.out }; if (el && !more.out) el.style.visibility = 'hidden'; J.push(j); return j; };
  const tf = (el, x, y, a = 0) => { el.style.transform = `translate(${x}px,${y}px) rotate(${a}rad)`; };
  s.plain = (at, len, move, draw) => job(null, at, len, move, draw);
  s.tumble = (el, at, ride) => { const r = el.getBoundingClientRect(), vx = rnd(-120, 120), vy = -rnd(140, 260), w = rnd(-1.1, 1.1) * Math.min(1, 420 / r.width), k = ride && guy({ glad: 9 }), x0 = r.left + Math.min(r.width * 0.5, 120); let y = 0, x = 0, a = 0;
    J.push({ el, at, len: 0.62, css: el.style.cssText, move: u => { const t = u * 0.62; x = vx * t; y = vy * t + 2600 * t * t; a = w * t; tf(el, x, y, a); }, end: () => { el.style.visibility = 'hidden'; }, draw: k && ((c, t) => { k.x = x0 + x; k.y = r.top + y + 6; k.rot = a; if (k.y < H() + 40) { k.draw(c, t); [-1, 1].forEach(e => k.arm(c, e, [k.x + e * 22, k.y - k.h - 14 + Math.sin(t * 24 + e) * 3], 2.6)); } }) }); };
  // The posse, in cowboy hats: they clear the page with lasers, shrink rays or lassos.
  const HAT = '#a8652a', hat = (c, k) => { const y = -k.h + (k.shape === 'tri' ? 12 : 5), w = k.w; c.beginPath(); c.moveTo(-w * 0.42, y); c.quadraticCurveTo(-w * 0.4, y - 21, -w * 0.13, y - 19); c.quadraticCurveTo(0, y - 13, w * 0.13, y - 19); c.quadraticCurveTo(w * 0.4, y - 21, w * 0.42, y); c.closePath(); c.fillStyle = HAT; c.fill(); c.strokeStyle = K; c.lineWidth = 1.6; c.stroke(); c.fillStyle = R; c.fillRect(-w * 0.41, y - 5, w * 0.82, 4); c.beginPath(); c.moveTo(-w * 0.86, y - 5); c.quadraticCurveTo(-w * 0.4, y + 5, 0, y + 1); c.quadraticCurveTo(w * 0.4, y + 5, w * 0.86, y - 5); c.quadraticCurveTo(w * 0.4, y - 1, 0, y - 2); c.quadraticCurveTo(-w * 0.4, y - 1, -w * 0.86, y - 5); c.closePath(); c.fillStyle = HAT; c.fill(); c.stroke(); };
  let posse = [];
  s.posse = (n, kind, len) => { const X = kind === 'lasso' ? [0.1, 0.9] : n < 3 ? [0.16, 0.84] : [0.12, 0.5, 0.88]; posse = X.map((q, i) => ({ x: W() * q, k: guy({ w: 42, h: 42, c: [B, Y, R][i], shape: ['circ', 'half', 'rect'][i], run: false, deco: hat, blind: false }), aim: { x: W() * 0.5, y: H() * 0.4 }, fire: 0 }));
    J.push({ at: 0, len, last: true, draw: (c, t, u, late, dt) => posse.forEach((g, i) => { const z = u * len, up = ease(clamp(z / 0.14, 0, 1)) * (1 - clamp((z - len + 0.16) / 0.16, 0, 1) ** 2), k = g.k; k.x = k.tx = g.x; k.y = H() - 10 + (1 - up) * 90; k.eye = g.aim; k.step(dt); k.draw(c, t); g.fire = Math.max(0, g.fire - dt); if (kind === 'lasso') return;
      const cy = k.y - 26, a = Math.atan2(g.aim.y - cy, g.aim.x - k.x), sd = g.x > W() * 0.6 ? -1 : 1, kick = g.fire * 40, h = [k.x + sd * 30 + Math.cos(a) * (12 - kick), cy - 2 + Math.sin(a) * (12 - kick)]; k.arm(c, sd, h, 3); c.save(); c.translate(h[0], h[1]); c.rotate(a); if (Math.cos(a) < 0) c.scale(1, -1); c.fillStyle = PAPER; c.fillRect(-7, -8, 33, 15); poly(c, [[-4, 2], [4, 2], [1, 14], [-6, 14]], K, PAPER, 2); c.fillStyle = K; c.fillRect(-5, -6, 20, 10); c.fillStyle = kind === 'zap' ? R : Y; if (kind === 'zap') { c.fillRect(15, -4, 9, 5); } else { poly(c, [[15, -2], [25, -9], [25, 6], [15, 1]], Y, K, 1.6); } c.restore(); g.tip = [h[0] + Math.cos(a) * 25, h[1] + Math.sin(a) * 25]; }) }); };
  let turn = 0; const near = () => posse[turn++ % posse.length], gone = el => () => { el.style.visibility = 'hidden'; };
  s.zap = (el, at) => { const r = el.getBoundingClientRect(), cx = clamp(r.left + r.width / 2, 20, W() - 20), cy = clamp(r.top + r.height / 2, 10, H() - 80), g = near(cx), d = g.x < cx ? 1 : -1, N = clamp(Math.round(r.width * r.height / 900), 24, 90), P = Array.from({ length: N }, () => { const u = Math.random(); return { u, x: d > 0 ? r.left + u * r.width : r.right - u * r.width, y: r.top + Math.random() * r.height, z: rnd(3, 7), vx: rnd(-60, 60) + d * 90, vy: rnd(-190, 40), c: any([K, K, K, R, B, Y]), a: rnd(0, 3) }; }), css = el.style.cssText; let v = 0;
    J.push({ el, at: at + 0.07, len: 0.24, css, move: u => { v = u; el.style.clipPath = d > 0 ? `inset(-8px -8px -8px ${u * 100}%)` : `inset(-8px ${u * 100}% -8px -8px)`; }, end: gone(el) });
    J.push({ at, len: 0.85, on1: false, move: u => { if (u < 0.05) g.fire = 0.12; if (u < 0.3) g.aim = { x: cx, y: cy }; }, draw: (c, t, u) => { const z = u * 0.85; if (z < 0.3 && g.tip) { const x = d > 0 ? r.left + v * r.width : r.right - v * r.width, w = 1 + Math.sin(t * 90) * 0.4; line(c, [g.tip, [clamp(x, 0, W()), cy]], PAPER, 11); line(c, [g.tip, [clamp(x, 0, W()), cy]], R, 6.5 * w); line(c, [g.tip, [clamp(x, 0, W()), cy]], Y, 2); disc(c, clamp(x, 0, W()), cy, 8 * w, Y); } P.forEach(q => { const f = z - 0.07 - q.u * 0.24; if (f < 0 || f > 0.5) return; const m = q.z * (1 - f / 0.5); c.save(); c.translate(q.x + q.vx * f, q.y + q.vy * f + 420 * f * f); c.rotate(q.a + f * 9); c.fillStyle = q.c; c.fillRect(-m / 2, -m / 2, m, m); c.restore(); }); } }); };
    s.shrink = (el, at) => { const r = el.getBoundingClientRect(), cx = clamp(r.left + r.width / 2, 20, W() - 20), cy = clamp(r.top + r.height / 2, 10, H() - 80), g = near(cx), css = el.style.cssText, o = `${cx - r.left}px ${cy - r.top}px`; let v = 0;
    J.push({ el, at: at + 0.05, len: 0.42, css, move: u => { v = u; const z = Math.max(0.02, (1 - u) ** 1.7 * (1 + Math.sin(u * 26) * 0.1 * (1 - u))); el.style.transformOrigin = o; el.style.transform = `scale(${z}) rotate(${u * u * 1.4}rad)`; }, end: gone(el) });
    J.push({ at, len: 0.62, move: u => { if (u < 0.05) g.fire = 0.1; if (u < 0.75) g.aim = { x: cx, y: cy }; }, draw: (c, t, u) => { if (!g.tip) return; const [x, y] = g.tip, a = Math.atan2(cy - y, cx - x), D = Math.hypot(cx - x, cy - y); if (u < 0.76) for (let i = 0; i < 9; i++) { const q = ((i / 9 + t * 2.6) % 1), m = 5 + q * Math.min(30, r.height * 0.4) * (1 - v * 0.8); c.beginPath(); c.ellipse(x + Math.cos(a) * D * q, y + Math.sin(a) * D * q, m * 0.35, m, a, 0, TAU); c.strokeStyle = PAPER; c.lineWidth = 6; c.stroke(); c.strokeStyle = [B, Y, R][i % 3]; c.lineWidth = 3; c.stroke(); } else { const z = (u - 0.76) / 0.24; for (let i = 0; i < 7; i++) { const b = i * TAU / 7; line(c, [[cx + Math.cos(b) * (4 + 12 * z), cy + Math.sin(b) * (4 + 12 * z)], [cx + Math.cos(b) * (7 + 20 * z), cy + Math.sin(b) * (7 + 20 * z)]], K, 2.4 * (1 - z) + 0.4); } } } }); };
  s.lasso = (el, at) => { const r = el.getBoundingClientRect(), cx = clamp(r.left + r.width / 2, 20, W() - 20), cy = clamp(r.top + r.height / 2, 10, H() - 80), g = near(cx), d = g.x < W() / 2 ? -1 : 1, css = el.style.cssText, X = d < 0 ? -r.right - 60 : W() - r.left + 60, Yd = Math.min(H() - cy, 260); let v = 0, x = 0, y = 0;
    const L = 0.62; J.push({ el, at, len: L, css, move: u => { g.aim = { x: cx, y: cy }; v = clamp((u - 0.4) / 0.6, 0, 1); const e = v * v; x = X * e; y = Yd * v * e - 26 * Math.sin(v * Math.PI); tf(el, x, y, d * v * 0.5); }, end: gone(el), draw: (c, t, u) => { if (u >= 1) return; const h = [g.x - d * 26, g.k.y - 46], z = clamp(u / 0.32, 0, 1), lx = h[0] + (cx - h[0]) * z + x, ly = h[1] + (cy - h[1]) * z - Math.sin(z * Math.PI) * 60 + y, m = Math.min(r.width * 0.34, 70) * (v > 0 ? 0.8 : 0.4 + 0.6 * z), q = Math.min(r.height * 0.6, 26); g.k.arm(c, -d, h, 3); const rope = (col, w) => { curve(c, h, [(h[0] + lx) / 2, Math.min(h[1], ly) + (v > 0 ? 40 : 90 * Math.sin(t * 9))], [lx, ly + q], col, w); c.beginPath(); c.ellipse(lx, ly, m, q, Math.sin(t * 14) * 0.12, 0, TAU); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }; rope(PAPER, 8); rope(K, 4.6); rope(HAT, 2.4); } }); };
  s.carry = (el, at) => { const r = el.getBoundingClientRect(), d = r.left + r.width / 2 < W() / 2 - 1 || (r.width > W() * 0.7 && J.length % 2) ? -1 : 1, D = d < 0 ? -r.right - 30 : W() - r.left + 30, m = [0.22, 0.78].map(q => ({ q, k: guy() })), n = r.width > 200 ? 2 : 1; let x = D, y = -31;
    job(el, at, 0.85, u => { const v = Math.min(1, u / 0.86); x = D * (1 - v) ** 1.35; y = v < 1 ? -31 - Math.abs(Math.sin(u * 34)) * 3 : -31 * (1 - ((u - 0.86) / 0.14) ** 2); tf(el, x, y); }, (c, t, u, late, dt) => m.slice(0, n).forEach((o, i) => { const k = o.k; if (late > 0) { if (!o.off) { o.off = true; k.hop(16).glad = 2; } k.x += d * 760 * dt; k.step(dt); } else k.x = r.left + r.width * (n < 2 ? 0.5 : o.q) + x; k.tx = k.x; k.y = r.bottom + 4; k.draw(c, t); if (!late) [-1, 1].forEach(e => k.arm(c, e, [k.x + e * 13, r.bottom + y + 1], 2.6)); }), 0.9); };
  s.unroll = (P, at) => { // the list comes on a roll of paper: a few critters run on top of it, log-rolling it down the page
    const R0 = P.map(e => e.getBoundingClientRect()), a = Math.max(-14, Math.min(...R0.map(r => r.left)) - 22), b = Math.min(W() + 14, Math.max(...R0.map(r => r.right)) + 22), len = 1.25, n = W() < 700 ? 2 : 3, m = [0, 1, 2].slice(0, n).map(i => guy({ w: 34, h: 34, c: [B, Y, R][i], shape: ['half', 'rect', 'circ'][i] })); let y = -60, rad = 30;
    const at2 = u => -60 + (H() + 140) * u * (0.72 + 0.28 * u);
    J.push({ at, len, move: u => { y = at2(u); rad = 30 - 13 * u; }, draw: (c, t, u) => {
      const w = b - a, spin = y / rad; c.fillStyle = PAPER; c.fillRect(a - 3, y - rad - 3, w + 6, rad * 2 + 6); c.fillStyle = '#fffdf6'; c.fillRect(a, y - rad, w, rad * 2); c.save(); c.beginPath(); c.rect(a, y - rad, w, rad * 2); c.clip();
      for (let i = 0; i < 6; i++) { const q = ((spin + i * TAU / 6) % TAU + TAU) % TAU; if (q > Math.PI) continue; const z = y - Math.cos(q) * rad, l = [0.62, 0.34, 0.5, 0.72, 0.42, 0.56][i]; line(c, [[a + 70, z], [a + 70 + (w - 150) * l, z]], i % 3 ? DIM : K, 2.6 * Math.sin(q) + 0.3); disc(c, a + 44, z, 7 * Math.sin(q), [R, B, Y][i % 3]); } c.restore();
      line(c, [[a, y - rad], [b, y - rad]], K, 2.5); line(c, [[a, y + rad], [b, y + rad]], K, 2.5); [a, b].forEach((x, i) => { c.beginPath(); c.ellipse(x, y, 9, rad, 0, 0, TAU); c.fillStyle = '#fffdf6'; c.fill(); c.strokeStyle = K; c.lineWidth = 2.5; c.stroke(); c.beginPath(); for (let q = 0; q < 14; q++) { const f = q / 13, g = spin + f * 9; c.lineTo(x + Math.cos(g) * 7 * f, y + Math.sin(g) * rad * 0.8 * f); } c.lineWidth = 1.5; c.stroke(); });
      m.forEach((k, i) => { const x = a + w * ((i + 0.5) / n) + Math.sin(t * 5 + i * 2) * 12; k.x = x; k.y = y - rad + 2; k.rot = Math.sin(t * 8 + i * 2) * 0.16; k.draw(c, t + i * 0.07); [-1, 1].forEach(e => k.arm(c, e, [x + e * (27 + Math.sin(t * 9 + i + e) * 2), k.y - k.h * 0.75 + Math.sin(t * 11 + i * 2 + e * 1.4) * 9], 2.8)); }); } });
    P.forEach((el, i) => { const r = R0[i]; let up = false; job(el, at, len, () => { el.style.clipPath = `inset(-12px -12px ${y >= r.bottom ? -12 : Math.max(0, r.bottom - y)}px -12px)`; if (!up && y > r.bottom) { up = true; const cv = el.querySelector('canvas'); if (cv && cv._s) cv._s.cr.forEach(k => { if (k.legs && !k.air) k.hop(11); }); } }); });
  };
  s.wire = (el, at) => { const r = el.getBoundingClientRect(), D = -r.bottom - 70, k = guy({ run: false, w: 24, h: 24 }), n = r.width > 260 ? [0.12, 0.88] : [0.5]; let y = D, up = 0;
    job(el, at, 0.8, u => { const v = u < 0.8 ? ease(u / 0.8) : 1 - Math.sin((u - 0.8) / 0.2 * Math.PI) * 0.012 * 500 / Math.max(200, -D); y = D * (1 - v); tf(el, 0, y, Math.sin(u * 9) * 0.012 * (1 - u)); }, (c, t, u, late, dt) => { if (late) up += 1100 * dt; const z = r.top + y - up, x = r.left + r.width / 2; if (z < -60) return; if (!late) n.forEach(q => { const a = r.left + r.width * q; line(c, [[x, z - 30], [a, z + 2]], PAPER, 5); line(c, [[x, z - 30], [a, z + 2]], K, 2); }); line(c, [[x, -5], [x, z - 28]], PAPER, 5); line(c, [[x, -5], [x, z - 28]], K, 2); k.x = x; k.y = z - 8; k.glad = late ? 1 : 0; k.draw(c, t); [-1, 1].forEach(e => k.arm(c, e, [x + e * 1.5, z - 46 + e * 3], 2.4)); }, 0.8); };
  const tube = (c, x, y, w, h, col = B) => { if (h < 1) return; c.fillStyle = PAPER; c.fillRect(x - w / 2 - 9, y - h - 3, w + 18, h + 6); c.fillStyle = K; c.fillRect(x - w / 2 - 6, y - h, w + 12, Math.min(18, h)); c.fillRect(x - w / 2, y - h, w, h); c.fillStyle = col; c.fillRect(x - w / 2 - 3.5, y - h + 2.5, w + 7, Math.min(13, Math.max(0, h - 4))); if (h > 20) c.fillRect(x - w / 2 + 2.5, y - h + 18, w - 5, h - 18); c.fillStyle = PAPER; c.fillRect(x - w * 0.32, y - h + 5, 4, Math.min(8, Math.max(0, h - 8))); if (h > 26) c.fillRect(x - w * 0.32, y - h + 21, 4, h - 24); };
  s.tube = tube;
  s.pipe = (el, at) => { const r = el.getBoundingClientRect(), w = clamp(r.width * 0.42, 44, 120), x = r.left + Math.min(r.width / 2, 190), col = any([B, Y, R]); let h = 0; J.push({ at: at - 0.2, len: 0.2, move: u => { h = 34 * ease(u); } });
    job(el, at, 0.5, u => { const v = back(u); tf(el, 0, r.height * (1 - v)); el.style.clipPath = `inset(-30px -10px ${Math.max(0, 1 - v) * 100}% -10px)`; }, null, 0); J.push({ at: at - 0.2, len: 1.1, draw: (c, t, u) => tube(c, x, r.bottom + 34, w, u > 0.72 ? 34 * (1 - ease((u - 0.72) / 0.28)) : h, col) }); };
  s.grow = (el, at) => { const r = el.getBoundingClientRect(); job(el, at, 0.45, u => { const v = back(u); tf(el, 0, r.height * (1 - v)); el.style.clipPath = `inset(-20px -10px ${Math.max(0, 1 - v) * 100}% -10px)`; }); };
  s.sign = (a, b, at, len, sign, landed) => { const m = [guy({ run: false, w: 24, h: 24, c: B }), guy({ run: false, w: 22, h: 22, c: Y, shape: 'rect' })], io2 = u => u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2; let v = 0; J.push({ at, len, end: landed, move: u => { v = io2(u); }, draw: (c, t, u, late) => { if (late) return; const q = z => a[z] + (b[z] - a[z]) * v, w = q('width'), k = w / 452, x = q('left'), y = q('top') - Math.sin(v * Math.PI) * 26, y0 = y + 44 * k; m.forEach((g, i) => { const gx = x + w * (i ? 0.17 : 0.43); line(c, [[gx, -5], [gx, y0 + (i ? 0 : 6 * k)]], K, 2); g.x = gx; g.y = y0 - 4; g.glad = 1; g.draw(c, t); [-1, 1].forEach(e => g.arm(c, e, [gx + e * 1.5, y0 - 38 + e * 3], 2.4)); }); c.save(); c.translate(x, y); c.scale(k, k); sign.under(c, t, false); c.restore(); } }); };
  s.leap = (from, to, land, at) => { const k = guy({ w: 26, h: 24, c: R, shape: 'half', run: false, glad: 9 }), P = [W() * 0.5, H() * 0.62], Q = [W() * 0.5 + Math.min(150, W() * 0.28), H() * 0.62], arc = (a, b, u, h) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 4 * h * u * (1 - u)]; // off the tab, down one pipe, up another, and onto the next tab
    J.push({ at, len: 1.5, always: true, draw: (c, t, u, late) => { if (late) return; const z = u * 1.5, ph = clamp(z / 0.15, 0, 1) * clamp((1.5 - z) / 0.2, 0, 1), th = 74 * ph, floor = H() * 0.62 + 40; const show = (x, y, r) => { k.x = x; k.y = y; k.rot = r; k.draw(c, t); [-1, 1].forEach(e => k.arm(c, e, [x + e * 19, y - 34], 2.4)); };
      c.save(); if (z < 0.5) { const [x, y] = arc(from, [P[0], P[1] - 20], z / 0.5, 60); show(x, y, z / 0.5 * TAU); } else if (z > 0.85 && z < 1.35) { const [x, y] = arc([Q[0], Q[1]], to, (z - 0.85) / 0.5, 70); show(x, y, 0); } else if (z >= 1.35) show(to[0], to[1], 0); else if (z < 0.62) { c.beginPath(); c.rect(0, 0, W(), floor - th + 2); c.clip(); show(P[0], P[1] - 20 + (z - 0.5) * 520, 0); } c.restore(); tube(c, P[0], floor, 50, th, B); tube(c, Q[0], floor, 50, th, Y); } }); };
  s.tow = (el, at) => { const r = el.getBoundingClientRect(), g = sled(), D = W() - r.left + 40; let x = D; job(el, at, 1, u => { x = D * (1 - ease(u)); el.style.zIndex = 1; tf(el, x, 0, Math.sin(u * 30) * 0.006 * (1 - u)); }, (c, t, u, late, dt) => { if (late) x -= 900 * dt; g.step(dt); g.draw(c, r.left + x, r.bottom - 18, t); }, 0.8); };
  s.step = dt2 => { s.t += dt2; if (!over) return; T += dt2; s.dt = dt2; J.forEach(j => { if (T < j.at || j.fin) return; const u = Math.min(1, (T - j.at) / j.len); if (!j.on) { j.on = true; if (j.el) j.el.style.visibility = 'visible'; } if (j.move) j.move(u); if (u >= 1) { j.fin = true; if (j.end) j.end(); else if (j.el) j.el.style.cssText = j.css; } }); if (J.every(j => T > j.at + j.len + (typeof j.more === 'number' ? j.more : 0))) { const f = over; s.stop(); f(); } };
  let was = 0; s.over = (c, t) => { const dt = clamp(T - was, 0, 0.05); was = T; J.forEach(j => { if (!j.draw || T < j.at || T > j.at + j.len + (j.more || 0)) return; const u = Math.min(1, (T - j.at) / j.len); j.draw(c, t, u, j.fin ? T - j.at - j.len || 1e-6 : 0, dt); }); };
};
ACTS.washline = s => { // the filters hang on lines: somebody runs each line out, and somebody sits on whatever is picked
  s.floor = 0; s.own = true; s.auto = null; const box = s.cv.parentNode, O = new Map(); let rows = [], open = false, shut = null, turn = 0;
  const of = el => { if (!O.has(el)) O.set(el, { rot: 0, v_rot: 0, on: false, k: new Crit({ w: 19, h: 18, c: FOUR[turn % 3], shape: ['circ', 'half', 'tri', 'rect'][turn++ % 4], edge: 3 }) }); return O.get(el); };
  s.lay = () => { const old = rows; rows = []; [...box.querySelectorAll('button, a')].filter(b => !b.hidden).forEach(b => { let r = rows.find(r => Math.abs(r.top - b.offsetTop) < 8); if (!r) { const i = rows.length; r = old[i] || { p: 0, k: new Crit({ w: 24, h: 24, c: FOUR[(i + 1) % 4], shape: ['rect', 'circ', 'half', 'tri'][i % 4], edge: 3 }) }; r.top = b.offsetTop; r.L = []; rows.push(r); } r.L.push({ el: b, x: b.offsetLeft + b.offsetWidth / 2, w: b.offsetWidth }); }); if (nap) rows.forEach(r => { r.p = 1; }); show(); if (nap && s.pre) s.pre(0); };
  const end = () => s.W - 15, show = () => rows.forEach(r => r.L.forEach(q => { const o = of(q.el), on = r.p * end() >= q.x - 4; if (on !== o.on) { o.on = on; o.v_rot = on ? rnd(3, 6) * any([-1, 1]) : 0; } q.el.style.visibility = on ? '' : 'hidden'; }));
  s.toggle = (v, done) => { open = v; shut = v ? null : done; if (nap) { rows.forEach(r => { r.p = 1; }); show(); if (!v) done(); } else if (v) rows.forEach((r, i) => { r.p = Math.min(r.p, 0); r.wait = i * 0.05; }); };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (b) of(b).v_rot += any([-1, 1]) * 5; });
  s.pre = dt => { rows.forEach(r => { r.wait = Math.max(0, (r.wait || 0) - dt); const was = r.p; if (!r.wait) r.p = clamp(r.p + (open ? 1 : -1.7) * dt * Math.max(1.9, 1150 / s.W), 0, 1); r.k.run = r.p !== was; r.k.x = r.k.tx = 8 + r.p * (end() - 8); r.k.y = r.top + 23; r.k.step(dt); if (r.p === 1 && was < 1) { r.k.hop(8).glad = 1; } });
    show(); rows.forEach(r => r.L.forEach(q => { const o = of(q.el); spring(o, 'rot', 0, dt, 70, 3.2); q.el.style.transform = nap || Math.abs(o.rot) + Math.abs(o.v_rot) < 0.004 ? '' : `rotate(${o.rot}rad)`; const pick = q.el.getAttribute('aria-pressed') === 'true'; if (pick && !o.pick && o.on && !nap) { o.k.z = 26; o.k.air = true; o.k.vz = 60; o.k.glad = 1.4; } o.pick = pick; o.k.x = o.k.tx = q.x; o.k.y = r.top + 2; o.k.step(dt); }));
    if (!open && shut && rows.every(r => r.p <= 0)) { const f = shut; shut = null; f(); } };
  s.over = (c, t, nap) => rows.forEach(r => { if (!open && r.p <= 0) return; const y = r.top + 1, x = r.k.x, m = r.k.y - 21; line(c, [[3, y - 7], [3, y + 7]], K, 3.5); [[PAPER, 5], [K, 2]].forEach(z => curve(c, [3, y], [x / 2, y + 5 * r.p], [x - 7, m], ...z)); r.k.draw(c, t, nap); r.k.arm(c, -1, [x - 9, m], 2.4); r.k.arm(c, -1, [x - 5, m + 1], 2.4);
    r.L.forEach((q, i) => { const o = of(q.el); if (!o.on) return; if (!o.pick) [-1, 1].forEach(e => { const px = q.x + e * Math.min(q.w * 0.3, 30); c.fillStyle = PAPER; c.fillRect(px - 4, y - 6, 8, 14); c.fillStyle = [R, B, Y][i % 3]; c.fillRect(px - 2.5, y - 4.5, 5, 11); }); else o.k.draw(c, t, nap); }); });
};
ACTS.tagger = s => { // holds up the tag beside the heading; it turns red once something is picked
  s.floor = 0; s.own = true; s.auto = [2.5, 6]; const k = s.add({ x: 15, y: 44, w: 24, h: 24, c: B, shape: 'half' }), a = s.val(0, 80, 5), b = s.cv.closest('button'); s.act = () => { a.v_v = any([-5, 5]); k.hop(5); };
  s.over = (c, t, nap) => { const on = b.classList.contains('picked'); k.draw(c, t, nap); const h = [31, 27]; c.save(); c.translate(h[0], h[1] - k.z); c.rotate(a.v * 0.5 + 0.1); line(c, [[0, 4], [0, -8]], K, 1.6); poly(c, [[0, -24], [7, -18], [7, -4], [-7, -4], [-7, -18]], on ? R : Y, K, 1.7); disc(c, 0, -18, 1.9, PAPER); c.restore(); k.arm(c, 1, [h[0], h[1] + 3 - k.z], 2.4); };
};
// Section titles, from the same kit as the sign. [width, solid part, stroked part, living part: x, y, w, h, shape, colour]
const KIT = {
  P: [73, 'M0 0H30V100H0Z', '', [48, 60, 36, 60, 'bowl', B]], A: [96, 'M48 0L96 100H75L48 44L21 100H0Z', '', [48, 100, 54, 56, 'tri', Y]], E: [66, 'M0 0H66V25H30V38H58V62H30V75H66V100H0Z'], R: [81, 'M0 0H30V100H0ZM30 60H51L81 100H46L30 78Z', '', [48, 60, 36, 60, 'bowl', R]],
  S: [68, '', 'M65 13.5H33A18.25 18.25 0 0 0 33 50H36A18.25 18.25 0 0 1 36 86.5H3'], B: [74, 'M0 0H30V100H0ZM30 49H48A25.5 25.5 0 0 1 48 100H30Z', '', [50, 49, 40, 49, 'bun', B]], L: [62, 'M0 0H30V74H62V100H0Z'], O: [100, '', '', [50, 100, 100, 100, 'circ', R]], G: [101, 'M54 44H100V50A50 50 0 0 1 96.5 68H54Z', 'M78 26.5A36.5 36.5 0 1 0 86.5 50'],
  U: [73, '', 'M13.5 0V63.5A23 23 0 0 0 59.5 63.5V0', [36.5, 18, 27, 27, 'circ', Y]], T: [84, 'M0 0H84V30H57V100H27V30H0Z'], F: [62, 'M0 0H62V25H30V41H56V65H30V100H0Z'], N: [88, 'M50 46L58 53V0H88V100H50Z', '', [25, 100, 50, 100, 'peak', R]] };
ACTS.title = s => { // capitals come alive, small letters are solid
  s.floor = 0; s.own = true; s.auto = [2.5, 6]; let x = 4; const T = 34, L = [...s.cv.dataset.text].map((ch, i, a) => { const [w, d, st, v] = KIT[ch.toUpperCase()], pair = ((a[i - 1] || '') + ch).toUpperCase(); if (i) x += pair === 'PA' ? -8 : pair === 'AP' || pair === 'AB' ? 5 : 10; const l = { x, d: new Path2D(d), st: st && new Path2D(st) }; if (v) { const k = new Crit({ x: v[0], y: v[1], w: v[2], h: v[3], shape: v[4], c: ch === ch.toUpperCase() ? v[5] : K, legs: ch === 'U' }); if (ch === 'u') return x += w, l; k.blind = ch !== ch.toUpperCase(); l.k = k; if (!k.blind) { k.x0 = x; s.cr.push(k); } } x += w; return l; });
  s.W = x + 4; s.H = 136; s.cv.style.width = `calc(var(--cap) * ${s.W / 100})`; s.cv.style.aspectRatio = `${s.W}/136`;
  s.act = p => { if (p) s.cr.forEach((k, i) => s.after(i * 0.1, () => { k.hop(rnd(16, 26)).glad = 1; })); else if (s.cr.length) any(s.cr).hop(rnd(6, 13)); };
  s.step = (dt, p, nap) => { s.t += dt; const due = s.q.filter(e => e.at <= s.t); s.q = s.q.filter(e => e.at > s.t); due.forEach(e => e.f()); if (!nap && (s.next -= dt) < 0) { s.next = rnd(...s.auto); s.act(); } s.cr.forEach(k => k.step(dt, p && { x: p.x - k.x0, y: p.y - T })); };
  s.over = (c, t, nap) => { c.save(); c.translate(0, T); L.forEach(l => { c.save(); c.translate(l.x, 0); if (l.k && l.k.legs) l.k.draw(c, t, nap); c.fillStyle = K; c.fill(l.d); if (l.st) { c.lineCap = 'butt'; c.lineJoin = 'miter'; c.strokeStyle = K; c.lineWidth = 27; c.stroke(l.st); c.lineCap = c.lineJoin = 'round'; } if (l.k && !l.k.legs) { l.k.draw(c, t, nap); if (l.k.blind) { c.fillStyle = K; c.fillRect(26, 0, 8, 58); } } c.restore(); }); c.restore(); };
};
ACTS.badge = s => { // the finished sign, small
  s.floor = 0; s.own = true; s.auto = [1.6, 4]; const L = LOGO.map(q => { const v = q[7]; return { d: new Path2D(q[0]), k: v && s.add({ x: v[0], y: v[1], w: v[2], h: v[3], shape: v[4], c: v[5], legs: false }) }; });
  s.act = p => { p ? s.cr.forEach((k, i) => s.after(i * 0.07, () => { k.hop(18).glad = 1; })) : any(s.cr).hop(12); };
  s.under = (c, t, nap) => { c.save(); c.translate(6, 44); L.forEach(l => { c.fillStyle = K; c.fill(l.d); if (l.k) l.k.draw(c, t, nap); }); c.restore(); };
};
const root = document.documentElement, mq = matchMedia('(prefers-reduced-motion: reduce)'), stages = [], seen = new Set(); let nap = mq.matches, ptr = null, last = 0, raf = 0;
const io = new IntersectionObserver(es => { es.forEach(e => { const s = e.target._s; if (e.isIntersecting) { seen.add(s); fit(s); s.paintNow(); } else seen.delete(s); }); wake(); }, { rootMargin: '60px' });
function fit(s) { const r = s.cv, d = Math.min(2, devicePixelRatio || 1); if (!r.clientWidth) return; const w = Math.round(r.clientWidth * d), h = Math.round(r.clientHeight * d); // layout size, so a zoom in progress doesn't count
  if (s.cv.width !== w || s.cv.height !== h) { s.cv.width = w; s.cv.height = h; } }
function mount(cv) {
  const f = ACTS[cv.dataset.act], s = new Stage(cv), size = (cv.dataset.size || '120x90').split('x'); if (!f) return;
  s.H = +size[1]; s.W = size[0] === 'auto' ? Math.max(280, cv.getBoundingClientRect().width || 900) * s.H / (cv.getBoundingClientRect().height || s.H) : +size[0]; s.floor = f.floor;
  if (size[0] === 'fit') { const r = cv.getBoundingClientRect(); s.W = r.width; s.H = r.height; new ResizeObserver(() => { const r = cv.getBoundingClientRect(); if (r.width < 2 || cv.closest('.walking')) return; s.W = r.width; s.H = r.height; fit(s); if (s.lay) s.lay(); if (nap) s.paintNow(); }).observe(cv); }
  f(s); for (let i = 0; i < 20; i++) s.step(1 / 60, null, true);
  s.paintNow = () => { const c = s.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); const k = cv.width / s.W; c.setTransform(k, 0, 0, k, 0, 0); s.paint(nap); };
  s.local = p => { const r = cv.getBoundingClientRect(); return { x: (p.x - r.left) / r.width * s.W, y: (p.y - r.top) / r.height * s.H }; };
  s.poke = p => { if (!s.act) return; if (nap) { s.act(p); for (let i = 0; i < 900; i++) s.step(1 / 180, null, true); s.paintNow(); } else { s.act(p); s.next = rnd(4, 8); } };
  cv._s = s; stages.push(s); io.observe(cv); return s;
}
function tick(now) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
  seen.forEach(s => { const p = ptr ? s.local(ptr) : null; for (let i = 0; i < 3; i++) s.step(dt / 3, p, nap); s.paintNow(); });
  raf = nap || !seen.size ? 0 : requestAnimationFrame(tick);
}
function wake() { if (!raf && !nap && seen.size) { last = 0; raf = requestAnimationFrame(tick); } }
function setNap(v) { nap = v; if (nap) seen.forEach(s => { for (let i = 0; i < 300; i++) s.step(1 / 180, null, true); s.paintNow(); }); wake(); }
// ---------- one act per paper (120 x 90, floor at 80); the ones not here are in stage.js ----------
const dashed = (c, f, d = [3, 4]) => { c.setLineDash(d); f(); c.setLineDash([]); };
const say = (c, s, x, y, z = 13, col = K) => { c.fillStyle = col; c.font = `${z}px 'Libre Caslon Text', Georgia, serif`; c.textAlign = 'center'; c.fillText(s, x, y); };
const box = (c, x, y, w, h, col, edge) => { if (col) { c.fillStyle = col; c.fillRect(x - w / 2, y - h, w, h); } if (edge) { c.strokeStyle = edge; c.lineWidth = 2; c.strokeRect(x - w / 2, y - h, w, h); } };
const topOf = k => k.y - k.z - k.lift - k.h, shuffle = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
const star = (c, x, y, r, col = Y) => { const P = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; P.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } poly(c, P, col); c.strokeStyle = K; c.lineWidth = 1.3; c.stroke(); };
const arrowTo = (c, a, b, col = K, w = 2.4) => { const q = Math.atan2(b[1] - a[1], b[0] - a[0]), h = 7; line(c, [a, [b[0] - h * 0.7 * Math.cos(q), b[1] - h * 0.7 * Math.sin(q)]], col, w); poly(c, [b, [b[0] - h * Math.cos(q - 0.5), b[1] - h * Math.sin(q - 0.5)], [b[0] - h * Math.cos(q + 0.5), b[1] - h * Math.sin(q + 0.5)]], col); };

mini('fan', s => { // great expectations: at every step, look at all the next steps and not just the one you take
  const k = s.add({ x: 14, y: G, w: 20, h: 20, c: R }), X = [14, 44, 74, 104]; let i = 0, o = 0, P = []; const wob = s.val(9, 40, 9); s.auto = [1.5, 2.2];
  s.act = () => { if (o) return; if (i === 3) { i = 0; wob.to = 9; k.jumpTo(14, G, 30); return; } P = [rnd(2, 7), rnd(2, 7), rnd(2, 7)]; o = 1; k.eye = { x: X[i] + 30, y: 40 }; s.after(0.75, () => { o = 0; k.eye = null; i++; k.jumpTo(X[i], G, 12); wob.to = 9 - i * 2.9; if (i === 3) k.glad = 1.3; }); };
  s.over = (c, t, nap) => { if (o) P.forEach((r, j) => { const x = X[i] + 30, y = 38 + j * 18; dashed(c, () => line(c, [[k.x + 9, G - 18], [x - r, y]], K, 1.4), [2, 3]); disc(c, x, y, r, COL[j]); }); const a = nap ? 0 : Math.sin(t * 13) * wob.v * 0.1; line(c, [[48, 14], [72, 14]], K, 1.8); line(c, [[60, 22], [60 + 14 * Math.sin(a), 22 - 14 * Math.cos(a)]], R, 2.6); disc(c, 60, 22, 2.6, K); };
});
mini('lifeline', s => { // prune, but give the small ones a fair chance and let the survivor stand in for the rest
  const Z = [27, 21, 11, 9, 8], cr = Z.map((z, i) => s.add({ x: [16, 44, 68, 86, 103][i], y: G, w: z, h: z, c: [R, B, Y, K, R][i] })), bar = s.val(0, 60, 11); let busy = false; s.auto = [3.6, 5.2];
  s.act = () => { if (busy) return; busy = true; const w = 2 + pick([11, 9, 8]); bar.to = 1; s.seq([0.7, () => { const c = cr[w]; c.jumpTo(82, G, 30); c.glad = 1.4; [2, 3, 4].forEach(i => { if (i !== w) cr[i].size(0); }); }], [1.1, () => { bar.to = 0; cr[w].size(28); }], [3, () => { cr.forEach((c, i) => { c.size(Z[i]); c.tx = [16, 44, 68, 86, 103][i]; }); busy = false; }]); };
  s.over = c => { const y = 6 + bar.v * 50; dashed(c, () => line(c, [[56, y], [116, y]], K, 2)); poly(c, [[56, y], [62, y - 4], [62, y + 4]], K); };
});
mini('tunnel', s => { // parse the words so far, whatever is still inside the tunnel
  const N = 5, cr = Array.from({ length: N }, (_, i) => new Crit({ x: 128, y: G, w: 14, h: 14, c: FOUR[i % 4], shape: ['circ', 'rect', 'half'][i % 3] })); let n = 0; const top = s.val(0, 70, 10); s.auto = [1.1, 1.7];
  s.act = () => { if (n === N) { n = 0; cr.forEach(c => { c.tx = 134; }); top.to = 0; return; } cr[n].tx = 12 + n * 16; cr[n].hop(5); n++; top.to = n; }; s.pre = (dt, p) => cr.forEach(c => c.step(dt, p));
  s.under = (c, t, nap) => { cr.forEach(q => q.draw(c, t, nap)); c.fillStyle = K; c.beginPath(); c.moveTo(94, G); c.lineTo(94, 58); c.arc(108, 58, 14, Math.PI, 0); c.lineTo(122, G); c.closePath(); c.fill(); if (top.v > 0.3) { const a = 5, b = 4 + top.v * 16, y = 58, h = Math.min(50, (b - a) * 0.62); poly(c, [[a, y], [b, y], [b, y - h * 0.62], [(a + b) / 2 + 4, y - h]], Y); dashed(c, () => line(c, [[b, y - h * 0.62], [Math.min(116, b + 26), y - 4]], K, 1.6)); } };
});
mini('choir', s => { // an ensemble: three voices, one conductor
  const S = [[56, R, 'circ', 23], [80, B, 'half', 30], [104, Y, 'rect', 20]].map(q => s.add({ x: q[0], y: G, w: 21, h: q[3], c: q[1], shape: q[2] })), k = s.add({ x: 18, y: G, w: 21, h: 24, c: K, shape: 'half' }); let N = [], tune = 0; s.auto = [2.6, 4]; k.eye = { x: 90, y: 50 };
  s.act = () => { tune = 2.2; S.forEach(c => { c.glad = 2.2; c.v_sq = 3; }); s.after(2.2, () => { k.glad = 1; k.hop(7); }); };
  s.post = (dt, p, nap) => { tune = Math.max(0, tune - dt); if (tune && Math.random() < dt * 6) { const c = any(S); N.push({ x: c.x, y: topOf(c) - 3, l: 1, c: c.c, w: rnd(0, 6) }); } N.forEach(q => { q.y -= 22 * dt; q.l -= dt * 0.8; q.x += Math.sin(q.w + q.y * 0.2) * 12 * dt; }); N = N.filter(q => q.l > 0); };
  s.over = (c, t) => { N.forEach(q => { disc(c, q.x, q.y, 3, q.c); line(c, [[q.x + 2.6, q.y], [q.x + 2.6, q.y - 9], [q.x + 6, q.y - 6]], q.c, 1.6); }); if (tune) S.forEach((q, i) => { c.beginPath(); c.ellipse(q.x, q.y - q.lift - q.h * 0.28, 3, 1.5 + 2 * Math.abs(Math.sin(t * 9 + i)), 0, 0, TAU); c.fillStyle = K; c.fill(); }); const a = tune ? Math.sin(t * 8) * 0.8 : -0.4; line(c, [[28, 62], [38, 58]], K, 2.4); line(c, [[38, 58], [38 + 13 * Math.cos(a - 0.7), 58 + 13 * Math.sin(a - 0.7)]], R, 2); };
});
mini('codon', s => { // DNA hops in three letters at a time and pops out as an amino acid
  const m = s.add({ x: 62, y: G, w: 40, h: 34, c: K, shape: 'rect', eyeAt: 0.5 }); let I = [], n = 0, gap = 0.2, shake = 0; s.auto = null; s.act = () => { m.hop(8).glad = 1; };
  const out = () => { const q = new Crit({ x: 66, y: G, z: 34, w: 8, h: 8, tw: 25, th: 25, c: COL[n++ % 3], shape: ['tri', 'half', 'rect'][Math.floor(rnd(0, 3))] }); q.out = true; q.air = true; q.vz = 210; q.tx = 98; q.glad = 1.1; q.onland = () => { q.walk = true; q.run = true; }; I.push(q); m.v_sq = 5; m.glad = 0.8; };
  s.pre = (dt, p, nap) => { if (nap) return; gap -= dt; shake = Math.max(0, shake - dt); m.rot = shake ? Math.sin(s.t * 42) * 0.05 : 0; if (gap < 0) { gap = 4.2; const g = shuffle(FOUR); [0, 1, 2].forEach(i => { const u = new Crit({ x: -8 - i * 15, y: G, w: 13, h: 13, c: g[i], run: true }); u.i = i; I.push(u); }); }
    I.forEach(u => { if (!u.out && !u.in) { u.x += 30 * dt; u.tx = u.x; if (u.x > 27) { u.in = true; u.run = false; u.jumpTo(61, 46, 14); u.onland = () => { u.gone = true; m.v_sq = -4; if (u.i === 2) { shake = 0.7; s.after(0.7, out); } }; } } if (u.walk) { u.x += 34 * dt; u.tx = u.x; } u.step(dt, null); }); I = I.filter(u => !u.gone && u.x < 134); };
  s.own = true; s.over = (c, t, nap) => { c.save(); c.beginPath(); c.rect(2, -20, 116, 120); c.clip(); I.filter(u => u.in || (u.out && !u.walk && u.vz > 0)).forEach(u => u.draw(c, t, nap)); m.draw(c, t, nap); poly(c, [[50, topOf(m) - 7], [74, topOf(m) - 7], [68, topOf(m) + 1], [56, topOf(m) + 1]], K); I.filter(u => !(u.in || (u.out && !u.walk && u.vz > 0))).forEach(u => u.draw(c, t, nap)); c.restore(); };
});
mini('bouncer', s => { // rejection sampling has a bouncer
  const b = s.add({ x: 78, y: G, w: 28, h: 36, c: K, shape: 'rect' }); let q = null, n = 0; s.auto = null; s.act = () => { b.hop(8); }; const next = () => { const ok = Math.random() < 0.45; q = s.add({ x: -10, tx: 48, y: G, w: 19, h: 19, c: ok ? R : B, shape: ok ? 'circ' : 'rect' }); s.after(1.1, () => { if (ok) { b.glad = 1; b.hop(5); q.glad = 1; q.jumpTo(108, G, 30); s.after(0.8, () => { q.size(0); }); } else { b.v_sq = -5; b.tx = 68; s.after(0.12, () => { q.spin = 1; q.jumpTo(-24, G, 44); b.tx = 78; }); } s.after(1.5, () => { s.cr = [b]; next(); }); }); };
  next(); s.post = dt => { if (q && q.spin && q.air) q.rot -= dt * 9; b.eye = q ? { x: q.x, y: 70 } : null; }; s.under = c => { line(c, [[97, G], [97, 34], [118, 34], [118, G]], K, 2.4); box(c, 107.5, G - 1, 18, 44, Y); };
});
mini('tightrope', s => { // same rope, same average; the one with the pole wobbles far less
  const a = s.add({ x: 34, y: 42, w: 17, h: 17, c: R }), b = s.add({ x: 78, y: 42, w: 17, h: 17, c: B }); s.floor = 0; let kick = 0, d = 1; s.act = () => { kick = 1; }; s.auto = [2, 4];
  s.pre = (dt, p, nap) => { kick *= 1 - dt * 0.8; if (a.x > 62) d = -1; if (a.x < 22) d = 1; if (!nap) { a.tx = a.x + d * 1.6; b.tx = b.x + d * 1.6; } const w = nap ? 0 : 1; a.rot = w * Math.sin(s.t * 5.5) * (0.3 + 0.35 * kick); b.rot = w * Math.sin(s.t * 3) * 0.05; b.glad = kick > 0.4 ? 0.2 : b.glad; };
  s.under = c => { curve(c, [4, 38], [60, 47], [116, 38], K, 2.2); line(c, [[4, 38], [4, 84]], K, 3); line(c, [[116, 38], [116, 84]], K, 3); }; s.over = (c, t, nap) => { const y = b.y - 11, q = b.rot; line(c, [[b.x - 25 * Math.cos(q), y - 25 * Math.sin(q) + 3], [b.x, y], [b.x + 25 * Math.cos(q), y + 25 * Math.sin(q) + 3]], K, 2.2); if (!nap) [-1, 1].forEach(i => curve(c, [a.x + i * 7, 32], [a.x + i * 14, 28 + Math.sin(s.t * 14 + i) * 9], [a.x + i * 17, 22 + Math.sin(s.t * 14 + i) * 10], K, 2)); };
});
mini('slots', s => { // the tree is fixed in advance; find words that fit it
  const T = [[60, 28], [36, 52], [84, 52], [22, 80], [50, 80], [98, 80]], E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], sh = ['rect', 'circ', 'rect', 'circ', 'tri', 'half'], cr = T.map((q, i) => s.add({ x: -14, y: q[1], w: 0, h: 0, c: FOUR[i % 4], shape: sh[i], legs: false })); let n = 0; s.floor = 0; s.auto = [0.7, 1.2];
  s.act = () => { if (n === 6) { n = 0; cr.forEach(c => c.size(0)); return; } const c = cr[n]; c.x = T[n][0] < 60 ? -10 : 130; c.jumpTo(T[n][0], T[n][1], 16).size(17); c.glad = 0.6; if (++n === 6) s.after(0.6, () => cr.forEach(q => { q.hop(6).glad = 1; })); };
  s.under = c => { E.forEach(e => line(c, [[T[e[0]][0], T[e[0]][1]], [T[e[1]][0], T[e[1]][1] - 17]], K, 2)); T.forEach((q, i) => { c.save(); c.translate(q[0], q[1]); c.beginPath(); SHAPE[sh[i]](c, 18, 18); c.fillStyle = PAPER; c.fill(); c.strokeStyle = K; c.lineWidth = 1.5; dashed(c, () => c.stroke(), [2, 3]); c.restore(); }); };
});
mini('roundtrip', s => { // encode, then decode: you should get back what you put in
  let x = -20, sq = 0; const k = new Crit({ c: B, shape: 'rect' }), cut = s.val(0, 120, 14); s.auto = null; s.act = () => { sq = 1; };
  s.pre = (dt, p, nap) => { if (!nap) x += 24 * dt; if (x > 145) x = -25; cut.to = x > 38 && x < 82 ? 1 : 0; sq = Math.max(0, sq - dt); k.x = x; k.y = 66; k.glad = x > 88 ? 0.2 : 0; k.step(dt, p); };
  s.under = (c, t, nap) => { c.save(); c.beginPath(); c.rect(2, 0, 116, 90); c.clip(); const g = cut.v * 5, W0 = [13, 7, 14]; let u = x - 17 - g; W0.forEach((w, i) => { const y = G - 5 - (cut.v > 0.3 && !nap ? Math.abs(Math.sin(t * 9 + i * 1.3)) * 5 : 0) - sq * 8 * Math.abs(Math.sin(sq * 9 + i)); c.fillStyle = cut.v > 0.5 ? COL[i] : B; c.fillRect(u, y - 20, w + (cut.v > 0.3 ? 0 : 0.6), 20); line(c, [[u + w / 2, y], [u + w / 2, G - 1]], K, 1.8); if (cut.v > 0.5) face(c, u + w / 2, y - 12, w > 10 ? 2 : 1.3, k, nap); u += w + g; }); if (cut.v <= 0.5) face(c, x, G - 17, 3, k, nap); c.restore(); [36, 84].forEach(X => { c.beginPath(); c.moveTo(X - 6, G); c.lineTo(X - 6, 44); c.arc(X, 44, 6, Math.PI, 0); c.lineTo(X + 6, G); c.closePath(); c.fillStyle = K; c.fill(); }); };
});
mini('stamp', s => { // only the canonical spelling gets the stamp
  const k = s.add({ x: 60, y: 34, w: 24, h: 22, c: R, shape: 'half', legs: false }), OK = '2,1,2', P = ['2,1,2', '1,2,2', '2,2,1', '1,1,1,2']; let L = [], gap = 0, arm = 0; s.auto = null; s.act = () => { k.hop(6); };
  s.pre = (dt, p, nap) => { if (nap) return; arm = Math.max(0, arm - dt * 3); gap -= dt; if (gap < 0) { gap = 2.5; L.push({ x: -22, d: 0, p: Math.random() < 0.5 ? OK : any(P.slice(1)), v: 0 }); } L.forEach(q => { if (q.fall) { q.v += 500 * dt; q.d += q.v * dt; q.r = (q.r || 0) + dt * 3; } else q.x += 27 * dt; if (!q.seen && q.x > 60) { q.seen = true; if (q.p === OK) { q.ok = true; arm = 1; k.v_sq = -4; k.glad = 0.8; } else { q.fall = true; k.v_sq = 2; } } }); L = L.filter(q => q.x < 144 && q.d < 60); k.eye = L[0] ? { x: L.find(q => !q.seen || q.fall) ? L.find(q => !q.seen || q.fall).x : 60, y: 70 } : null; };
  s.floor = 0; s.under = c => { line(c, [[2, 78], [46, 78]], K, 2); line(c, [[74, 78], [118, 78]], K, 2); const f = L.some(q => q.fall); line(c, f ? [[46, 78], [50, 88]] : [[46, 78], [74, 78]], K, 2); c.save(); c.beginPath(); c.rect(2, 0, 116, 90); c.clip(); L.forEach(q => { c.save(); c.translate(q.x, 70 + q.d); c.rotate(q.r || 0); let x = -17; q.p.split(',').forEach((n, i) => { const w = n * 6.8; c.fillStyle = COL[i % 3]; c.fillRect(x, -7, w - 1.2, 14); x += w; }); if (q.ok) { ring(c, 0, 0, 6, K, 2); line(c, [[-3, 0], [-0.5, 2.6], [3.4, -2.6]], K, 1.8); } c.restore(); }); c.restore(); };
  s.over = c => { const y = 40 + arm * 18; line(c, [[60, 34], [60, y]], K, 4); box(c, 60, y + 5, 15, 6, K); line(c, [[44, 34], [76, 34]], K, 2); };
});
mini('reader', s => { // where do the eyes rest?
  const W0 = [9, 15, 11, 19, 8], k = s.add({ x: 60, y: G, w: 34, h: 32, c: B, shape: 'half' }), X = []; let x = 18, i = 0; W0.forEach(w => { X.push(x + w / 2); x += w + 6; }); const f = s.val(X[0], 130, 17), w = s.val(W0[0], 130, 17); s.auto = [0.5, 1.5]; s.act = () => { i = Math.random() < 0.2 && i ? i - 1 : (i + 1) % 5; f.to = X[i]; w.to = W0[i]; if (W0[i] > 16) k.v_sq = 2; }; s.pre = () => { k.eye = { x: f.v * 1.5 - 30, y: 20 }; };
  s.under = c => { W0.forEach((q, j) => { c.fillStyle = K; c.fillRect(X[j] - q / 2, 22, q, 7); }); c.strokeStyle = R; c.lineWidth = 2.4; c.strokeRect(f.v - w.v / 2 - 3, 17, w.v + 6, 17); dashed(c, () => { line(c, [[56, 53], [f.v - w.v / 2, 36]], R, 1.2); line(c, [[64, 53], [f.v + w.v / 2, 36]], R, 1.2); }, [2, 3]); };
});
mini('mechanic', s => { // hand it a correct program and get back a faster one
  const k = s.add({ x: 18, y: G, w: 23, h: 24, c: R, shape: 'half' }), GEAR = [[56, 58, 15, B], [83, 44, 13, Y], [106, 60, 11, K]]; let a = 0, v = 0.7, off = 0; s.auto = [3.4, 5]; const drop = s.val(0, 30, 8);
  s.act = () => { if (off) { off = 0; drop.to = 0; v = 0.7; return; } k.tx = 30; s.seq([0.5, () => { k.hop(12); }], [0.75, () => { off = 1; drop.to = 1; v = 6; k.glad = 2; }], [1.4, () => { k.tx = 18; }]); }; s.pre = (dt, p, nap) => { if (!nap) a += dt * v; };
  s.under = c => GEAR.forEach((q, i) => { if (i === 1 && drop.v > 0.9) return; const dx = i === 2 ? -24 * clamp(drop.v, 0, 1) : 0, dy = i === 1 ? drop.v * 60 : i === 2 ? -2 * drop.v : 0, r = q[2], A = a * (i % 2 ? -1 : 1) * 15 / r; c.save(); c.translate(q[0] + dx, q[1] + dy); c.rotate(A); c.fillStyle = q[3]; for (let j = 0; j < 8; j++) { c.rotate(TAU / 8); c.fillRect(-2.6, -r - 3, 5.2, 7); } disc(c, 0, 0, r, q[3]); disc(c, 0, 0, r * 0.3, PAPER); c.restore(); });
  s.over = c => { const x = k.x + 13, y = topOf(k) + 9; line(c, [[k.x + 9, y + 6], [x + 6, y - 7]], K, 3.4); c.beginPath(); c.arc(x + 8, y - 11, 4.4, 0.3, 4.6); c.strokeStyle = K; c.lineWidth = 2.8; c.stroke(); };
});
mini('flip', s => { // a tree that leans left learns to lean right
  const m = s.val(-1, 60, 9), cr = [0, 1, 2, 3].map(i => s.add({ x: 60, y: G, w: 17, h: 16, c: FOUR[i], shape: 'rect', legs: false })); s.auto = [2, 3.4]; s.act = () => { m.to = -m.to; cr.forEach(c => { c.v_sq = -2; }); s.after(0.7, () => { cr[3].glad = 1; }); };
  s.pre = () => cr.forEach((c, i) => { c.x = c.tx = 60 + m.v * (1.5 - i) * 21; c.y = G - 1 - i * 16.5 - (1 - Math.min(1, Math.abs(m.v))) * i * 2; }); s.under = c => { cr.forEach((q, i) => { const x = q.x - m.v * 0 + (m.v < 0 ? -1 : 1) * 20; if (i < 3) { line(c, [[q.x, q.y - 8], [q.x + Math.sign(m.v || 1) * 17, q.y - 8]], K, 2); line(c, [[q.x, q.y - 8], [cr[i + 1].x, cr[i + 1].y - 8]], K, 2); disc(c, q.x + Math.sign(m.v || 1) * 17, q.y - 8, 3.4, K); } }); };
});
mini('xray', s => { // look inside the program: types, costs, and the parts that never run
  const x = s.val(-20, 24, 9), k = s.add({ x: 60, y: G, w: 86, h: 46, c: B, shape: 'rect' }); let a = 0; s.auto = [3, 4.4]; s.act = () => { x.to = x.to > 60 ? 22 : 98; k.v_sq = 1.5; }; x.to = 22; k.eyeAt = 0.84; s.pre = dt => { a += dt * 2; k.eye = { x: x.v, y: 50 }; };
  s.over = (c, t) => { const L = x.v - 17, y = 30; c.save(); c.beginPath(); c.rect(L, 24, 34, 56); c.clip(); box(c, 60, 74, 86, 46, K); [[32, 58, 9, 1], [48, 64, 7, -1.3], [88, 58, 9, 1]].forEach(q => { c.save(); c.translate(q[0], q[1]); c.rotate(a * q[3]); for (let j = 0; j < 6; j++) { c.rotate(TAU / 6); c.fillStyle = W; c.fillRect(-1.6, -q[2] - 1.5, 3.2, 4); } ring(c, 0, 0, q[2] - 2, W, 2.4); c.restore(); }); c.save(); c.translate(69, 60); [-0.7, 0.7].forEach(q => { c.save(); c.rotate(q); line(c, [[-8, 0], [8, 0]], R, 3); c.restore(); }); c.restore(); c.restore(); c.strokeStyle = K; c.lineWidth = 3; c.strokeRect(L, 22, 34, 56); };
});
mini('puzzle', s => { // slide the pieces until the program is fast
  const X = [36, 60, 84], YY = [54, 78], P = i => [X[i % 3], YY[Math.floor(i / 3)]], goal = [0, 1, 2, 3, 4], cr = goal.map(i => s.add({ x: 0, y: 0, w: 21, h: 21, c: [R, B, Y, K, R][i], shape: 'rect', legs: false })); let at = [0, 1, 2, 3, 4, null], back = []; const near = (a, b) => (Math.floor(a / 3) === Math.floor(b / 3) && Math.abs(a - b) === 1) || Math.abs(a - b) === 3;
  const V = cr.map(() => [s.val(0, 160, 20), s.val(0, 160, 20)]), put = () => at.forEach((q, i) => { if (q !== null) { V[q][0].to = P(i)[0]; V[q][1].to = P(i)[1]; } }), move = j => { const e = at.indexOf(null); at[e] = at[j]; at[j] = null; put(); return e; }; put(); V.forEach(v => v.forEach(q => { q.v = q.to; })); const mess = () => { let last = -1; for (let i = 0; i < 6; i++) { const e = at.indexOf(null), o = [0, 1, 2, 3, 4, 5].filter(j => near(j, e) && j !== last), j = any(o); back.push(move(j)); last = e; } }; mess(); s.floor = 0; s.auto = [0.6, 0.95];
  s.act = () => { if (back.length) { move(back.pop()); if (!back.length) cr.forEach((c, i) => s.after(0.3 + i * 0.06, () => { c.hop(6).glad = 1.4; })); } else mess(); }; s.pre = () => cr.forEach((c, i) => { c.x = c.tx = V[i][0].v; c.y = V[i][1].v; }); s.under = c => { c.strokeStyle = K; c.lineWidth = 2.6; c.strokeRect(22, 30, 76, 51); };
});
mini('disco', s => { // stochastic beams: exactly two get the spotlight, chosen at random
  const cr = [16, 38, 60, 82, 104].map((x, i) => s.add({ x, y: G, w: 17, h: 17, c: FOUR[i % 4], shape: ['circ', 'rect', 'half', 'circ', 'tri'][i] })), a = s.val(16, 80, 13), b = s.val(82, 80, 13); let on = []; s.auto = [1.6, 2.6]; s.act = () => { on = shuffle([0, 1, 2, 3, 4]).slice(0, 2); a.to = cr[on[0]].x; b.to = cr[on[1]].x; s.after(0.45, () => on.forEach(i => { cr[i].glad = 1.1; cr[i].hop(9); })); }; s.post = (dt, p, nap) => { if (!nap) on.forEach(i => { if (cr[i].glad) cr[i].rot = Math.sin(s.t * 12) * 0.18; else cr[i].rot = 0; }); };
  s.under = (c, t) => { [[a, Y], [b, DIM]].forEach(q => poly(c, [[60, 18], [q[0].v - 13, G], [q[0].v + 13, G]], Y)); line(c, [[60, 0], [60, 8]], K, 2); disc(c, 60, 17, 10, K); for (let i = -1; i < 2; i++) { const x = 60 + 7 * Math.sin(t * 1.5 + i * 1.05); if (Math.cos(t * 1.5 + i * 1.05) > 0) [12, 17, 22].forEach(y => box(c, x, y + 1.6, 3, 3, W)); } };
});
const randTree = n => { const E = [], S = [0], R0 = shuffle(Array.from({ length: n - 1 }, (_, i) => i + 1)); let u = 0; const seen = new Set([0]); while (seen.size < n) { const v = Math.floor(Math.random() * n); if (v !== u && !seen.has(v)) { E.push([u, v]); seen.add(v); } u = v; } return E; }; // Aldous-Broder: a uniformly random spanning tree
mini('web', s => { // draw a whole tree at random, all trees fair game
  const P = [0, 1, 2, 3, 4, 5].map(i => [60 + 40 * Math.cos(i * TAU / 6 - Math.PI / 2), 47 + 33 * Math.sin(i * TAU / 6 - Math.PI / 2) + 9]), cr = P.map((q, i) => s.add({ x: q[0], y: q[1], w: 15, h: 15, c: FOUR[i % 4], legs: false })); let E = randTree(6), g = 5; s.floor = 0; s.auto = [2.2, 3.4]; s.act = () => { E = randTree(6); g = 0; }; s.pre = dt => { const o = Math.floor(g); g = Math.min(5, g + dt * 6); if (Math.floor(g) !== o && E[o]) cr[E[o][1]].hop(5).glad = 0.5; }; s.under = c => E.forEach((e, i) => { const u = clamp(g - i, 0, 1), a = P[e[0]], b = P[e[1]]; if (u) line(c, [[a[0], a[1] - 8], [a[0] + (b[0] - a[0]) * u, a[1] - 8 + (b[1] - a[1]) * u]], K, 2.6); });
});
mini('webavg', s => { // average over every tree at once: thick where edges are common
  const X = [14, 37, 60, 83, 106], cr = X.map((x, i) => s.add({ x, y: G, w: 16, h: 16, c: [K, R, B, Y, R][i] })), N = {}; let n = 0, last = []; s.auto = [0.25, 0.4]; const f = () => { last = randTree(5); last.forEach(e => { const k = e.slice().sort().join(); N[k] = (N[k] || 0) + 1; }); n++; if (n > 60) { n = 0; for (const k in N) delete N[k]; } }; for (let i = 0; i < 9; i++) f(); s.act = p => { if (p) for (let i = 0; i < 12; i++) f(); else f(); };
  s.under = c => { for (const k in N) { const [a, b] = k.split(',').map(Number), w = N[k] / n, y = 57, h = (X[b] - X[a]) * 0.62; c.beginPath(); c.moveTo(X[a], y); c.bezierCurveTo(X[a], y - h, X[b], y - h, X[b], y); c.strokeStyle = last.some(e => e.slice().sort().join() === k) ? R : K; c.lineWidth = 0.6 + w * 6; c.stroke(); } };
});
mini('podium', s => { // not just the best tree: the best three
  const X = [60, 30, 90], H = [30, 20, 12], cr = [R, B, K].map((c, i) => s.add({ x: X[i], y: G - H[i], w: 18, h: 18, c })); let o = [0, 1, 2]; s.auto = [2.4, 4]; s.act = () => { o = o.map(i => (i + 1) % 3); cr.forEach((c, i) => { c.jumpTo(X[o[i]], G - H[o[i]], 16); if (o[i] === 0) s.after(0.5, () => { c.glad = 1.3; c.hop(6); }); }); };
  s.under = c => X.forEach((x, i) => { box(c, x, G, 29, H[i], Y); say(c, i + 1 + '', x, G - H[i] / 2 + 5, 13); }); s.over = c => cr.forEach(k => { const y = topOf(k) - 2; line(c, [[k.x, y], [k.x, y - 7]], K, 1.8); [-1, 1].forEach(i => { line(c, [[k.x, y - 7], [k.x + i * 5, y - 2]], K, 1.6); }); [[0, -8], [-5, -2], [5, -2]].forEach(q => disc(c, k.x + q[0], y + q[1], 2, k.c)); });
});
mini('dolls', s => { // the derivative of the derivative of the derivative
  const Z = [44, 29, 18, 10], X = [28, 64, 90, 109]; let n = 4; const cr = Z.map((z, i) => s.add({ x: X[i], y: G, w: z * 0.86, h: z, c: FOUR[i], shape: 'half', legs: false })); s.auto = [0.8, 1.4]; let dir = -1;
  s.act = () => { if (dir < 0) { n--; const k = cr[n]; if (n > 0) { k.tx = 28; s.after(0.3, () => k.jumpTo(28, G, 4)); cr[n - 1].v_sq = 2; if (n === 1) { dir = 1; cr[0].glad = 1; } } } else { cr[n].jumpTo(X[n], G, 20); cr[n].glad = 0.8; cr[0].v_sq = -3; n++; if (n === 4) dir = -1; } }; s.own = true;
  s.over = (c, t, nap) => { cr.slice().reverse().forEach(k => k.draw(c, t, nap)); line(c, [[28 - cr[0].w / 2 + 1, G - 17], [28 + cr[0].w / 2 - 1, G - 17]], Y, 2.6); };
});
mini('sack', s => { // a bag relation: it matters how many times, not in what order
  const k = s.add({ x: 60, y: G, w: 46, h: 40, c: B, shape: 'half', eyeAt: 0.45 }); let D = [], n = 0; s.auto = [0.8, 1.3]; s.act = () => { if (n >= 7) { n = 0; k.glad = 1.2; k.v_sq = 5; for (let i = 0; i < 7; i++) D.push({ x: 60, y: 34, vx: rnd(-85, 85), v: rnd(-190, -110), c: FOUR[i % 4], o: true }); k.tw = 46; k.th = 40; return; } D.push({ x: rnd(50, 70), y: -6, vx: 0, v: 40, c: any(FOUR), sh: Math.random() < 0.5 }); };
  s.post = dt => { D.forEach(d => { d.v += 420 * dt; d.y += d.v * dt; d.x += d.vx * dt; if (!d.o && d.y > 40) { d.g = true; n++; k.tw = 46 + n * 3.4; k.th = 40 + n * 0.8; k.v_sq = -3; } }); D = D.filter(d => !d.g && d.y < 96); }; s.under = c => D.forEach(d => disc(c, d.x, d.y, 4.5, d.c)); s.over = c => { const y = topOf(k); c.beginPath(); c.ellipse(60, y + 2, 13, 4, 0, 0, TAU); c.fillStyle = K; c.fill(); line(c, [[47, y + 7], [73, y + 7]], Y, 3); };
});
mini('toolkit', s => { // open the box and see what is in there
  const lid = s.val(0, 70, 8), k = s.add({ x: 60, y: G, w: 66, h: 30, c: R, shape: 'rect' }), T = [0, 1, 2].map(() => s.val(0, 90, 8)); let open = false; s.auto = [2, 3.2]; s.act = () => { open = !open; lid.to = open ? 1 : 0; T.forEach((v, i) => s.after(open ? 0.15 + i * 0.12 : 0, () => { v.to = open ? 1 : 0; })); if (open) k.glad = 1.5; else s.after(0.3, () => { k.v_sq = -4; }); };
  s.under = c => { const y = topOf(k) + 4, u = i => y - T[i].v * 24; line(c, [[42, y + 6], [42, u(0) - 2]], K, 3.4); c.beginPath(); c.arc(42, u(0) - 5, 5, 0.2, 5.0); c.strokeStyle = K; c.lineWidth = 3; c.stroke(); line(c, [[60, y + 6], [60, u(1)]], Y, 4); box(c, 60, u(1), 18, 7, K); line(c, [[78, y + 6], [78, u(2) + 8]], B, 5); line(c, [[78, u(2) + 8], [78, u(2) - 5]], K, 2.4); }; s.over = c => { const y = topOf(k); c.save(); c.translate(27, y); c.rotate(-lid.v * 1.9); c.fillStyle = R; c.fillRect(0, -7, 66, 7); line(c, [[25, -7], [25, -12], [41, -12], [41, -7]], K, 2.6); c.restore(); line(c, [[27, y], [93, y]], K, 1.8); };
});
mini('train', s => { // no use for a long memory here? back off and drop a car
  const X = i => 84 - i * 25; let n = 3, o = 0; const v = s.val(0, 50, 9), cr = [0, 1, 2, 3].map(i => s.add({ x: X(i), y: G - 4, w: i ? 20 : 26, h: i ? 17 : 24, c: i ? [R, Y, B][i - 1] : K, shape: i ? 'rect' : 'half', legs: false })); s.auto = [1.3, 2.2];
  s.act = () => { if (n > 0 && Math.random() < 0.72) { const c = cr[n]; c.lost = true; c.tx = -40; n--; cr[0].hop(5); } else { n = 3; cr.forEach((c, i) => { if (c.lost) { c.lost = false; c.x = -30 - i * 4; c.tx = X(i); } }); cr[0].glad = 1; } }; s.pre = (dt, p, nap) => { if (!nap) o += dt * 46; };
  s.floor = 0; s.under = c => { for (let i = 0; i < 6; i++) { const x = ((i * 24 - o) % 144 + 144) % 144 - 12; if (x > 2 && x < 112) line(c, [[x, 84], [x + 7, 84]], K, 2); } for (let i = 1; i <= n; i++) line(c, [[cr[i].x, G - 9], [cr[i - 1].x, G - 9]], K, 2.2); }; s.over = (c, t) => { cr.forEach(k => { if (k.x > -20) [-6, 6].forEach(d => { disc(c, k.x + d, G - 1, 3.8, K); disc(c, k.x + d + 1.6 * Math.cos(o * 0.2), G - 1 + 1.6 * Math.sin(o * 0.2), 1, W); }); }); box(c, cr[0].x + 7, topOf(cr[0]) + 4, 6, 9, K); [0, 1].forEach(i => { const u = (t * 0.7 + i * 0.5) % 1; ring(c, cr[0].x + 6 - u * 20, topOf(cr[0]) - 8 - u * 11, 2 + u * 4, K, 1.5); }); };
});
mini('levers', s => { // self-optimizing: try the levers, keep pulling the one that works
  const Q = [0.25, 0.85, 0.45], w = [1, 1, 1], X = [44, 72, 100], L = X.map(() => s.val(-0.5, 120, 11)), k = s.add({ x: 18, y: G, w: 20, h: 22, c: B, shape: 'half' }); let lit = -1, H = [6, 6, 6]; s.auto = [1.3, 1.9]; let n = 0;
  s.act = () => { const i = pick(w.map(v => v * v)); k.tx = X[i] - 16; s.seq([0.5, () => { L[i].to = 0.7; k.hop(6); if (Math.random() < Q[i]) { lit = i; k.glad = 0.9; w[i] += 1; } else w[i] = Math.max(0.6, w[i] * 0.8); }], [1, () => { L[i].to = -0.5; lit = -1; if (++n > 16) { n = 0; w.fill(1); } }]); };
  s.under = c => X.forEach((x, i) => { box(c, x, G, 14, 8, K); const a = L[i].v; line(c, [[x, G - 6], [x + 20 * Math.sin(a), G - 6 - 20 * Math.cos(a)]], K, 3); disc(c, x + 20 * Math.sin(a), G - 6 - 20 * Math.cos(a), 4.4, COL[i]); disc(c, x, 24, 6.5, lit === i ? Y : DIM); ring(c, x, 24, 6.5, K, 1.8); if (lit === i) for (let q = 0; q < 6; q++) line(c, [[x + 9 * Math.cos(q * TAU / 6), 24 + 9 * Math.sin(q * TAU / 6)], [x + 13 * Math.cos(q * TAU / 6), 24 + 13 * Math.sin(q * TAU / 6)]], K, 1.6); });
});
mini('traits', s => { // meaning as a row of switches: did it move? was it aware? is it alive?
  const k = s.add({ x: 34, y: G, w: 34, h: 34, c: R }), S = [1, 1, 1], K0 = S.map(() => s.val(1, 160, 15)); s.auto = [0.9, 1.5]; s.act = () => { const i = Math.floor(rnd(0, 3)); S[i] ^= 1; K0[i].to = S[i]; k.blind = !S[1]; k.legs = !!S[0]; k.c = S[2] ? R : DIM; k.v_sq = -2.5; if (S[0] + S[1] + S[2] === 3) { k.glad = 1.2; k.hop(12); } };
  s.over = c => K0.forEach((v, i) => { const y = 26 + i * 20; c.beginPath(); c.arc(78, y, 7, Math.PI / 2, Math.PI * 1.5); c.arc(98, y, 7, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fillStyle = S[i] ? [B, Y, R][i] : DIM; c.fill(); c.strokeStyle = K; c.lineWidth = 1.8; c.stroke(); disc(c, 78 + 20 * clamp(v.v, 0, 1), y, 5, K); });
});
mini('funny', s => { // funniest = fun + y + est
  const o = s.val(0, 80, 11), k = new Crit({ c: K }), y1 = s.val(0, 80, 11); let on = false; s.auto = [2.2, 3.4]; s.act = () => { on = !on; o.to = on ? 1 : 0; s.after(on ? 0.35 : 0, () => { y1.to = on ? 1 : 0; }); };
  s.under = (c, t, nap) => { const g = o.v * 9, L = [['fun', 36 - g, 33, R], ['n', 57, 13 * (1 - clamp(y1.v, 0, 1)), R], [on && y1.v > 0.5 ? 'y' : 'i', on && y1.v > 0.5 ? 60 : 67, 12, Y], ['est', 88 + g * 0.6 - (on ? 4 : 0), 29, B]]; L.forEach((q, i) => { if (q[2] < 2) return; const h = 24, y = G - 6 - (nap ? 0 : Math.abs(Math.sin(t * 3 + i)) * 2 * o.v) - (i === 2 ? Math.sin(clamp(y1.v, 0, 1) * Math.PI) * 14 : 0); box(c, q[1], y, q[2], h, q[3]); [-0.25, 0.25].forEach(d => line(c, [[q[1] + d * q[2], y], [q[1] + d * q[2], G - 1]], K, 1.8)); if (q[2] > 9) say(c, q[0], q[1], y - 7, 15, q[3] === Y ? K : W); face(c, q[1], y - h - 1, 2.4, k, nap); }); }; s.pre = (dt, p) => { k.x = 60; k.y = 50; k.step(dt, p); };
});
mini('apples', s => { // word problems: she had some, she got some more
  const k = s.add({ x: 98, y: G, w: 25, h: 26, c: B, shape: 'half' }); let n = 0, F = [], show = 0; s.auto = [0.8, 1.3]; const P = i => [18 + (i % 4) * 13 + (i > 3 ? 6 : 0), G - 9 - Math.floor(i / 4) * 11]; s.act = () => { if (n >= 7) { n = 0; F = []; return; } k.v_sq = -3; F.push({ u: 0, i: n }); s.after(0.5, () => { n = Math.min(7, n + 1); if (n === 7) { k.glad = 1.4; k.hop(12); } }); };
  s.pre = dt => { F.forEach(f => { f.u = Math.min(1, f.u + dt * 2); }); k.eye = { x: 40, y: 60 }; }; s.under = c => { F.forEach(f => { const q = P(f.i), u = f.u, x = 86 + (q[0] - 86) * u, y = 56 + (q[1] - 56) * u - 90 * u * (1 - u); disc(c, x, y, 5.5, R); line(c, [[x, y - 5], [x + 2, y - 9]], K, 1.6); }); line(c, [[8, G - 16], [11, G - 2], [68, G - 2], [71, G - 16]], K, 2.4); say(c, '' + n, 40, 32, 22); };
});
mini('tandem', s => { // two problems, one bicycle
  const a = s.add({ x: 42, y: 56, w: 19, h: 22, c: R, legs: false }), b = s.add({ x: 76, y: 56, w: 19, h: 20, c: B, shape: 'half', legs: false }); let o = 0, v = 1; s.act = () => { v = 2.6; [a, b].forEach((c, i) => s.after(i * 0.12, () => { c.hop(7); c.glad = 1.4; })); s.after(1.5, () => { v = 1; }); }; s.floor = 0; s.pre = (dt, p, nap) => { if (!nap) o += dt * 5 * v; };
  s.under = c => { for (let i = 0; i < 6; i++) { const x = ((i * 26 - o * 9) % 156 + 156) % 156 - 18; if (x > 2 && x < 108) line(c, [[x, 85], [x + 10, 85]], K, 2); } [26, 94].forEach(x => { ring(c, x, 71, 12, K, 2.6); for (let i = 0; i < 3; i++) { const q = o + i * Math.PI / 3; line(c, [[x - 11 * Math.cos(q), 71 - 11 * Math.sin(q)], [x + 11 * Math.cos(q), 71 + 11 * Math.sin(q)]], K, 1); } }); line(c, [[26, 71], [42, 57], [76, 57], [60, 71], [42, 57]], Y, 3.4); line(c, [[60, 71], [94, 71], [76, 57]], Y, 3.4); line(c, [[94, 71], [92, 48], [98, 46]], K, 2.6); [48, 80].forEach(x => { const q = o * 1.3; [0, Math.PI].forEach(d => line(c, [[x - 5, 56], [x + 5 * Math.cos(q + d), 71 + 5 * Math.sin(q + d)]], K, 2)); }); }; s.over = c => { a.arm(c, 1, [66, 46], 2); b.arm(c, 1, [97, 46], 2); };
});
mini('align', s => { // match each part of one sentence to a part of the other
  const X = [18, 46, 74, 102], sh = ['circ', 'rect', 'tri', 'half'], T = X.map((x, i) => s.add({ x, y: 32, w: 17, h: 17, c: FOUR[i], shape: sh[i], legs: false })); let pm = [1, 3, 0, 2], n = 0; const D = X.map((x, i) => s.add({ x, y: G, w: 17, h: 17, c: FOUR[pm[i]], shape: sh[pm[i]] })); s.auto = [0.7, 1.1]; const g = s.val(0, 70, 12);
  s.act = () => { if (n === 4) { n = 0; pm = shuffle(pm); D.forEach((d, i) => { d.c = FOUR[pm[i]]; d.shape = sh[pm[i]]; d.v_sq = 4; }); } else { g.v = 0; g.v_v = 0; g.to = 1; n++; const j = pm.indexOf(n - 1); s.after(0.3, () => { T[n - 1] && (T[n - 1].glad = 0.7); D[j].glad = 0.7; D[j].hop(5); }); } }; s.under = c => { line(c, [[6, 32], [114, 32]], K, 2); for (let i = 0; i < n; i++) { const j = pm.indexOf(i), u = i === n - 1 ? clamp(g.v, 0, 1) : 1; line(c, [[X[i], 34], [X[i] + (X[j] - X[i]) * u, 34 + 22 * u]], FOUR[i], 3); } };
});
// ---------- one act per blog post (120 x 90, floor at 80); the ones not here are in stage.js ----------
mini('rewards', s => { // running along, collecting what is coming; tokens further off look smaller
  const k = s.add({ x: 28, y: G, w: 25, h: 26, c: B, shape: 'half', run: true }); let o = 0, got = 0, v = 1, P = []; s.auto = [1.6, 3]; s.floor = 0; const gap = 31; let id = 0; for (let i = 0; i < 5; i++) P.push({ x: 62 + i * gap, h: i % 3 === 2 ? 1 : 0 });
  s.act = p => { k.hop(26); if (p) { v = 2.4; s.after(1.2, () => { v = 1; }); } };
  s.pre = (dt, p, nap) => { if (nap) return; const d = 38 * v * dt; o += d; P.forEach(q => { q.x -= d; if (q.h && q.x < 50 && q.x > 44 && !k.air && !q.got) k.hop(26); if (!q.got && Math.abs(q.x - k.x) < 10 && (!q.h || k.z > 12)) { q.got = 1; got = 1; k.glad = 0.7; } if (q.got) q.got += dt * 4; }); if (P[0].x < -14) { P.shift(); P.push({ x: P[P.length - 1].x + gap, h: Math.random() < 0.4 ? 1 : 0 }); } k.rot = 0.07; };
  s.under = (c, t, nap) => { for (let i = 0; i < 6; i++) { const x = ((i * 26 - o) % 156 + 156) % 156 - 18; line(c, [[clamp(x, 2, 118), G], [clamp(x + 15, 2, 118), G]], K, 2); } P.forEach(q => { const f = clamp(Math.pow(0.82, Math.max(0, q.x - 30) / gap), 0.3, 1), r = 7.5 * f, y = (q.h ? 34 : 64) - (q.got ? q.got * 14 - 14 : 0); if (q.x > 118 || q.got > 2.2 || q.x < 4) return; const w = nap || q.got ? 1 : Math.abs(Math.cos(t * 2.2 + q.x * 0.03)); c.beginPath(); c.ellipse(q.x, y, Math.max(1, r * w), r, 0, 0, TAU); c.fillStyle = Y; c.fill(); c.strokeStyle = K; c.lineWidth = 1.6; c.stroke(); }); };
});
mini('balance', s => { // steering a vector: keep it up there
  const k = s.add({ x: 60, y: G, w: 32, h: 30, c: B }), a = { v: 0.12, w: 0 }; let fall = 0; s.auto = [2.6, 4.4]; s.act = () => { a.w += any([-1, 1]) * rnd(2, 3); };
  s.pre = (dt, p, nap) => { if (nap) { a.v *= 0.99; a.w = 0; return; } k.tx = clamp(60 + a.v * 58 + a.w * 7, 28, 92); a.w += (-17 * a.v - 1.15 * a.w) * dt; a.v = clamp(a.v + a.w * dt, -0.85, 0.85); if (Math.abs(a.v) < 0.09 && Math.abs(a.w) < 0.3) k.glad = 0.25; k.eye = { x: k.x + 40 * Math.sin(a.v), y: 10 }; };
  s.over = c => { const y = topOf(k), x = k.x, L = 38; arrowTo(c, [x, y], [x + L * Math.sin(a.v), y - L * Math.cos(a.v)], R, 4.4); };
});
mini('bungee', s => { // with replacement: everyone you pick bounces right back
  const cr = [R, B, Y, K].map((c, i) => s.add({ x: 21 + i * 26, y: 28, w: 19, h: 18, c, shape: ['circ', 'rect', 'half', 'circ'][i] })); let j = null; s.floor = 0; s.auto = [1.7, 2.6]; s.act = () => { if (j) return; const i = pick([4, 3, 2, 1]); j = { i, y: 0, v: -90 }; };
  s.pre = (dt, p, nap) => { if (!j) return; j.v += (430 - Math.max(0, j.y - 16) * 26) * dt; j.y += j.v * dt; const c = cr[j.i]; if (j.y > 30) c.glad = 0.4; c.z = -j.y; if (j.y < 0 && j.v < 0 && j.deep) { c.z = 0; c.v_sq = -4; j = null; } else if (j.y > 34) j.deep = true; }; s.under = c => { line(c, [[4, 29], [116, 29]], K, 3); if (j && j.y > 4) { const x = cr[j.i].x, y = 29 + j.y - 20, P = []; for (let q = 0; q <= 10; q++) P.push([x + (q % 2 ? 3 : -3) * (y > 30 ? 1 : 0), 29 + (Math.max(29, y) - 29) * q / 10]); line(c, P, R, 1.8); } };
});
mini('boat', s => { // exactly three seats, no more and no fewer
  const X = [14, 36, 60, 84, 106], cr = X.map((x, i) => s.add({ x, y: 34, w: [20, 17, 14, 18, 12][i], h: [20, 17, 14, 18, 12][i], c: FOUR[i % 4] })), b = s.val(0, 40, 7); let on = [], away = false; s.floor = 0; s.auto = [2.6, 3.8];
  const e2 = w => { let best = [], ww = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) { best.push([i, j, k]); ww.push(w[i] * w[j] * w[k]); } return best[pick(ww)]; };
  s.act = () => { if (on.length) { on.forEach(i => cr[i].jumpTo(X[i], 34, 12)); on = []; return; } on = e2([5, 3, 1.5, 4, 1]); on.forEach((i, k) => s.after(k * 0.25, () => { const c = cr[i]; c.jumpTo(38 + k * 22, 73, 10); c.onland = () => { b.v_v = 34; c.glad = 1.4; }; })); };
  s.pre = (dt, p, nap) => on.forEach(i => { const c = cr[i]; if (!c.air) c.y = 73 + b.v + (nap ? 0 : Math.sin(s.t * 2) * 1.5); }); s.under = c => line(c, [[2, 34], [118, 34]], K, 2); s.over = (c, t, nap) => { const y = 68 + b.v + (nap ? 0 : Math.sin(t * 2) * 1.5); poly(c, [[18, y], [102, y], [90, y + 13], [30, y + 13]], R); const P = []; for (let x = 2; x <= 118; x += 3) P.push([x, 82 + 2 * Math.sin(x * 0.17 + (nap ? 0 : t * 2.4))]); c.fillStyle = B; c.beginPath(); c.moveTo(2, 90); P.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(118, 90); c.fill(); };
});
mini('twohump', s => { // one bell, two humps: cover both, or snuggle into one
  const g = (x, m, w) => Math.exp(-(((x - m) / w) ** 2) / 2), T = x => 36 * g(x, 34, 10) + 27 * g(x, 84, 11), k = new Crit({ c: B }), m = s.val(56, 30, 8), w = s.val(29, 30, 8), h = s.val(20, 30, 8); let st = 0; s.auto = [2.4, 3.6]; s.act = () => { st = (st + 1) % 3; [m.to, w.to, h.to] = [[56, 29, 20], [34, 9, 38], [84, 10, 30]][st]; k.glad = st ? 1 : 0.4; }; s.pre = (dt, p) => { k.x = m.v; k.y = 70; k.step(dt, p); };
  s.under = (c, t, nap) => { const area = (f, col) => { c.beginPath(); c.moveTo(3, G); for (let x = 3; x <= 117; x += 2) c.lineTo(x, G - f(x)); c.lineTo(117, G); c.closePath(); if (col) { c.fillStyle = col; c.fill(); } }; area(T, Y); area(x => h.v * g(x, m.v, w.v)); c.save(); c.globalAlpha = 0.86; c.fillStyle = B; c.fill(); c.restore(); area(T); c.strokeStyle = K; c.lineWidth = 1.8; dashed(c, () => c.stroke()); face(c, m.v, G - h.v * 0.5, clamp(w.v * 0.3, 3, 5), k, nap); };
});
mini('race', s => { // who comes in first, second, third?
  const cr = [R, B, Y].map((c, i) => s.add({ x: 13, y: 38 + i * 21, w: 16, h: 16, c, shape: ['circ', 'rect', 'half'][i] })); let V = null, O = []; s.floor = 0; s.auto = [3.6, 4.8]; s.act = () => { O = []; cr.forEach(c => { c.x = c.tx = 13; c.rot = 0; c.run = true; }); V = [1.25, 1, 0.85].map(m => m * rnd(20, 46)); };
  s.pre = (dt, p, nap) => { if (!V) return; cr.forEach((c, i) => { if (O.includes(i)) return; const v = V[i] * (1 + 0.4 * Math.sin(s.t * 3 + i * 2)); c.x += v * dt; c.tx = c.x; if (c.x > 97) { O.push(i); c.run = false; c.tx = 99; if (O.length === 1) c.glad = 2; c.hop(6); } }); if (O.length === 3) V = null; }; s.under = c => { [38, 59, 80].forEach(y => line(c, [[4, y], [86, y]], K, 1.6)); for (let j = 0; j < 15; j++) [0, 1].forEach(i => { if ((i + j) % 2) { c.fillStyle = K; c.fillRect(86 + i * 4, 20 + j * 4, 4, 4); } }); }; s.over = c => O.forEach((i, r) => say(c, r + 1 + '', 113, cr[i].y - 5, 14));
});
mini('lineup', s => { // sort them, then ask about the k-th
  const X = [16, 45, 74, 103], H = [40, 18, 32, 25], cr = H.map((h, i) => s.add({ x: X[i], y: G, w: 19, h, c: FOUR[i], shape: 'rect' })), f = s.val(16, 60, 11); let k = 0, st = 0; s.auto = [1.4, 2.2];
  s.act = () => { if (st === 0) { const o = cr.slice().sort((a, b) => a.th - b.th); o.forEach((c, i) => { if (Math.abs(c.tx - X[i]) > 3) c.jumpTo(X[i], G, 8 + i * 6); }); st = 1; k = -1; } else if (st < 4) { k = st - 1 + (st > 1 ? 1 : 0); f.to = X[k]; const o = cr.find(c => Math.abs(c.tx - X[k]) < 3); if (o) { o.glad = 1; o.v_sq = 3; } st++; } else { st = 0; cr.forEach(c => { c.th = rnd(15, 44); }); const p = shuffle(X); cr.forEach((c, i) => c.jumpTo(p[i], G, 10)); } }; s.over = c => { if (st > 1) poly(c, [[f.v, 23], [f.v - 6, 13], [f.v + 6, 13]], R); };
});
mini('cdf', s => { // pick a height, walk over to the curve, drop
  const F = x => 1 / (1 + Math.exp(-(x - 62) / 11)), yy = u => 68 - 54 * u, k = s.add({ x: 10, y: 40, w: 14, h: 14, c: R, legs: false }), N = []; let st = 0, u = 0.5; s.floor = 0; s.auto = [2, 2.8]; s.act = () => { if (st) return; u = rnd(0.05, 0.95); k.x = k.tx = 11; k.y = yy(u) + 7; st = 1; };
  s.pre = (dt, p, nap) => { if (st === 1) { k.x += 62 * dt; k.tx = k.x; if (F(k.x) >= u) { st = 2; k.jumpTo(k.x, 80, 3); k.onland = () => { N.push(k.x); if (N.length > 26) N.shift(); k.glad = 0.8; st = 0; }; } } }; s.under = c => { line(c, [[8, 10], [8, 82], [118, 82]], K, 2); const P = []; for (let x = 12; x <= 116; x += 3) P.push([x, yy(F(x))]); line(c, P, B, 3); if (st === 1) dashed(c, () => line(c, [[8, k.y - 7], [k.x, k.y - 7]], K, 1.3), [2, 3]); N.forEach(x => line(c, [[x, 83], [x, 88]], R, 1.6)); };
});
mini('curtains', s => { // only what lands between the curtains counts
  const a = s.val(34, 60, 10), b = s.val(88, 60, 10), k = s.add({ x: 60, y: G, w: 64, h: 44, c: Y }); let D = []; s.auto = [2, 3.2]; s.act = () => { a.to = rnd(14, 52); b.to = a.to + rnd(26, 104 - a.to - 6); k.glad = 0.8; }; k.eye = null;
  SHAPE.bell = (c, w, h) => { c.moveTo(-w * 0.8, 0); for (let x = -w * 0.8; x <= w * 0.8; x += 3) c.lineTo(x, -h * Math.exp(-((x / w * 3.4) ** 2) / 2)); c.lineTo(w * 0.8, 0); c.closePath(); }; EYE.bell = 0.42; k.shape = 'bell'; k.legs = false; s.post = (dt, p, nap) => { if (!nap && Math.random() < dt * 5) D.push({ x: clamp(60 + 17 * (Math.random() + Math.random() + Math.random() - 1.5) * 1.7, a.to + 4, b.to - 4), y: 4, v: 0 }); D.forEach(d => { d.v += 260 * dt; d.y += d.v * dt; }); D = D.filter(d => d.y < 78); };
  s.over = c => { D.forEach(d => disc(c, d.x, d.y, 2.6, K)); [[2, a.v], [b.v, 118]].forEach(q => { if (q[1] - q[0] < 2) return; c.fillStyle = R; c.fillRect(q[0], 8, q[1] - q[0], 72); for (let x = q[0] + 6; x < q[1] - 1; x += 7) line(c, [[x, 10], [x, 78]], '#a81c14', 1.4); }); line(c, [[2, 8], [118, 8]], K, 3); };
});
mini('toss', s => { // throw at random, then lean toward whatever paid off
  const k = s.add({ x: 28, y: G, w: 26, h: 26, c: B, shape: 'half' }), m = s.val(52, 26, 9); let b = null, bx = 95, n = 0; s.auto = [1.1, 1.6]; s.act = () => { if (b) return; b = { u: 0, x: clamp(m.v + rnd(-26, 26), 44, 114) }; k.v_sq = -3; };
  s.pre = dt => { if (b) { b.u += dt * 1.9; if (b.u >= 1) { const hit = Math.abs(b.x - bx) < 13; if (hit) { k.glad = 1; k.hop(8); n++; } m.to += (b.x - m.to) * (hit ? 0.55 : 0.08 * Math.sign(-1)); m.to = clamp(m.to, 50, 108); if (n > 5) { n = 0; bx = bx > 80 ? 60 : 98; } b = null; } } k.eye = { x: bx, y: 70 }; };
  s.under = c => { line(c, [[bx - 11, G - 15], [bx - 8, G - 1], [bx + 8, G - 1], [bx + 11, G - 15]], K, 2.6); poly(c, [[m.v, 13], [m.v - 5, 5], [m.v + 5, 5]], R); dashed(c, () => line(c, [[m.v - 22, 14], [m.v + 22, 14]], R, 1.8)); if (b) { const x0 = 38, y0 = 55; disc(c, x0 + (b.x - x0) * b.u, y0 + (G - 8 - y0) * b.u - 130 * b.u * (1 - b.u) * 0.9, 4.4, R); } };
});
mini('normball', s => { // steepest, but in what space? it depends on the shape of your box
  const p = s.val(2, 50, 12), k = s.add({ x: 60, y: 54, w: 17, h: 17, c: R, legs: false }); let i = 0, a = 0.35; s.floor = 0; s.auto = [1.9, 2.8]; const S = [1, 2, 9]; s.act = () => { i = (i + 1) % 3; p.to = S[i]; if (i === 0) a = any([0.35, 1.2, 2, 2.8, -0.4]); k.glad = 0.5; }; const at = q => { const c = Math.cos(q), d = Math.sin(q), P = clamp(p.v, 1, 9), n = Math.pow(Math.abs(c) ** P + Math.abs(d) ** P, 1 / P); return [60 + 33 * c / n, 46 - 33 * d / n]; };
  const best = () => { let b = -1e9, z = [0, 0]; for (let q = 0; q < TAU; q += 0.05) { const e = at(q), v = (e[0] - 60) * Math.cos(a) - (e[1] - 46) * Math.sin(a); if (v > b) { b = v; z = e; } } return z; }; const X = s.val(60, 70, 11), Z = s.val(46, 70, 11); s.pre = () => { const z = best(); X.to = 60 + (z[0] - 60) * 0.78; Z.to = 46 + (z[1] - 46) * 0.78; k.x = k.tx = X.v; k.y = Z.v + 8.5; k.eye = { x: 60 + 90 * Math.cos(a), y: 46 - 90 * Math.sin(a) }; };
  s.under = c => { const P = []; for (let q = 0; q <= TAU; q += 0.08) P.push(at(q)); poly(c, P, Y); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); arrowTo(c, [60, 46], [60 + 44 * Math.cos(a), 46 - 44 * Math.sin(a)], K, 1.8); };
});
mini('blackbox', s => { // no peeking: poke it and see what comes out
  const k = s.add({ x: 20, y: G, w: 20, h: 22, c: R, shape: 'half' }), b = s.add({ x: 74, y: G, w: 46, h: 42, c: K, shape: 'rect', legs: false }), n = s.val(0, 90, 10); let v = 3; s.auto = [1.8, 2.8]; b.blind = true; s.act = () => { n.to = 0; k.tx = 40; s.seq([0.45, () => { b.v_sq = -5; k.hop(5); k.tx = 24; }], [0.8, () => { v = 1 + Math.floor(Math.random() * 9); n.to = 1; b.blind = false; b.glad = 0; if (v > 6) k.glad = 1.2; }], [1.7, () => { b.blind = true; }]); };
  s.over = c => { const y = topOf(b); if (n.v > 0.05) { line(c, [[74, y], [74, y - 14 * n.v]], K, 2); disc(c, 74, y - 14 * n.v - 8, 10 * clamp(n.v, 0, 1.2), Y); if (n.v > 0.6) say(c, '' + v, 74, y - 14 * n.v - 3.4, 14); } if (b.blind) say(c, '?', 74, G - 13, 25, W); };
});
mini('jar', s => { // a finite jar: every marble you take out settles the average a little more
  const V = Array.from({ length: 9 }, () => rnd(0, 1)), mu = V.reduce((a, b) => a + b, 0) / 9, k = s.add({ x: 98, y: G, w: 22, h: 23, c: B }); let o = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]), n = 0; const e = s.val(0.5, 60, 10), M = o.map(() => 0); s.auto = [0.8, 1.2]; const Q = i => [16 + (i % 3) * 12 + (Math.floor(i / 3) % 2 ? 3 : 0), G - 8 - Math.floor(i / 3) * 10];
  s.act = () => { if (n === 9) { n = 0; o = shuffle(o); M.fill(0); e.to = 0.5; return; } M[o[n]] = 0.01; n++; e.to = o.slice(0, n).reduce((a, i) => a + V[i], 0) / n; if (n === 9) { k.glad = 1.5; k.hop(10); } }; s.pre = dt => { M.forEach((m, i) => { if (m) M[i] = Math.min(1, m + dt * 2.2); }); k.eye = { x: 66, y: 60 - e.v * 40 }; };
  s.under = c => { line(c, [[9, 34], [9, G - 1], [47, G - 1], [47, 34]], K, 2.4); V.forEach((v, i) => { const q = Q(i), m = M[i]; if (m >= 1) return; disc(c, q[0] + 45 * m, q[1] - 60 * m * (1.6 - m), 5, v > 0.66 ? R : v > 0.33 ? Y : B); }); line(c, [[68, 14], [68, 74]], K, 2.2); dashed(c, () => line(c, [[60, 74 - 60 * mu], [76, 74 - 60 * mu]], K, 1.8)); disc(c, 68, 74 - 60 * e.v, 5.5, R); };
});
mini('straddle', s => { // one foot either side, and compare with what the gradient says
  const f = x => 70 - 20 * Math.sin((x - 8) / 30), w = s.val(24, 40, 9), X = s.val(46, 40, 11), k = s.add({ x: 46, y: 40, w: 27, h: 25, c: R, shape: 'nabla', deco: nablaInk, legs: false }); s.floor = 0; let st = 0; s.auto = [1.5, 2.4]; s.act = () => { st = (st + 1) % 3; w.to = [24, 12, 4][st]; if (!st) X.to = rnd(32, 88); if (st === 2) k.glad = 1; }; s.pre = () => { const y = (f(X.v - w.v) + f(X.v + w.v)) / 2; k.x = k.tx = X.v; k.y = y - 17; k.rot = Math.atan2(f(X.v + w.v) - f(X.v - w.v), 2 * w.v) * 0.5; };
  s.under = c => { const P = []; for (let x = 4; x <= 116; x += 3) P.push([x, f(x)]); line(c, P, B, 3); const a = [X.v - w.v, f(X.v - w.v)], b = [X.v + w.v, f(X.v + w.v)], sl = (b[1] - a[1]) / (b[0] - a[0]); line(c, [[X.v, k.y - 3], [a[0], a[1] - 1]], K, 2.4); line(c, [[X.v, k.y - 3], [b[0], b[1] - 1]], K, 2.4); line(c, [[a[0] - 10, a[1] - 10 * sl], [b[0] + 10, b[1] + 10 * sl]], K, 1.8); disc(c, a[0], a[1], 3, K); disc(c, b[0], b[1], 3, K); };
});
mini('whatif', s => { // what if I had taken the other road?
  const k = s.add({ x: 14, y: G - 18, w: 19, h: 19, c: B }), g = s.add({ x: 14, y: G - 18, w: 0, h: 0, c: DIM }); let i = 1; s.floor = 0; s.auto = [3.2, 4.4]; const up = [98, 40], dn = [98, G]; s.act = () => { i = -i; [k, g].forEach(q => { q.x = q.tx = 14; q.y = G - 18; }); g.size(0); k.tx = 50; s.seq([0.6, () => { g.x = g.tx = 50; g.size(19); const a = i > 0 ? up : dn, b = i > 0 ? dn : up; k.jumpTo(a[0], a[1], 8); g.jumpTo(b[0], b[1], 8); }], [1.4, () => { g.glad = 1.4; k.eye = { x: g.x, y: g.y }; }], [2.8, () => { k.eye = null; }]); };
  s.under = c => { curve(c, [2, G - 18], [44, G - 18], [58, G - 18], K, 2); curve(c, [54, G - 18], [72, 42], [118, 40], K, 2); dashed(c, () => curve(c, [54, G - 18], [72, G], [118, G], K, 2)); if (g.w > 12 && g.x > 80) { say(c, '?', g.x + 1, topOf(g) - 4, 13); star(c, 112, (g.y) - 9, 4.5); } };
});
mini('heaptree', s => { // change one leaf and only its ancestors need to know
  const P = [[60, 24], [34, 50], [86, 50], [18, 78], [48, 78], [72, 78], [102, 78]], w = [0, 0, 0, 3, 5, 2, 6]; const z = v => 9 + v * 0.75, sum = () => { for (let i = 2; i >= 0; i--) w[i] = w[2 * i + 1] + w[2 * i + 2]; }; sum(); const cr = P.map((q, i) => s.add({ x: q[0], y: q[1], w: z(w[i]), h: z(w[i]), c: i ? (i < 3 ? B : R) : K, legs: false })); let hot = -1; s.floor = 0; s.auto = [1.8, 2.6];
  s.act = () => { let i = 3 + Math.floor(rnd(0, 4)), d = 0; w[i] = Math.floor(rnd(1, 9)); sum(); while (true) { const j = i; s.after(d, () => { hot = j; cr[j].size(z(w[j])); cr[j].hop(4).glad = 0.6; }); d += 0.28; if (!i) break; i = (i - 1) >> 1; } s.after(d, () => { hot = -1; }); }; s.under = c => { for (let i = 1; i < 7; i++) { const p = P[(i - 1) >> 1]; line(c, [[P[i][0], P[i][1] - 6], [p[0], p[1] - 6]], hot >= 0 && (hot === (i - 1) >> 1) ? Y : K, hot === (i - 1) >> 1 ? 3.6 : 2); } };
});
mini('checkpoint', s => { // leave a flag now and then, and you can always walk backwards
  const X = i => 12 + i * 12, k = s.add({ x: 12, y: G, w: 17, h: 17, c: R }); let i = 0, F = [], b = 9, st = 0; s.auto = [0.22, 0.34]; const lit = []; s.act = () => { if (st === 0) { if (i % 3 === 0) F.push(i); if (i === 8) { st = 1; b = 8; lit.push(8); k.glad = 0.8; return; } i++; } else { if (i === b) { lit.push(b); k.v_sq = 2; b--; if (b < 0) { st = 0; i = 0; F = []; lit.length = 0; k.jumpTo(12, G, 20); k.glad = 1; return; } if (b % 3 === 0 || i > b) i = b - b % 3; } else i++; } k.tx = X(i); }; for (let q = 0; q < 6; q++) s.act();
  s.under = c => { F.forEach(f => { line(c, [[X(f), G], [X(f), 44]], K, 1.8); poly(c, [[X(f), 44], [X(f) + 11, 48.5], [X(f), 53]], Y); }); for (let q = 0; q < 9; q++) disc(c, X(q), 26, 3.8, lit.includes(q) ? B : DIM); if (st) arrowTo(c, [104, 14], [84, 14], K, 1.8); };
});
mini('twins', s => { // the function and its gradient, neck and neck
  const a = s.add({ x: 12, y: 42, w: 18, h: 18, c: B }), b = s.add({ x: 105, y: G, w: 23, h: 21, c: R, shape: 'nabla', deco: nablaInk }); let u = 0, v = 0, d = 1; s.auto = [2.6, 3.8]; s.act = () => { v = 0.62; d = u > 0.5 ? -1 : 1; [a, b].forEach(k => { k.run = true; }); }; s.pre = dt => { if (!v) return; u = clamp(u + d * v * dt, 0, 1); a.x = a.tx = 12 + 96 * u; b.x = b.tx = 105 - 90 * u; if (u === 0 || u === 1) { v = 0; [a, b].forEach(k => { k.run = false; k.hop(8).glad = 1.1; }); } };
  s.under = c => { line(c, [[2, 42], [118, 42]], K, 2); line(c, [[2, 14], [2, 80]], K, 2.4); line(c, [[118, 14], [118, 80]], K, 2.4); [22, 60].forEach((y, i) => { for (let j = 0; j < 9; j++) if (Math.abs(12 + j * 12 - (i ? b.x : a.x)) > 11) disc(c, 12 + j * 12, y + 11, 1.3, K); }); };
});
mini('chef', s => { // looking for one recipe with no memory of where you already looked
  const X = [46, 72, 98], L = X.map(() => s.val(0, 110, 11)), k = s.add({ x: 18, y: G, w: 23, h: 23, c: R }); let hid = 1, i = 0; s.auto = [1.2, 1.8]; s.act = () => { L.forEach(l => { l.to = 0; }); i = pick([Math.sqrt(5), Math.sqrt(3), 1]); k.tx = X[i] - 20; s.after(0.45, () => { L[i].to = 1; k.hop(5); if (i === hid) { k.glad = 1.4; s.after(0.9, () => { hid = pick([5, 3, 1]); }); } }); }; k.deco = (c, o) => { const y = -o.h; box(c, 0, y + 5, 17, 5, W, K); [[-6, 0], [6, 0], [0, -3]].forEach(q => { disc(c, q[0], y - 3 + q[1], 5.6, W); }); c.beginPath(); c.arc(-6, y - 3, 5.6, 2.2, 4.8); c.arc(0, y - 6, 5.6, 3.6, 5.8); c.arc(6, y - 3, 5.6, 4.7, 7.2); c.strokeStyle = K; c.lineWidth = 1.5; c.stroke(); };
  s.under = c => X.forEach((x, j) => { box(c, x, G - 1, 20, 15, K); line(c, [[x - 13, G - 12], [x + 13, G - 12]], K, 2.6); if (L[j].v > 0.4 && j === hid) star(c, x, G - 23, 6.5); const y = G - 17 - L[j].v * 20; line(c, [[x - 11, y], [x + 11, y]], B, 3.4); disc(c, x, y - 4, 2.4, B); });
});
mini('notp', s => { // standing where p is highest is not the best place to stand
  const p = x => 30 * Math.exp(-(((x - 40) / 17) ** 2) / 2), F = x => 4 + 30 / (1 + Math.exp(-(x - 74) / 7)), q = x => p(x) * F(x) / 5.4, k = s.add({ x: 40, y: G - 30, w: 17, h: 17, c: R }); let good = false; s.auto = [1.8, 2.8]; let pk = 40; for (let x = 40; x < 100; x++) if (q(x) > q(pk)) pk = x; s.act = () => { good = !good; const x = good ? pk : 40; k.jumpTo(x, G - (good ? q(pk) : p(40)), 12); k.onland = () => { if (good) k.glad = 1.2; else k.v_sq = -5; }; };
  s.under = c => { const A = (f, col) => { c.beginPath(); c.moveTo(3, G); for (let x = 3; x <= 117; x += 2) c.lineTo(x, G - f(x)); c.lineTo(117, G); c.closePath(); c.fillStyle = col; c.fill(); }; A(good ? q : p, good ? B : DIM); const P = []; for (let x = 3; x <= 117; x += 3) P.push([x, G - F(x)]); line(c, P, Y, 3.2); const D = []; for (let x = 3; x <= 117; x += 3) D.push([x, G - p(x)]); dashed(c, () => line(c, D, K, 1.6)); }; s.over = (c, t) => { if (!good && !k.air) say(c, 'p?', k.x + 17, topOf(k) + 2, 12); };
});
mini('peg', s => { // the units do not match, so you need something in between
  const k = s.add({ x: 24, y: 40, w: 20, h: 20, c: R, shape: 'rect', legs: false }), ad = s.val(0, 80, 10); let st = 0; s.auto = [1.3, 1.9]; s.act = () => { st = (st + 1) % 4; if (st === 1) { k.jumpTo(74, 57, 18); k.onland = () => { k.v_sq = -8; k.jumpTo(24, 40, 22); }; } else if (st === 2) ad.to = 1; else if (st === 3) { k.jumpTo(74, 70, 26); k.onland = () => { k.glad = 1.4; }; } else { k.jumpTo(24, 40, 14); ad.to = 0; } };
  s.floor = 0; s.under = c => { line(c, [[8, 41], [40, 41]], K, 2); c.fillStyle = B; c.fillRect(50, 57, 48, 28); c.beginPath(); c.arc(74, 57, 13, 0, Math.PI); c.fillStyle = PAPER; c.fill(); const y = 57 - (1 - ad.v) * 60; if (ad.v > 0.05) { c.beginPath(); c.arc(74, y, 12.6, 0, Math.PI); c.lineTo(74 - 12.6, y); c.closePath(); c.fillStyle = Y; c.fill(); c.fillStyle = PAPER; c.fillRect(63.6, y - 0.5, 20.8, 7); } }; const d = k.draw.bind(k); k.draw = (c, t, n) => { c.save(); if (st === 3 && !k.air) { k.y = 63; } d(c, t, n); c.restore(); };
});
mini('puppet', s => { // move the outer one and the inner one follows
  const o = s.val(60, 40, 9), k = s.add({ x: 60, y: 28, w: 26, h: 20, c: K, shape: 'half', legs: false }), p = s.add({ x: 60, y: 74, w: 19, h: 20, c: R }); let a = 0; s.auto = [1.3, 2.2]; s.act = () => { o.to = rnd(28, 92); s.after(0.35, () => { p.hop(7).glad = 0.7; }); }; s.pre = () => { k.x = k.tx = o.v; p.tx = o.v; k.eye = { x: p.x, y: 80 }; p.rot = clamp((o.v - p.x) * 0.02, -0.4, 0.4); p.y = 76 + 0; };
  s.floor = 82; p.y = 82; s.under = c => { const y = 34, t = p.y - p.z - p.lift - p.h; line(c, [[k.x - 16, y], [k.x + 16, y]], K, 3); [[-14, -8], [0, 0], [14, 8]].forEach(q => line(c, [[k.x + q[0], y], [p.x + q[1], t + (q[1] ? 9 : 1)]], K, 1.3)); };
});
mini('unroll', s => { // a grid is a line, folded
  const o = s.val(0, 38, 9); let on = false; const k = new Crit({ c: K }); s.auto = [2.2, 3.2]; s.act = () => { on = !on; o.to = on ? 1 : 0; k.glad = 0.8; }; s.pre = (dt, p) => { k.x = 60; k.y = 50; k.step(dt, p); };
  s.under = (c, t, nap) => { for (let i = 0; i < 9; i++) { const u = clamp(o.v * 1.6 - (2 - Math.floor(i / 3)) * 0.3, 0, 1.05), x0 = 44 + (i % 3) * 16, y0 = 44 + Math.floor(i / 3) * 16, x1 = 11 + i * 12.2, y1 = 74, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(Math.min(1, u) * Math.PI) * 10, z = 14 - 3 * u; box(c, x, y + z / 2, z, z, COL[Math.floor(i / 3)]); if (i % 4 === 0) face(c, x, y - 1, 2.2, k, nap); else disc(c, x, y, 1.4, K); } };
});
mini('duck', s => { // the product of everyone but me
  const X = [16, 38, 60, 82, 104], cr = X.map((x, i) => s.add({ x, y: G, w: 18, h: 30, c: FOUR[i % 4], shape: 'rect' })); let i = 0; s.auto = [0.55, 0.85]; s.act = () => { cr[i].th = 30; i = (i + 1) % 5; cr[i].th = 9; }; cr[0].th = 9;
  s.over = c => { const y = 30, g = (a, b, col) => { if (b > a) { line(c, [[a, y + 5], [a, y], [b, y], [b, y + 5]], col, 2.6); } }; g(7, X[i] - 13, R); g(X[i] + 13, 113, B); };
});
mini('costume', s => { // take off the disguise and it is the same critter
  const a = s.add({ x: 32, y: G, w: 30, h: 30, c: B }), b = s.add({ x: 86, y: G, w: 30, h: 30, c: B }), m = s.val(1, 60, 8); let on = true; s.auto = [2, 3.2]; s.act = () => { on = !on; m.to = on ? 1 : 0; [a, b].forEach(k => { k.v_sq = on ? -2 : 3; if (!on) k.glad = 1.4; }); if (!on) s.after(0.4, () => { a.hop(8); b.hop(8); }); };
  s.over = c => { const u = 1 - clamp(m.v, 0, 1.1), x = b.x + u * 18, y = topOf(b) - u * 26; c.save(); c.globalAlpha = clamp(1.4 - u, 0, 1); box(c, x, y + 3, 30, 4, K); box(c, x, y, 19, 15, K); box(c, x, y, 19, 4, R); const q = topOf(b) + 19 + u * 14; [-1, 1].forEach(i => curve(c, [b.x - u * 14, q], [b.x - u * 14 + i * 6, q + 5], [b.x - u * 14 + i * 11, q - 2], K, 3.6)); c.restore(); say(c, '=', 59, G - 13, 19); };
});
mini('trenchcoat', s => { // definitely one deep network and not three layers of inference
  const w = s.val(0, 60, 5), k = [0, 1, 2].map(i => new Crit({ c: [R, B, Y][i], w: 23, h: 21, legs: false, shape: i ? 'rect' : 'circ' })), o = s.val(0, 60, 9); let x = 60, d = 1; s.auto = [2.6, 4]; s.act = () => { w.v_v = any([-26, 26]); o.to = 1; s.after(1.3, () => { o.to = 0; }); };
  s.pre = (dt, p, nap) => { if (!nap) x += d * 9 * dt; if (x > 78) d = -1; if (x < 42) d = 1; k.forEach((q, i) => { q.x = q.tx = x + w.v * (2 - i) * 0.55 + (nap ? 0 : Math.sin(s.t * 2.4) * (2 - i) * 1.2); q.y = G - 6 - (2 - i) * 19; q.step(dt, p); if (o.to && i) q.blink = 1; }); };
  s.under = (c, t, nap) => { const g = Math.sin(t * 7) * 3 * (nap ? 0 : 1), a = k[2], b = k[0]; line(c, [[a.x - 6, G - 7], [a.x - 6 + g, G - 1]], K, 2.6); line(c, [[a.x + 6, G - 7], [a.x + 6 - g, G - 1]], K, 2.6); k.slice().reverse().forEach(q => q.draw(c, t, nap)); const u = 13 * clamp(o.v, 0, 1), m = k[1]; [-1, 1].forEach(i => poly(c, [[b.x + i * 2, b.y - 5], [b.x + i * 11, b.y - 6], [m.x + i * 15, m.y - 10], [a.x + i * 17, a.y + 1], [a.x + i * (1 + u), a.y + 1], [m.x + i * (0.5 + u), m.y - 10]], '#8a7a5c')); if (u < 5) [0.3, 0.6].forEach(f => disc(c, m.x + (a.x - m.x) * f + 4, m.y - 8 + 22 * f, 1.6, K)); box(c, b.x, topOf(b) + 3, 28, 3.4, K); box(c, b.x, topOf(b) + 1, 17, 9, K); };
});
mini('mirror', s => { // one extra bit for the sign, and below zero is no trouble at all
  const u = s.val(1, 60, 9), z = s.val(15, 60, 10), k = new Crit({ c: R }); let sg = 1; s.floor = 0; s.auto = [1.3, 2]; s.act = () => { if (Math.random() < 0.6) { sg = -sg; u.to = sg; } else z.to = any([7, 14, 22, 27]); k.glad = 0.6; }; s.pre = (dt, p) => { k.x = 60; k.y = 45 - 20 * u.v; k.c = u.v > 0 ? R : B; k.step(dt, p); };
  s.under = (c, t, nap) => { line(c, [[6, 45], [96, 45]], K, 2); const v = Math.abs(u.v) < 0.12 ? 0.12 * Math.sign(u.v || 1) : u.v; c.save(); c.translate(52, 45); c.scale(1, v); const h = z.v, w = z.v; line(c, [[-w * 0.2, -5], [-w * 0.2, -1]], K, 2.2); line(c, [[w * 0.2, -5], [w * 0.2, -1]], K, 2.2); c.beginPath(); c.ellipse(0, -5 - h / 2 * 1.2, w * 0.6, h * 0.6, 0, 0, TAU); c.fillStyle = k.c; c.fill(); face(c, 0, -5 - h * 0.7, clamp(h * 0.16, 1.6, 4), k, nap); c.restore(); say(c, u.v > 0 ? '+' : '\u2212', 107, 51, 21, u.v > 0 ? R : B); };
});
mini('reweigh', s => { // draw from the wrong hill, then fix it with weights
  const g = (x, m) => Math.exp(-(((x - m) / 17) ** 2) / 2), D = []; let grown = false; s.auto = [0.9, 1.3]; s.act = () => { if (D.length === 6 && !grown) { grown = true; D.forEach(d => { const w = clamp(g(d.tx, 78) / g(d.tx, 46), 0.12, 6); d.size(clamp(11 * Math.sqrt(w), 5, 25)); if (w > 1) d.glad = 1.4; }); return; } if (grown) { grown = false; D.forEach(d => d.size(0)); s.after(0.5, () => { D.length = 0; s.cr = []; }); return; } for (let i = 0; i < 2; i++) { const x = clamp(46 + 21 * (Math.random() + Math.random() + Math.random() - 1.5) * 1.5, 12, 104); const d = s.add({ x, y: G, w: 11, h: 11, c: COL[D.length % 3], z: 60 + i * 20, air: true }); D.push(d); } };
  s.under = c => { const P = m => { const L = []; for (let x = 3; x <= 117; x += 3) L.push([x, 56 - 40 * g(x, m)]); return L; }; line(c, P(46), B, grown ? 1.4 : 3); dashed(c, () => line(c, P(78), R, grown ? 3 : 1.8)); };
});
mini('balloon', s => { // too big to square, so let some air out first
  const k = s.add({ x: 60, y: G, w: 26, h: 26, c: R }); let st = 0; s.auto = [1.1, 1.6]; s.act = () => { st = (st + 1) % 5; if (st < 4) { k.size(26 + st * 14); k.v_sq = 2; } else { k.size(26); k.glad = 1.4; k.hop(16); } }; s.post = (dt, p, nap) => { if (st === 3 && !nap) k.rot = Math.sin(s.t * 40) * 0.03; else k.rot = 0; };
  s.over = c => { if (st === 3) [-1, 1].forEach(i => [0, 1].forEach(j => { const x = 60 + i * 41; line(c, [[x, 34 + j * 16], [x + i * 8, 31 + j * 16]], K, 2); })); if (st === 4 && k.w > 32) [-5, 0, 5].forEach(y => line(c, [[60 + k.w / 2 + 6, 52 + y], [60 + k.w / 2 + 17, 52 + y * 2]], K, 1.8)); };
});
mini('umbrella', s => { // inclusive keeps everybody dry; exclusive picks a favorite
  const a = s.add({ x: 36, y: G, w: 22, h: 22, c: R }), b = s.add({ x: 84, y: G, w: 20, h: 20, c: B, shape: 'half' }), x = s.val(60, 50, 10), w = s.val(48, 50, 9); let st = 0, D = []; s.auto = [2.2, 3.4]; s.act = () => { st = (st + 1) % 3; x.to = [60, 36, 84][st]; w.to = [48, 19, 19][st]; [a, b].forEach((k, i) => { const dry = !st || st === i + 1; k.th = k.tw = dry ? 22 : 18; if (dry) k.glad = 1; k.wet = !dry; }); };
  const roof = X => { const d = (X - x.v) / w.v; return Math.abs(d) < 1 ? 38 - 15 * Math.sqrt(1 - d * d) : 200; }; s.post = (dt, p, nap) => { if (!nap && Math.random() < dt * 34) D.push({ x: rnd(3, 117), y: 0 }); D.forEach(d => { d.y += 105 * dt; }); D = D.filter(d => d.y < Math.min(G, roof(d.x)) && !(Math.abs(d.x - a.x) < 10 && d.y > topOf(a)) && !(Math.abs(d.x - b.x) < 10 && d.y > topOf(b))); };
  s.under = c => { D.forEach(d => line(c, [[d.x, d.y], [d.x, d.y + 5]], B, 1.4)); line(c, [[x.v, 26], [x.v, 60]], K, 2.4); c.beginPath(); c.ellipse(x.v, 38, w.v, 17, 0, Math.PI, TAU); c.closePath(); c.fillStyle = Y; c.fill(); c.strokeStyle = K; c.lineWidth = 1.8; c.stroke(); [-0.35, 0.35].forEach(q => curve(c, [x.v, 21], [x.v + w.v * q * 1.2, 24], [x.v + w.v * q, 38], K, 1.3)); };
});
mini('sidestep', s => { // one small step off the real line tells you the slope
  const o = s.val(0, 70, 10), k = s.add({ x: 44, y: 66, w: 21, h: 22, c: B, shape: 'half' }); let on = false; s.floor = 0; s.auto = [1.5, 2.4]; s.act = () => { on = !on; o.to = on ? 1 : 0; k.hop(8); if (on) s.after(0.5, () => { k.glad = 1; }); }; s.pre = () => { k.x = k.tx = 44 + 19 * o.v; k.y = 69 - 21 * o.v; k.tw = 21 - 3 * o.v; };
  s.under = c => { poly(c, [[4, 70], [96, 70], [117, 34], [25, 34]], DIM); line(c, [[2, 70], [100, 70]], K, 2.4); arrowTo(c, [12, 70], [36, 28], R, 2.2); say(c, 'i', 26, 28, 14, R); if (o.v > 0.1) dashed(c, () => line(c, [[44, 70], [44 + 19 * o.v, 70 - 21 * o.v]], K, 1.6)); c.beginPath(); c.ellipse(44, 70, 8, 2.6, 0, 0, TAU); c.fillStyle = K; c.fill(); };
});
mini('throne', s => { // a stream of challengers, and one seat
  let king = s.add({ x: 92, y: 60, w: 20, h: 20, c: R }), best = 1.2, W0 = 1; s.auto = [1.7, 2.5]; s.act = () => { const u = s.add({ x: -8, tx: 58, y: G, w: 18, h: 18, c: any(FOUR), shape: any(['circ', 'rect', 'half']) }), g = gumbel(); s.after(0.75, () => { u.v_sq = -5; const win = g > best; s.after(0.15, () => { if (win) { best = g; const o = king; king = u; u.jumpTo(92, 60, 26); u.glad = 1.5; o.jumpTo(132, G, 24); s.after(1, () => { s.cr = s.cr.filter(q => q !== o); }); } else { best -= 0.12; u.hop(clamp(8 + g * 6, 3, 26)); s.after(0.5, () => { u.tx = -20; }); s.after(1.3, () => { s.cr = s.cr.filter(q => q !== u); }); } }); }); };
  s.under = c => { box(c, 92, G, 32, 19, Y); line(c, [[108, G - 18], [108, 28]], Y, 5); disc(c, 108, 27, 4, R); }; s.over = c => { const y = topOf(king) + 1, x = king.x; poly(c, [[x - 7, y], [x - 8, y - 9], [x - 3, y - 5], [x, y - 10], [x + 3, y - 5], [x + 8, y - 9], [x + 7, y]], Y); c.strokeStyle = K; c.lineWidth = 1.2; c.stroke(); };
});
mini('rant', s => { // neat rows, and half of them wasted
  const k = s.add({ x: 20, y: G, w: 26, h: 28, c: R, shape: 'half' }), P = Array.from({ length: 16 }, (_, i) => { const gx = 56 + (i % 4) * 16, gy = 24 + Math.floor(i / 4) * 14; return { gx, gy, x: s.val(gx, 50, 8), y: s.val(gy, 50, 8) }; }); let mad = true; s.auto = [2, 3.2]; s.act = () => { if (mad) { k.v_sq = -5; k.hop(16); k.onland = () => { mad = false; k.glad = 1.2; P.forEach(q => { q.x.to = rnd(50, 112); q.y.to = rnd(18, 70); }); }; } else { mad = true; P.forEach(q => { q.x.to = q.gx; q.y.to = q.gy; }); } }; s.post = (dt, p, nap) => { k.tx = 20 + (mad && !nap ? Math.sin(s.t * 26) * 1.2 : 0); k.eye = { x: 80, y: 50 }; };
  s.under = c => { P.forEach(q => { disc(c, q.x.v, q.y.v, 2.8, B); line(c, [[q.x.v, G + 2], [q.x.v, G + 7]], K, 1.6); }); }; s.over = (c, t, nap) => { if (!mad || k.air) return; const y = topOf(k); [-1, 1].forEach(i => line(c, [[k.x + i * 10, y + 5.5], [k.x + i * 2.5, y + 8.5]], K, 2.6)); if (!nap) [-1, 1].forEach(i => { const u = (t * 1.4 + (i + 1) * 0.25) % 1; curve(c, [k.x + i * 8, y - 2 - u * 8], [k.x + i * 13, y - 6 - u * 8], [k.x + i * 9, y - 10 - u * 8], K, 1.7); }); c.beginPath(); c.ellipse(k.x, k.y - k.lift - 6, 4.4, 2.6 + Math.abs(Math.sin(t * 13)) * 1.6, 0, 0, TAU); c.fillStyle = K; c.fill(); };
});
mini('hug', s => { // near enough, everything is a parabola
  const f = x => 46 + 13 * Math.sin(x / 13) + 7 * Math.sin(x / 7.3 + 1), d1 = x => Math.cos(x / 13) + 7 / 7.3 * Math.cos(x / 7.3 + 1), d2 = x => -Math.sin(x / 13) / 13 - 7 / 53.3 * Math.sin(x / 7.3 + 1), X = s.val(40, 26, 9), k = s.add({ x: 40, y: 40, w: 17, h: 17, c: R, legs: false }); s.floor = 0; s.auto = [1.3, 2.2]; s.act = p => { X.to = p ? clamp(p.x, 14, 106) : rnd(16, 104); k.glad = 0.5; }; s.pre = () => { k.x = k.tx = X.v; k.y = f(X.v) - 1; };
  s.under = c => { const P = [], Q = [], a = X.v; for (let x = 3; x <= 117; x += 2) { P.push([x, f(x)]); const y = f(a) + d1(a) * (x - a) + d2(a) * (x - a) ** 2 / 2; if (Math.abs(x - a) < 27 && y > 4 && y < 88) Q.push([x, y]); } line(c, P, B, 3); if (Q.length > 1) line(c, Q, Y, 4); };
});
mini('section', s => { // slice a mountain of a function and look at the cut face
  const make = () => { const a = []; let v = 16; for (let i = 0; i < 24; i++) { if (Math.random() < 0.45) v += rnd(-13, 13); a.push(clamp(v + 17 * Math.exp(-(((i - 11) / 5) ** 2)), 7, 48)); } return a; }, sm = a => a.map((_, i) => { let u = 0, w = 0; a.forEach((h, j) => { const q = Math.exp(-(((i - j) / 3.4) ** 2) / 2); u += q * h; w += q; }); return u / w * 0.86; }); let A = make(), S = sm(A), cut = 1, i = 0; const k = s.add({ x: 8, y: G - A[0], w: 13, h: 13, c: R }), a = s.val(-0.5, 50, 9); s.auto = [4, 5.4]; let N = null;
  s.act = () => { cut = 0; N = [make()]; N.push(sm(N[0])); a.to = rnd(-0.9, 0.9); }; let walk = 0, dir = 1; s.pre = (dt, p, nap) => { if (cut < 1) { const o = Math.floor(cut * 24); cut = Math.min(1, cut + dt * 1.1); for (let j = o; j < Math.floor(cut * 24); j++) { A[j] = N[0][j]; } if (cut === 1) { A = N[0]; S = N[1]; } } if (nap) return; walk -= dt; if (walk < 0) { walk = 0.24; i += dir; if (i >= 23) dir = -1; if (i <= 0) dir = 1; k.tx = 6 + i * 4.7; const y = G - A[i]; if (Math.abs(y - k.y) > 1) k.jumpTo(k.tx, y, 4); if (A[i] === Math.max(...A)) { k.glad = 0.8; walk = 0.9; } } };
  s.under = c => { A.forEach((h, j) => { c.fillStyle = K; c.fillRect(3.6 + j * 4.75, G - h, 5, h); }); const e = cut < 1 ? 3 + cut * 114 : 118; c.save(); c.beginPath(); c.rect(0, 0, e, 90); c.clip(); line(c, S.map((h, j) => [6 + j * 4.75, G - h]), '#4b93e6', 3.2); c.restore(); if (cut < 1) { line(c, [[e, 10], [e, G]], Y, 3.4); line(c, [[e, 2], [e, 12]], R, 5); } ring(c, 107, 13, 9, K, 1.6); line(c, [[107 - 9 * Math.cos(a.v), 13 - 9 * Math.sin(a.v)], [107 + 9 * Math.cos(a.v), 13 + 9 * Math.sin(a.v)]], R, 2.4); };
});
mini('ceiling', s => { // everybody down by the height of the tallest, and nobody bumps their head
  const X = [22, 47, 73, 98], d = s.val(0, 40, 9), cr = X.map((x, i) => s.add({ x, y: G, w: 20, h: 30, c: FOUR[i], shape: 'rect', legs: false })); let H = [30, 50, 22, 38], low = false; s.floor = 0; s.auto = [1.8, 2.8]; const top = 30; s.act = () => { low = !low; if (low) { d.to = Math.max(...H) + 20 - 78 + 28; cr.forEach(c => { c.glad = 1; }); } else { d.to = 0; H = H.map(() => rnd(22, 50)); const i = Math.floor(rnd(0, 4)); H[i] = 52; cr.forEach((c, j) => { c.th = H[j] + 14; }); s.after(0.4, () => { cr[i].v_sq = -7; }); } }; cr.forEach((c, j) => { c.th = c.h = H[j] + 14; c.eyeAt = 0.8; }); s.pre = () => cr.forEach(c => { c.y = 84 + d.v; });
  s.under = c => {}; s.over = c => { c.fillStyle = PAPER; c.fillRect(0, 84.5, 120, 10); line(c, [[2, 84], [118, 84]], K, 2); line(c, [[2, 24], [118, 24]], K, 3.4); for (let x = 8; x < 118; x += 10) line(c, [[x, 23], [x + 5, 17]], K, 1.5); };
});
mini('shadow', s => { // push along any direction; the shadow on the gradient is what counts
  const a = s.val(0.9, 40, 8), k = s.add({ x: 20, y: 80, w: 27, h: 25, c: R, shape: 'nabla', deco: nablaInk, legs: false }); s.floor = 0; s.auto = [1.2, 2]; s.act = () => { a.to = rnd(0.12, 1.45); k.glad = 0.4; }; s.pre = (dt, p) => { if (p && p.x > 20 && p.x < 125 && p.y > -5 && p.y < 74) a.to = clamp(Math.atan2(66 - p.y, p.x - 22), 0.05, 1.5); k.eye = { x: 22 + 60 * Math.cos(a.v), y: 66 - 60 * Math.sin(a.v) }; };
  s.under = c => { const L = 62, x = 22 + L * Math.cos(a.v), y = 66 - L * Math.sin(a.v); arrowTo(c, [22, 66], [116, 66], K, 2); line(c, [[22, 71], [x, 71]], Y, 6); dashed(c, () => line(c, [[x, y], [x, 66]], K, 1.6)); arrowTo(c, [22, 66], [x, y], B, 4); };
});

// ---------- the drafts ----------
mini('oneanswer', s => { // everybody has a guess, but only the one you ask gets corrected (by the miss over the chance of asking him); the others sleep on
  const X = [24, 60, 96], C = [26, 24, 28], Q = [32, 20, 32], pr = [0.5, 0.3, 0.2], cr = X.map((x, i) => s.add({ x, y: G, w: 23, h: C[i], c: [B, K, B][i], shape: 'rect', sleep: true })), a = s.add({ x: 24, y: 40, w: 15, h: 15, c: R }); let on = 0, told = false; s.auto = [2.4, 3.2];
  s.act = () => { cr.forEach((k, i) => { k.th = C[i]; k.sleep = true; }); told = false; let i = pick(pr); if (i === on) i = pick(pr); on = i; a.jumpTo(X[i], topOf(cr[i]), clamp(a.y - 24, 2, 13)); a.onland = () => { told = true; const k = cr[i]; k.sleep = false; k.v_sq = -4; k.th = C[i] + (Q[i] - C[i]) / pr[i]; if (Q[i] > C[i]) { k.glad = a.glad = 1.2; } }; };
  s.post = () => { if (!a.air) a.y = topOf(cr[on]) + 1; };
  s.over = c => { if (told) { const x = X[on], y = G - 5.5 - Q[on]; line(c, [[x - 17, y], [x - 12, y]], Y, 4); line(c, [[x + 12, y], [x + 17, y]], Y, 4); } };
});
mini('plusequals', s => { // the same value was used twice, so its gradient comes back down both ways and adds up
  const N = [[60, 77], [22, 48], [98, 42], [60, 13]], k = s.add({ x: 60, y: 84, w: 25, h: 23, c: R, shape: 'nabla', deco: nablaInk, legs: false }); s.floor = 0; let M = [], lit = 1; s.auto = [4.4, 5.4]; const F = N.slice(1).map((q, i) => s.add({ x: q[0], y: q[1] + 9, w: 18, h: 18, c: i < 2 ? Y : R, legs: false })); s.cr.push(s.cr.shift());
  const go = (path, speed, up, end) => M.push({ path, u: 0, speed, up, end, at: 0 });
  s.act = () => { M = []; s.q = []; k.size(0); lit = 0; go([0, 1, 3], 1.5, true); go([0, 2, 3], 1.5, true, () => { lit = 1; F[2].v_sq = -5; F[2].glad = 0.8; go([3, 1, 0], 1.5, false, () => { k.tw = 17; k.th = 16; k.v_sq = -3; }); go([3, 2, 0], 0.95, false, () => { k.tw = 25; k.th = 23; k.v_sq = -4; k.glad = 1.4; }); }); };
  s.pre = dt => { M.slice().forEach(m => { m.u += dt * m.speed; if (m.u >= 1 && !m.at) { m.at = 1; F[m.path[1] - 1].v_sq = -4; F[m.path[1] - 1].glad = 0.5; } if (m.u >= 2) { M.splice(M.indexOf(m), 1); if (m.end) m.end(); } }); };
  s.under = c => { F[2].c = lit ? R : B; [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(e => line(c, [N[e[0]], N[e[1]]], K, 2.2)); disc(c, N[0][0], N[0][1], 6, B); };
  s.over = c => M.forEach(m => { const i = Math.min(1, Math.floor(m.u)), f = m.u - i, p = N[m.path[i]], q = N[m.path[i + 1]], x = p[0] + (q[0] - p[0]) * f, y = p[1] + (q[1] - p[1]) * f; if (m.up) disc(c, x, y, 4.6, B); else { c.save(); c.translate(x, y + 8); c.beginPath(); SHAPE.nabla(c, 17, 16); c.fillStyle = R; c.fill(); nablaInk(c, { w: 17, h: 16 }); c.restore(); } });
});
mini('mixmatch', s => { // the teacher's halves always go together; the student picks each half by itself, until somebody buckles them up
  const two = x => [s.add({ x, y: G, w: 25, h: 21, c: R, shape: 'circ', blind: true }), s.add({ x, y: 54, w: 23, h: 21, c: R, shape: 'circ', legs: false })], T = two(30), S = two(88), wear = (k, v) => { k.c = v ? B : R; k.shape = v ? 'rect' : 'circ'; k.v_sq = 3; }, coin = () => Math.random() < 0.5 ? 1 : 0; let n = 0, tied = false; s.auto = [1.5, 2]; wear(S[0], 1);
  T[1].deco = (c, o) => { const y = -o.h; box(c, 0, y + 4, 15, 5, K); poly(c, [[-15, y - 2], [0, y - 7], [15, y - 2], [0, y + 3]], K); line(c, [[12, y - 2], [13, y + 6]], Y, 1.8); };
  s.act = () => { n++; tied = n % 8 >= 4; const t = coin(); T.forEach(k => wear(k, t)); T[0].hop(5); s.after(0.5, () => { const a = coin(), b = tied ? a : coin(); wear(S[0], a); wear(S[1], b); S[0].hop(5); if (a === b) S[1].glad = 0.9; }); };
  s.post = () => [T, S].forEach((P, i) => { P[1].y = topOf(P[0]) + (i && !tied ? -4 : 1); });
  s.over = c => { if (tied) { const y = topOf(S[0]); [-7, 7].forEach(d => { line(c, [[88 + d, y - 5], [88 + d, y + 6]], K, 5); line(c, [[88 + d, y - 5], [88 + d, y + 6]], Y, 2.6); }); } };
});
mini('fillin', s => { // you only know which crate each one is in: guess where, move the hill to fit, guess again
  const g = (x, m) => Math.exp(-(((x - m) / 15) ** 2) / 2), BX = [[4, 55], [60, 116]], m = s.val(54, 34, 9), k = new Crit({ c: Y }); let n = 5; s.auto = [1.5, 1.9];
  const cr = [0, 0, 1, 1].map((b, i) => s.add({ x: [26, 45, 67, 82][i], y: G, w: 12, h: 11, c: i % 2 ? B : R, b })), guess = q => { const P = []; for (let x = BX[q.b][0] + 9; x <= BX[q.b][1] - 9; x++) P.push(x); return P[pick(P.map(x => g(x, m.to) + 1e-12))]; };
  s.act = () => { if (n++ > 4) { n = 0; m.to = any([20, 100]); return; } const to = cr.map(guess); cr.forEach((q, i) => s.after(i * 0.12, () => q.jumpTo(to[i], i % 2 && Math.abs(to[i] - to[i - 1]) < 12 ? G - 13 : G, 6))); s.after(0.85, () => { m.to = cr.reduce((a, q) => a + q.tx, 0) / 4; k.glad = 0.7; }); };
  s.pre = (dt, p) => { k.x = m.v; k.y = 40; k.eye = { x: m.v, y: 90 }; k.step(dt, p); };
  s.under = (c, t, nap) => { c.beginPath(); c.moveTo(3, 48); for (let x = 3; x <= 117; x += 2) c.lineTo(x, 48 - 38 * g(x, m.v)); c.lineTo(117, 48); c.closePath(); c.fillStyle = Y; c.fill(); line(c, [[3, 48], [117, 48]], K, 1.6); face(c, m.v, 34, 4, k, nap); };
  s.over = c => BX.forEach(b => { line(c, [[b[0], 60], [b[0], G], [b[1], G], [b[1], 60]], K, 2.8); });
});
mini('vanish', s => { // turn it up until only the biggest counts; now take him away, and what is left?
  const V = [0.85, 1, 0.7], X = [20, 60, 100], ga = s.val(1, 30, 11), cr = V.map((v, i) => s.add({ x: X[i], y: G, w: 20, h: 20, c: [B, R, Y][i] })); let st = 0; s.auto = [1.3, 1.6];
  s.act = () => { st = (st + 1) % 5; if (st === 1) ga.to = 5; if (st === 2) { ga.to = 14; cr[1].glad = 1; } if (st === 3) cr[1].jumpTo(60, -14, 8); if (st === 0) { ga.to = 1; cr[1].jumpTo(60, G, 2); } };
  s.pre = () => { const w = V.map(v => Math.pow(v, Math.max(0.5, ga.v))), z = w.reduce((a, b) => a + b, 0); cr.forEach((k, i) => { k.tw = k.th = 68 * w[i] / z; k.legs = k.w > 7; k.blind = k.w < 9; if (k.w < 9) k.w = Math.max(k.w, 1.6), k.h = Math.max(k.h, 1.6); }); };
  s.over = c => { if (st >= 3) say(c, '?', 60, 62, 40); };
});
mini('lighten', s => { // one in six turns up with a huge sack; better to have all of them carry a sixth
  const D = 25, L = []; let even = false; s.auto = [8, 9]; const put = (x, load) => { const k = s.add({ x, y: G, w: 16, h: 16, c: COL[L.n = ((L.n || 0) + 1) % 3], run: true, load }); L.push(k); }; [104, 79, 54, 29, 4].forEach((x, i) => put(x, i === 2 ? 6 : 0)); L[4].w = L[4].h = 0;
  s.act = () => { even = !even; }; const lug = () => even ? 1 : Math.random() < 1 / 6 ? 6 : 0;
  s.pre = (dt, p, nap) => { if (nap) return; L.forEach(k => { k.x += 19 * dt; k.tx = k.x; k.size(k.x < 9 || k.x > 109 ? 0 : 16); if (k.load === 6) k.sq = Math.min(k.sq, 0.8); }); if (L[0].x > 125) { s.cr.splice(s.cr.indexOf(L.shift()), 1); put(L[L.length - 1].x - D, lug()); } };
  s.over = c => L.forEach(k => { if (!k.load || k.w < 4) return; const r = 6.1 * Math.sqrt(k.load) * Math.min(1, k.w / 16), y = topOf(k) + 1 - r; disc(c, k.x, y, r, '#8a7a5c'); poly(c, [[k.x, y - r + 1], [k.x - r * 0.42, y - r * 1.36], [k.x + r * 0.42, y - r * 1.36]], '#8a7a5c'); line(c, [[k.x - r * 0.26, y - r + 0.5], [k.x + r * 0.26, y - r + 0.5]], K, 1.8); k.arm(c, -1, [k.x - 8, y + r * 0.8], 2); k.arm(c, 1, [k.x + 8, y + r * 0.8], 2); });
});
mini('distribute', s => { // a carries b and a carries c: that is one a too many, so toss them up, become one, and catch both; then back again
  const Z = 51, a = s.add({ x: 29, y: G, w: 23, h: 21, c: R }), a2 = s.add({ x: 91, y: G, w: 23, h: 21, c: R }), b = s.add({ x: 29, y: Z, w: 16, h: 16, c: B, shape: 'rect' }), d = s.add({ x: 91, y: Z, w: 19, h: 17, c: Y, shape: 'half' }), L = s.val(13, 120, 15); let one = false, meet = false; s.auto = [2, 2.7];
  s.act = () => { if (b.air || meet) return; one = !one; a.v_sq = a2.v_sq = -4; b.jumpTo(one ? 48 : 29, Z, 27); d.jumpTo(one ? 71 : 91, Z, 24); if (one) { meet = true; a.tx = a2.tx = 60; } else { a2.x = a.x; a2.v_x = 0; s.cr.splice(1, 0, a2); a.tx = 29; a2.tx = 91; L.to = 13; } b.onland = () => { a.v_sq = -3; b.glad = 0.8; if (one) a.glad = 1.2; }; d.onland = () => { (one ? a : a2).v_sq = -3; d.glad = 0.8; }; };
  s.post = () => { const up = { x: 60, y: 20 }; a.eye = a2.eye = b.air ? up : null; if (meet && a2.x - a.x < 5) { meet = false; s.cr.splice(s.cr.indexOf(a2), 1); a.v_sq = 4; L.to = 25; } };
  s.over = c => s.cr.filter(k => k === a || k === a2).forEach(k => { const l = L.v; line(c, [[k.x - l, Z + 1.5], [k.x + l, Z + 1.5]], K, 3); [-1, 1].forEach(i => k.arm(c, i, [k.x + i * Math.min(l - 2, 17), Z + 2], 2.4)); });
});
mini('sprout', s => { // one symbol splits, and splits again, until what is left at the bottom is a sentence
  const X = (n, i) => 60 + (i - (n - 1) / 2) * 27; let E = [];
  const tree = () => { const mk = d => d > 2 ? { d } : Math.random() < (d ? 0.45 : 1) ? { d, kids: [mk(d + 1), mk(d + 1)] } : { d }, L = q => q.kids ? q.kids.flatMap(L) : [q]; let r; do r = mk(0); while (L(r).length < 3 || L(r).length > 4); const l = L(r); l.forEach((q, i) => { q.x = X(l.length, i); q.c = [R, Y, B, K][i]; }); const at = q => q.x !== undefined ? q.x : (q.x = (at(q.kids[0]) + at(q.kids[1])) / 2); at(r); return r; };
  const put = (q, x, y) => { q.k = s.add(q.kids ? { x, y, w: 14, h: 13, c: K, shape: 'half', legs: false } : { x, y, w: 18, h: 17, c: q.c, shape: ['circ', 'rect', 'half'][Math.round(q.x) % 3] }); return q.k; }, Yd = q => q.kids ? 18 + q.d * 18 : G;
  const grow = (r, now) => { s.cr = []; E = []; put(r, r.x, Yd(r)); const Q = [r]; let i = 0; while (Q.length) { const q = Q.shift(); if (!q.kids) continue; Q.push(...q.kids); const f = () => { q.k.v_sq = -5; q.kids.forEach(z => { E.push([q, z]); const k = put(z, now ? z.x : q.k.x, now ? Yd(z) : q.k.y); if (!now) k.jumpTo(z.x, Yd(z), 5); }); }; if (now) f(); else s.after(0.55 + 0.6 * i++, f); } if (!now) s.after(0.9 + 0.6 * i, () => s.cr.filter(k => k.legs).sort((a, b) => a.tx - b.tx).forEach((k, j) => s.after(j * 0.16, () => { k.hop(6).glad = 1.2; }))); };
  s.auto = [5, 6]; s.act = () => { s.q = []; grow(tree()); }; grow(tree(), true);
  s.under = c => E.forEach(([p, z]) => line(c, [[p.k.x, p.k.y - 2], [z.k.x, topOf(z.k) + 2]], K, 2));
});
mini('stairs', s => { // x = x\u00b2/2 + 1/2: up to the curve, over to the line, and every stair is smaller than the last
  const X = v => 10 + 92 * v, Z = v => 86 - 62 * v, f = v => (v * v + 1) / 2, k = s.add({ x: X(0), y: Z(0), w: 13, h: 13, c: R }); let P = [0], n = 0; s.floor = 0; s.auto = [0.62, 0.8];
  const step = () => P.push(f(P[P.length - 1])); [1, 2, 3].forEach(step); k.x = k.tx = X(P[3]); k.y = Z(P[3]);
  s.act = p => { if (p || n > 14) { n = 0; P = [0]; k.sleep = false; k.jumpTo(X(0), Z(0), 4); return; } n++; if (P.length > 9) { k.sleep = true; return; } step(); const v = P[P.length - 1], d = v - P[P.length - 2]; k.jumpTo(X(v), Z(v), 3 + 14 * d); k.eye = { x: X(1), y: Z(1) }; };
  s.under = c => { const C = []; for (let v = 0; v <= 1.001; v += 0.05) C.push([X(v), Z(f(v))]); for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1]; poly(c, [[X(a), Z(a)], [X(a), Z(b)], [X(b), Z(b)]], Y); } line(c, [[X(0), Z(0)], [X(1), Z(1)]], K, 1.6); line(c, C, B, 2); line(c, [[X(1), Z(1)], [X(1), Z(1) - 17]], K, 1.8); poly(c, [[X(1), Z(1) - 17], [X(1) + 11, Z(1) - 13], [X(1), Z(1) - 9]], R); };
});
mini('apple', s => { // Newton: slide down the tangent, climb back up to the curve, slide again; half the way to the apple every time
  const X = v => 11 + 88 * v, Z = v => G - 60 * (1 - v) * (1 - v), k = s.add({ x: X(0), y: Z(0), w: 16, h: 16, c: B }), ap = s.val(6.5, 90, 11); let v = 0, u = -1, plank = true, n = 0; s.auto = [1.5, 1.9];
  s.act = () => { if (u >= 0 || k.air) return; if (n === 4) { n = 0; v = 0; ap.to = 6.5; k.jumpTo(X(0), Z(0), 12); k.onland = () => { plank = true; }; return; } u = 0; plank = true; };
  s.pre = dt => { if (u < 0) { k.eye = { x: X(1), y: G - 6 }; return; } u = Math.min(1, u + dt * 2.2); const e = u * u, w = (1 + v) / 2; k.x = k.tx = X(v) + (X(w) - X(v)) * e; k.y = Z(v) + (G - Z(v)) * e; k.v_x = 0; k.rot = 0.35 * (1 - v); if (u === 1) { u = -1; k.rot = 0; v = w; n++; plank = false; if (n === 4) { ap.to = 0; k.glad = 1.5; k.hop(8); } else s.after(0.25, () => { k.jumpTo(X(v), Z(v), 6); k.onland = () => { plank = true; }; }); } };
  s.under = c => { const C = []; for (let q = 0; q <= 1.16; q += 0.04) C.push([X(q), Z(q)]); line(c, C, K, 2.6); if (plank && n < 4) line(c, [[X(v), Z(v)], [X((1 + v) / 2), G]], Y, 4.5); const r = Math.max(0, ap.v); if (r > 1) { disc(c, X(1) - r * 0.35, G - r, r * 0.85, R); disc(c, X(1) + r * 0.35, G - r, r * 0.85, R); curve(c, [X(1), G - r * 1.7], [X(1), G - r * 2.2], [X(1) + 3, G - r * 2.5], K, 1.8); } };
});
mini('halves', s => { // one, a half, a quarter, and so on forever: the star adds them all up at once, and they fit exactly
  SHAPE.star5 = (c, w, h) => { for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.3 : 0.56, a = i * Math.PI / 5; c[i ? 'lineTo' : 'moveTo'](w * r * Math.sin(a), -h / 2 - h * r * Math.cos(a)); } c.closePath(); }; EYE.star5 = 0.5;
  const A = 12, z = s.add({ x: 60, y: 30, w: 27, h: 27, c: Y, shape: 'star5', legs: false }); let L = [], one = null, x = A, w = 48, i = 0; s.auto = [0.6, 0.8];
  const next = drop => { const k = s.add({ x: x + w / 2, y: G, w, h: 24, c: [R, B, K][i % 3], shape: 'rect', legs: false, blind: w < 11 }); if (drop) { k.z = 38; k.air = true; } L.push(k); x += w; w /= 2; i++; }; for (let q = 0; q < 6; q++) next(); let wait = 2;
  s.act = () => { if (one) { if (wait-- > 0) return; s.cr = [z]; one = null; L = []; x = A; w = 48; i = 0; return; } if (i < 6) { next(true); return; } wait = 2; z.jumpTo(60, G - 24, 8); z.onland = () => { s.cr = []; one = s.add({ x: 60, y: G, w: 96, h: 24, c: B, shape: 'rect', legs: false, v_sq: -5, glad: 1.4 }); s.cr.push(z); z.glad = 1.4; z.jumpTo(60, 30, 4); }; };
  s.under = c => { line(c, [[11, G], [11, 48]], K, 2.4); line(c, [[109, G], [109, 48]], K, 2.4); };
});
mini('template', s => { // one rule with a hole in it; whatever you drop in, out comes a rule
  const T = [['circ', R], ['rect', B], ['tri', Y], ['half', R], ['circ', Y], ['rect', R], ['tri', B]], hole = r => (c, o) => { if (!o.fill) { c.save(); c.setLineDash([2.5, 2.5]); ring(c, 0, -r - 3, r, W, 1.8); c.restore(); return; } c.save(); c.translate(0, -3 - (o.fill[0] === 'tri' ? 0.5 : 0)); c.beginPath(); SHAPE[o.fill[0]](c, r * 2, r * 2); c.fillStyle = o.fill[1]; c.fill(); c.restore(); };
  const k = s.add({ x: 24, y: G, w: 34, h: 40, c: K, shape: 'half', eyeAt: 0.72, deco: hole(7.5) }), out = []; let n = 0, d = null; s.auto = [1.7, 2.2];
  const make = (x, f) => { const q = s.add({ x, y: G, w: 20, h: 25, c: K, shape: 'half', eyeAt: 0.74, deco: hole(4.6), fill: f }); out.unshift(q); return q; }; [2, 1, 0].forEach(i => make(56 + 25 * i, T[n++]));
  s.act = () => { if (d) return; const f = T[n++ % T.length]; d = { f, y: -4, v: 0 }; };
  s.post = dt => { if (!d) return; d.v += 420 * dt; d.y += d.v * dt; if (d.y > 30) { const f = d.f; d = null; k.fill = f; k.v_sq = -5; k.glad = 0.6; s.after(0.4, () => { k.fill = null; k.v_sq = 3; out.forEach((q, i) => { q.tx = 56 + 25 * (i + 1); }); make(30, f).jumpTo(56, G, 18); s.cr.push(s.cr.splice(s.cr.indexOf(k), 1)[0]); if (out.length > 3) { const g = out.pop(); g.tx = 112; g.size(0); s.after(0.8, () => s.cr.splice(s.cr.indexOf(g), 1)); } }); } };
  s.over = c => { if (!d) return; c.save(); c.translate(24, d.y + 8); c.beginPath(); SHAPE[d.f[0]](c, 15, 15); c.fillStyle = d.f[1]; c.fill(); c.restore(); };
});
mini('leash', s => { // run off along the ledge as far as you like: the leash pulls you back to where it is shortest, straight above, at a right angle
  const L = 35, H = [60, 55], k = s.add({ x: 60, y: L, w: 23, h: 21, c: R, shape: 'half' }), b = s.add({ x: 60, y: G, w: 22, h: 16, c: B }); let v = 0, side = 1, st = 'home', held = 0;
  s.auto = [4.6, 5.4]; s.act = p => { if (st === 'run') return; side = p ? (p.x > k.x ? -1 : 1) : -side; st = 'run'; held = 0; k.glad = b.glad = 0; k.v_sq = -3; };
  s.pre = (dt, p, nap) => {
    if (nap) { k.x = 60; v = 0; st = 'home'; } const d = k.x - 60, far = side * d;
    if (st === 'run') { v = side * 62 * clamp(1.12 - far / 40, 0, 1); if (far > 34) held += dt; if (held > 0.6) { st = 'back'; b.v_sq = 5; } }
    if (st === 'back') { v += (-105 * d - 5.2 * v) * dt; if (Math.abs(d) < 0.8 && Math.abs(v) < 6) { st = 'home'; v = 0; k.x = 60; k.hop(6); k.glad = b.glad = 1.5; } }
    k.x += v * dt; k.tx = k.x; k.run = st === 'run'; k.rot = st === 'run' ? side * 0.2 : clamp(-v / 420, -0.35, 0.35); k.eye = st === 'home' ? null : { x: 60 + side * 90, y: L - 10 }; if (st === 'back') k.eye = { x: 60, y: 90 };
    b.rot = clamp(d / 170, -0.24, 0.24); b.eye = { x: k.x, y: L - 10 };
  };
  s.under = c => { const d = Math.abs(k.x - 60); line(c, [[3, L], [117, L]], K, 2.5); if (st === 'home') line(c, [[69, L + 1], [69, L + 9], [60, L + 9]], K, 2.2); line(c, [H, [k.x, L - 5 - k.z]], R, 3.6 - d * 0.045); };
  s.over = c => { [-1, 1].forEach(i => curve(c, [b.x + i * 10, 71], [b.x + i * 16, 57], [H[0] + i, H[1] + 1], K, 2.4)); disc(c, H[0], H[1], 2.6, K); };
});
mini('luckydraw', s => { // two critters draw a card each, and the high card gloats while the low one sulks; then they swap cards, and so do their moods: it was the cards all along
  const k = [s.add({ x: 24, y: G, w: 25, h: 21, c: R }), s.add({ x: 96, y: G, w: 24, h: 20, c: B, shape: 'half' })], HX = [24, 96], HY = 33, DECK = [60, 72];
  const cards = [0, 1].map(i => ({ x: DECK[0], y: DECK[1], from: DECK, to: DECK, at: i, v: 1, up: 0 })); let st = 'idle', u = 0;
  const deal = () => { const a = 1 + Math.floor(rnd(0, 6)); let b = 1 + Math.floor(rnd(0, 5)); if (b >= a) b++; cards[0].v = a; cards[1].v = b; };      // two different cards out of 1 to 6, each pair equally likely
  const go = (n, f) => { st = n; u = 0; cards.forEach(d => { d.from = [d.x, d.y]; d.to = f ? f(d) : d.to; }); }, hand = d => [HX[d.at], HY], mood = () => k.forEach((q, i) => { const mine = cards.find(d => d.at === i), win = mine.v > cards.find(d => d !== mine).v;
    q.sad = !win; q.glad = win ? 1.9 : 0; if (win) { q.hop(9); s.after(0.42, () => { if (st === 'look') q.hop(6); }); } else q.v_sq = 5; });
  const swap = () => { cards.forEach(d => d.at = 1 - d.at); k.forEach(q => { q.sad = false; q.glad = 0; }); go('swap', hand); }; let swaps = 0;
  s.auto = [0.7, 1.1]; s.act = p => { if (st === 'idle') { deal(); swaps = 0; cards.forEach((d, i) => { d.at = i; }); k.forEach(q => q.hop(4)); go('draw', hand); } else if (p && st === 'look') swap(); };
  s.pre = (dt, p, nap) => {
    if (nap) { st = 'look'; cards.forEach((d, i) => { d.at = i; [d.x, d.y] = hand(d); d.up = 1; d.v = i ? 2 : 5; }); k[0].sad = false; k[1].sad = true; k[0].glad = 1; return; }
    u += dt; const T = { draw: 0.5, flip: 0.35, look: 1.9, swap: 0.6, hide: 0.35, back: 0.45 }[st] || 9, w = clamp(u / T, 0, 1), e = w * w * (3 - 2 * w);
    if (st === 'draw' || st === 'swap' || st === 'back') cards.forEach((d, i) => { d.x = d.from[0] + (d.to[0] - d.from[0]) * e; d.y = d.from[1] + (d.to[1] - d.from[1]) * e + (st === 'swap' ? (d.at ? -13 : 13) * Math.sin(Math.PI * e) : 0); });
    if (st === 'flip') cards.forEach(d => d.up = w); if (st === 'hide') cards.forEach(d => d.up = 1 - w);
    if (u >= T && st !== 'idle') { if (st === 'draw') go('flip'); else if (st === 'flip' || st === 'swap') { go('look'); mood(); } else if (st === 'look') { if (swaps++) { k.forEach(q => q.sad = false); go('hide'); } else swap(); } else if (st === 'hide') go('back', () => DECK); else if (st === 'back') go('idle'); }
    k.forEach((q, i) => { q.rot = q.sad ? (i ? 0.12 : -0.12) : 0; q.eye = st === 'look' ? (q.sad ? { x: HX[i] + (i ? 14 : -14), y: 130 } : null) : st === 'idle' ? { x: 60, y: 74 } : { x: cards.find(d => d.at === i).x, y: 30 }; });
  };
  const PIPS = { 1: [[0, 0]], 2: [[0, -7], [0, 7]], 3: [[0, -8], [0, 0], [0, 8]], 4: [[-4.5, -7], [4.5, -7], [-4.5, 7], [4.5, 7]], 5: [[-4.5, -7.5], [4.5, -7.5], [0, 0], [-4.5, 7.5], [4.5, 7.5]], 6: [[-4.5, -8.5], [4.5, -8.5], [-4.5, 0], [4.5, 0], [-4.5, 8.5], [4.5, 8.5]] };
  const rect = (c, x, y, w, h, f) => { poly(c, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], f); line(c, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2, y - h / 2]], K, 1.8); };
  s.under = c => { [0, 1, 2].forEach(i => rect(c, 60, G - 2 - i * 3.6, 22, 3.6, Y)); };
  s.over = c => { cards.forEach(d => { const f = Math.abs(Math.cos(Math.PI * d.up)), face = d.up > 0.5, inDeck = st === 'idle'; if (inDeck) return;
      const w = Math.max(1.5, 22 * f), small = (st === 'draw' || st === 'back') ? clamp((72 - d.y) / 14, 0.15, 1) : 1; const y = d.y - (st === 'look' ? k[d.at].z : 0); rect(c, d.x, y, w, 31 * small, face ? W : Y);
      if (face && small === 1) PIPS[d.v].forEach(q => poly(c, [[d.x + q[0] * f, y + q[1] - 4], [d.x + (q[0] + 3) * f, y + q[1]], [d.x + q[0] * f, y + q[1] + 4], [d.x + (q[0] - 3) * f, y + q[1]]], R)); });
    if (st === 'flip' || st === 'look' || st === 'hide') k.forEach((q, i) => { [-1, 1].forEach(j => line(c, [[q.x + j * 10, G - 13 - q.z], [q.x + j * 11.5, HY + 15 - q.z]], K, 2.3)); }); };
});

mini('samegang', s => { // the same three stroll past the doorman, who counts 1; they sneak round and pass again in another order, 2; the third time he knows them, and turns the counter back to 1
  const g = [s.add({ x: -20, y: G, w: 18, h: 17, c: R }), s.add({ x: -40, y: G, w: 15, h: 15, c: B, shape: 'rect' }), s.add({ x: -60, y: G, w: 19, h: 18, c: Y, shape: 'tri' })];
  const man = s.add({ x: 101, y: 34, w: 21, h: 15, c: K, shape: 'half' }), n = s.val(0, 150, 15), GAP = 20, SPEED = 66, STOP = 70;
  const all = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; let ord = all[0], left = [], hx = -10, pass = 0, st = 'walk', u = 0, bang = 0;
  const line3 = () => ord.forEach((i, j) => { g[i].x = g[i].tx = Math.min(101, hx - j * GAP); }), enter = () => { if (!left.length || pass === 0) left = all.slice().sort(() => Math.random() - 0.5); ord = left.pop(); hx = -10; st = 'walk'; u = 0; };  // every pass is a new order: each trace once
  const caught = () => { st = 'caught'; u = 0; bang = 1; man.hop(9); g.forEach(k => { k.v_sq = 4; }); };
  s.auto = null; s.act = p => { if (p && st === 'walk' && hx > 45 && hx < 86) caught(); else if (p) man.hop(6); };
  s.pre = (dt, p, nap) => {
    if (nap) { hx = STOP; line3(); n.v = n.to = 1; g.forEach(k => { k.run = false; }); return; }
    u += dt; bang = Math.max(0, bang - dt);
    if (st === 'walk') { hx += SPEED * dt; if (pass === 2 && hx >= STOP) caught(); else if (hx - 2 * GAP > 97) { n.to = ++pass; man.hop(4); st = 'gone'; u = 0; } }
    else if (st === 'gone') { if (u > 0.25) enter(); }
    else if (st === 'caught') { if (u > 0.75) { st = 'fix'; u = 0; n.to = 1; man.v_sq = -5; } }
    else if (st === 'fix') { if (u > 0.45 && g[0].glad <= 0 && u < 0.6) { g.forEach((k, i) => { k.glad = 1.5; s.after(i * 0.09, () => k.hop(7)); }); man.glad = 1.2; } if (u > 2) { st = 'leave'; u = 0; } }
    else if (st === 'leave') { hx -= 105 * dt; if (hx < -12) { st = 'rest'; u = 0; n.to = 0; } }
    else if (u > 0.5) { pass = 0; enter(); }
    line3(); const go = st === 'walk' || st === 'leave'; g.forEach(k => { k.run = go; k.eye = st === 'walk' ? { x: k.x + 40, y: G - 12 } : st === 'leave' ? { x: k.x - 40, y: G - 12 } : { x: 101, y: 26 }; });
    man.eye = st === 'gone' || st === 'rest' ? { x: 10, y: 60 } : { x: g[ord[0]].x, y: G - 10 };
  };
  s.over = (c, t) => {                                                         // the booth, in front of whoever walks in behind it, and its counter
    poly(c, [[86, 34], [116, 34], [116, G], [86, G]], DIM, K, 2.2); line(c, [[83, 34], [118, 34]], K, 3);
    c.save(); c.beginPath(); c.rect(93, 41, 17, 21); c.fillStyle = W; c.fill(); c.clip(); c.fillStyle = K; c.font = "900 17px 'Jost Black', Jost, Futura, 'Arial Black', sans-serif"; c.textAlign = 'center'; c.textBaseline = 'middle';
    [0, 1, 2, 3].forEach(i => c.fillText(i, 101.5, 52.5 + (i - n.v) * 21)); c.restore(); c.textBaseline = 'alphabetic';
    poly(c, [[93, 41], [110, 41], [110, 62], [93, 62]], null, K, 2);
    if (bang > 0.2) { const x = 84, y = 11; line(c, [[x, y], [x, y + 8]], R, 3.4); disc(c, x, y + 13, 2, R); }
  };
});
// Before anybody is put on stage: on the blog, a heading names its post and gets that post's act, and the archive's tags are counted and hung up.
const actOf = title => ACTS_OF[title];
document.querySelectorAll('canvas[data-post]').forEach(cv => { cv.dataset.act = actOf(cv.dataset.post) || 'dash'; }); // the last is a stand-in, for a post without its own yet
// Two of them stand on the box at the end of an article, where questions are welcome.
document.querySelectorAll('.post-closing').forEach(box => { const cv = document.createElement('canvas'); cv.dataset.act = 'ask'; cv.setAttribute('aria-hidden', 'true'); box.prepend(cv); box.classList.add('asked'); });
// A building crew stands on the box that says a post is a draft, with robots if the box says that it was written with AI.
document.querySelectorAll('.draft-banner').forEach(box => { const cv = document.createElement('canvas'); cv.dataset.act = /\bAI\b/.test(box.textContent) ? 'draftbots' : 'drafting'; cv.dataset.size = '240x90'; cv.setAttribute('aria-hidden', 'true'); box.prepend(cv); for (let i = 0; i < 2; i++) box.append(Object.assign(document.createElement('i'), { className: 'lamp' })); box.classList.add('staffed'); });
{ const box = document.querySelector('#tags'), n = {}; if (box && !box.querySelector('button')) {
  document.querySelectorAll('#postlist > li[data-g]').forEach(li => li.dataset.g.split(' ').filter(Boolean).forEach(g => { n[g] = (n[g] || 0) + 1; }));
  const add = (text, more) => { const b = Object.assign(document.createElement('button'), { type: 'button' }); b.append(...text); more(b); box.append(b); };
  add(['All'], b => { b.dataset.g = ''; });
  Object.keys(n).sort((a, b) => n[b] - n[a]).forEach(g => add([(TAG_NAMES[g] || g[0].toUpperCase() + g.slice(1).replace(/-/g, ' ')) + ' ', Object.assign(document.createElement('small'), { textContent: n[g] })], b => { b.dataset.g = g; b.hidden = n[g] < 5; }));
  add(['More tags'], b => { b.id = 'moretags'; });
} }
// Shared by the homepage and the blog (critters/blog.py): putting critters on their stages, poking them, and the folded filters.
document.querySelectorAll('canvas[data-act]').forEach(mount);
const $ = id => document.getElementById(id), stageOf = id => $(id) && $(id)._s;
addEventListener('pointermove', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerdown', e => { ptr = { x: e.clientX, y: e.clientY }; }, { passive: true });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => { ptr = null; }, 900); });
document.addEventListener('pointerleave', () => { ptr = null; });

// Poking. The big stages sit in buttons, so the keyboard works too; the little ones are decoration.
document.addEventListener('click', e => { const b = e.target.closest('button.poke'), cv = b ? b.querySelector('canvas') : e.target.closest('canvas[data-act]'); if (!cv || !cv._s) return; const s = cv._s; s.poke(e.detail ? s.local({ x: e.clientX, y: e.clientY }) : { x: s.W / 2, y: s.H / 2, key: true }); });


// Scrolling gives everybody a jolt.
{ let y = scrollY, t = 0; addEventListener('scroll', () => { const d = Math.abs(scrollY - y), now = performance.now(); if (now - t > 160) { if (d > 90 && !nap) seen.forEach(s => s.cr.forEach(c => { if (!c.air) c.v_sq = -clamp(d / 70, 1, 4); })); y = scrollY; t = now; } }, { passive: true }); }

const remount = cv => { const o = cv._s; io.unobserve(cv); seen.delete(o); stages.splice(stages.indexOf(o), 1); mount(cv).say = o.say; };

// The filters stay folded behind one button, which names what is picked.
const folded = (id, block, none, clear) => { const b = $(id), box = $(block), x = b.nextElementSibling, w = box.querySelector('canvas')._s, name = b.querySelector('span'), up = () => b.getAttribute('aria-expanded') === 'true';
  const set = open => { if (open === up()) return; b.setAttribute('aria-expanded', open); b.querySelector('canvas')._s.act(); if (open) { box.hidden = false; w.W = w.cv.clientWidth; w.H = w.cv.clientHeight; fit(w); w.toggle(true); w.lay(); seen.add(w); wake(); w.paintNow(); } else w.toggle(false, () => { box.hidden = true; }); }; b.onclick = () => set(!up()); x.onclick = () => { clear(); b.focus({ preventScroll: true }); }; return { set, name: t => { name.textContent = t || none; b.classList.toggle('picked', !!t); x.hidden = !t; const k = b.querySelector('canvas')._s; if (nap && k.paintNow) k.paintNow(); if (nap && !box.hidden) { w.pre(0); w.paintNow(); } } }; };
const label = b => b.firstChild.textContent.trim();

// Everyone stands still for visitors who ask for reduced motion.
mq.addEventListener('change', () => setNap(mq.matches));

// Stages as wide as the page are set up again when the width changes.
{ let w = innerWidth, t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { seen.forEach(fit); if (innerWidth !== w) { w = innerWidth; document.querySelectorAll('canvas[data-size^=auto]').forEach(cv => { if (cv.offsetWidth) remount(cv); }); } if (nap) seen.forEach(s => s.paintNow()); }, 200); }); }
document.fonts && document.fonts.ready.then(() => seen.forEach(s => s.paintNow()));
if ($('guide')) {
// The blog's pages (and /hair/): somebody stands on the current room's name ("Blog"), and the archive has its tags. It works on the blog's template (template.html in the blog repo). critters/build.py wraps this and the shared scripts into critters/critters.js.
const here = [...document.querySelectorAll('#doors a:not(#home)')].findIndex(a => a.hasAttribute('aria-current')), guide = stageOf('guide'), stand = () => { guide.W = guide.cv.clientWidth; guide.H = guide.cv.clientHeight; fit(guide); guide.go(here < 0 ? 1 : here, false); guide.paintNow(); };
stand(); addEventListener('resize', () => setTimeout(stand, 210)); document.fonts && document.fonts.ready.then(stand);
{ const cv = document.querySelector('.top canvas'); if (cv && !nap) cv._s.after(0.25, () => cv._s.cr.forEach(c => { if (c.legs && !c.air) c.hop(9).glad = 1.2; })); }
// Math that is wider than the column (on a phone) shrinks to fit, so that it doesn't make the whole page wider than the screen. The blog's template does this for display equations.
let fitMath = null, rolling = false; // rolling: a proof is being opened (proof.js), so this waits
{ const text = document.querySelector('.entry-content'), blockOf = e => { while (e !== text && getComputedStyle(e).display.startsWith('inline')) e = e.parentElement; return e; }; let t;
  // A line should not start with the comma or period after some math, or end with the parenthesis before it.
  const hold = el => el.querySelectorAll('mjx-container:not([display="true"])').forEach(m => { if (m.closest('.held,svg')) return;
    const b = m.previousSibling, a = m.nextSibling, pre = b && b.nodeType === 3 && b.data.match(/[(\[“"]+$/), post = a && a.nodeType === 3 && a.data.match(/^[,.;:)\]!?’”"%]+/); if (!pre && !post) return;
    const h = document.createElement('span'); h.className = 'held'; m.before(h);
    if (pre) { b.data = b.data.slice(0, -pre[0].length); h.append(pre[0]); } h.append(m); if (post) { a.data = a.data.slice(post[0].length); h.append(post[0]); } });
  if (text) fitMath = (el = text) => { const L = []; el.querySelectorAll('mjx-container:not([display="true"])').forEach(m => { if (m.style.fontSize) m.style.fontSize = ''; }); hold(el); // measure first, then change
    el.querySelectorAll('mjx-container:not([display="true"])').forEach(m => { const w = m.getBoundingClientRect().width; if (w < 200) return; const room = blockOf(m.parentElement).clientWidth; if (room > 80 && w > room) L.push([m, room / w * 0.99]); });
    L.forEach(([m, k]) => { m.style.fontSize = parseFloat(getComputedStyle(m).fontSize) * k + 'px'; }); };
  if (text) new ResizeObserver(() => { clearTimeout(t); const go = () => { if (rolling) t = setTimeout(go, 200); else fitMath(); }; t = setTimeout(go, 120); }).observe(text); } // typesetting, opening a proof and turning the phone all change its size
// Opening a proof on the blog. The end-of-proof mark is a critter: a small black square. While the proof is closed he naps at the end of its line;
// to open it he log-rolls the paper down over the text, hops off where the proof ends, and sits down as the mark. A tap on him rolls it back up.
// The page is laid out only once, when it opens (or after it has closed). In between nothing is repainted but his own canvas: ready-painted layers slide, so that it stays smooth on a phone.
// It works on <details class="derivation">, and on the homepage's <details class="origins"> (in About). Without a .qed inside (a derivation, a definition) he sits in the corner instead.
const FEET = 84, MID = 68; // the canvas is as wide as the box and travels with him; he sits at FEET, the middle of the roll at MID
ACTS.proof = s => {
  s.floor = 0; s.own = true; s.auto = null; const cv = s.cv, D = cv.closest('details'), sum = D.querySelector('summary'), body = D.querySelector('.unrolled'), box = D.closest('div.theorem') || D, qed = body.querySelector('.qed');
  const k = s.add({ x: 0, y: FEET, w: 15, h: 15, c: K, shape: 'rect' }); let dir = 0, y = 0, full = 0, top = 0, T = 0, spin = 0, late = 9, want = D.open;
  const PAD = box === D ? 14 : 28, put = t => { T = t; cv.style.transform = `translateY(${t}px)`; };
  const origin = () => { const r = D.getBoundingClientRect(); return { left: r.left + D.clientLeft, top: r.top + D.clientTop }; };
  // where he sits, in the box's own coordinates: [the middle, the bottom]. Always in the same column, at the right end of the text: as the mark; closed, on the line of the word "Proof"; open without a mark, in the corner
  const line0 = Object.assign(document.createElement('i'), { className: 'baseline' }); cv.before(line0);
  const spot = () => { const o = origin(), t = sum.getBoundingClientRect(), x = t.right - o.left - 7.5;
    if (D.open && qed) { const m = (qed.querySelector('mjx-c, svg') || qed).getBoundingClientRect(), q = m.width ? m : qed.getBoundingClientRect(); return [q.right - o.left - 7.5, q.bottom - o.top]; }
    return [x, D.open ? box.getBoundingClientRect().bottom - o.top - (box === D ? 12 : 16) : line0.getBoundingClientRect().bottom - o.top]; };
  const shift = t => { t = Math.round(t); k.y += T - t; put(t); }; // move the canvas without moving him
  const rest = hop => { const [x, f] = spot(); shift(f - FEET); k.run = false; k.legs = false; k.edge = 0; k.tw = k.th = 15; k.sleep = !D.open;
    if (hop) { k.jumpTo(x + PAD, f - T, 16); k.glad = D.open ? 1.6 : 0; } else { k.x = k.tx = x + PAD; k.y = f - T; k.z = 0; k.air = false; k.w = k.tw; k.h = k.th; k.v_x = 0; } };
  const tight = () => { if (window.fitDisplayMath && [...body.querySelectorAll('mjx-container[display="true"]')].some(m => m.scrollWidth > m.clientWidth + 0.5)) window.fitDisplayMath(); if (fitMath) fitMath(body); }; // so that nothing changes size once it is open
  // Three things slide together, by the same animation, which the browser runs by itself however busy the page is: the roll, everything below the box,
  // and a sheet over the text that is still rolled up. The sheet's top edge is the bottom of the box; the rest of it is bare page.
  // It is a little wider than the box (LAP): with equal edges, rounding to the screen's pixels could leave the box's side border showing as a stray line.
  const LAP = 3, sheet = Object.assign(document.createElement('div'), { className: 'unread' }); sheet.append(document.createElement('div')); sheet.firstChild.style.margin = `0 ${LAP}px`;
  let moved = false, moves = [], main = null, from = 0, to = 0, left = 0, right = 0;
  const at = () => { const q = main && main.effect.getComputedTiming().progress; return q == null ? (dir > 0 ? from : to) : from + (to - from) * q; };
  const start = (a, b, secs, ease) => { from = a; to = b; const o = origin(), r = box.getBoundingClientRect(), t = body.getBoundingClientRect(), pad = r.bottom - t.bottom, far = innerHeight + full + 60, L = [];
    left = r.left - o.left + PAD; right = r.right - o.left + PAD; sheet.style.cssText = `left:${r.left - o.left - LAP}px;width:${r.width + 2 * LAP}px;top:${t.bottom - o.top}px;height:${full + pad}px`; sheet.firstChild.style.height = pad + 'px'; D.append(sheet); box.style.isolation = 'isolate';
    for (let e = D; e && e !== document.body; e = e.parentElement) for (let n = e.nextElementSibling; n; n = n.nextElementSibling) { const b = n.getBoundingClientRect(); if (b.top > far) break; if (b.height) L.push(n); }
    const slide = (el, off) => el.animate([{ transform: `translateY(${off + a}px)` }, { transform: `translateY(${off + b}px)` }], { duration: secs * 1000, easing: ease, fill: 'both' });
    main = slide(cv, top - MID); moves = [main, slide(sheet, -full), ...L.map(n => slide(n, -full))]; const m = main; m.onfinish = () => { if (m === main) end(); }; };
  const stop = () => { moves.forEach(m => m.cancel()); moves = []; main = null; sheet.remove(); box.style.isolation = ''; };
  const rowY = () => body.getBoundingClientRect().top - origin().top;
  const end = () => { const up = dir < 0, was = body.getBoundingClientRect().top + to + box.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom; T = top - MID + to; dir = 0; late = 0; rolling = false; if (up) D.open = false; stop();
    if (up && moved) scrollBy({ top: box.getBoundingClientRect().bottom - was, behavior: 'instant' }); // rolled up from the far end: the box closes where the roll was
    document.documentElement.style.overflowAnchor = ''; rest(origin().top + spot()[1] < innerHeight + 10); s.paintNow(); }; // below the screen he is simply there, waiting
  s.turn = open => { want = open;
    if (dir) { dir = -dir; moves.forEach(m => m.reverse()); return; }
    if (open) { D.open = true; tight(); } full = body.offsetHeight; top = rowY(); rolling = true; document.documentElement.style.overflowAnchor = 'none';
    const y0 = body.getBoundingClientRect().top, seen1 = innerHeight - y0 + 40, bar = $('doors') && getComputedStyle($('doors')).position === 'sticky' ? 110 : 40; // no time is spent on what is off the screen
    const a = open ? 0 : clamp(seen1, 0, full), b = open ? Math.min(full, Math.max(seen1, 60)) : clamp(bar - y0, 0, a); moved = b > 0 && !open; dir = open ? 1 : -1;
    start(a, b, clamp(0.36 + Math.abs(a - b) / 1300, 0.5, 1), open && b < full ? 'cubic-bezier(.4,0,.8,.75)' : 'cubic-bezier(.42,0,.3,1)');
    const Tn = top - MID + a; k.y += T - Tn; if (Math.abs(k.y - MID) > 90) k.y = MID - 14; T = Tn; y = a; k.legs = k.run = true; k.edge = 3; k.sleep = false; k.tw = k.th = 19; k.glad = 0; k.jumpTo(PAD + (s.W - 2 * PAD) * 0.8, MID - rad() + 2, 9); seen.add(s); wake(); s.paintNow(); };
  const rad = () => { const u = full ? y / full : 0; return (14 - 6 * u) * clamp((full - y) / 30 + 0.3, 0, 1); }; // the more is written out, the less is left on the roll
  s.pre = (dt, p) => { const was = late; late += dt; if (!dir) { if (was < 0.8 && late >= 0.8) s.place(); if (k.sleep && (sum.matches(':hover') || sum.matches(':focus-visible'))) { k.sleep = false; k.hop(7); } else if (!D.open && !k.sleep && !k.air && !sum.matches(':hover') && !sum.matches(':focus-visible')) k.sleep = true; return; }
    const now = at(); spin += (now - y) / 12; y = now; k.rot += (Math.sin(s.t * 9) * 0.09 - k.rot) * Math.min(1, dt * 10); };
  s.post = dt => { if (!dir) { k.rot += (0 - k.rot) * Math.min(1, dt * 14); return; } k.y = MID - rad() + 2; };
  s.over = (c, t, nap) => {
    if (dir) { const a = left, e = right, r = rad(), m = MID, w = e - a;
      c.fillStyle = PAPER; c.fillRect(a - 2, m - r - 2, w + 4, r * 2 + 4); c.fillStyle = W; c.fillRect(a, m - r, w, r * 2);
      c.save(); c.beginPath(); c.rect(a, m - r, w, r * 2); c.clip(); for (let i = 0; i < 5; i++) { const q = ((spin + i * TAU / 5) % TAU + TAU) % TAU; if (q < Math.PI) line(c, [[a + 24, m - Math.cos(q) * r], [a + 24 + (w - 60) * [0.8, 0.55, 0.92, 0.4, 0.7][i], m - Math.cos(q) * r]], DIM, 2.2 * Math.sin(q) + 0.2); } c.restore();
      line(c, [[a, m - r], [e, m - r]], K, 2); line(c, [[a, m + r], [e, m + r]], K, 2);
      [a, e].forEach(x => { c.beginPath(); c.ellipse(x, m, 5, r, 0, 0, TAU); c.fillStyle = W; c.fill(); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); c.beginPath(); for (let q = 0; q < 12; q++) { const f = q / 11, g = spin + f * 8; c.lineTo(x + Math.cos(g) * 3.6 * f, m + Math.sin(g) * r * 0.75 * f); } c.lineWidth = 1.2; c.stroke(); });
      [-1, 1].forEach(i => k.arm(c, i, [k.x + i * (17 + Math.sin(t * 9 + i) * 2), k.y - k.z - 14 + Math.sin(t * 11 + i * 1.4) * 4], 2.2)); }
    k.draw(c, t, nap); };
  s.place = () => { if (dir) return; rest(false); s.paintNow && s.paintNow(); };
  sum.addEventListener('click', e => { if (nap || e.defaultPrevented || e.target.closest('a')) return; e.preventDefault(); s.turn(!want); });
  D.addEventListener('toggle', () => { if (!dir && want !== D.open) { want = D.open; s.place(); } }); // opened by a search in the page, a link, or without motion
  if (qed) qed.addEventListener('click', () => { if (nap) { D.open = false; return; } if (D.open && !dir) s.turn(false); });
  new ResizeObserver(() => { if (!dir && late > 0.8) s.place(); }).observe(box);
  s.place();
};
document.querySelectorAll('.entry-content details.derivation, details.origins').forEach(D => { const sum = D.querySelector('summary'); if (!sum) return;
  const body = Object.assign(document.createElement('div'), { className: 'unrolled' }); [...D.childNodes].forEach(n => { if (n !== sum) body.append(n); }); D.append(body);
  const cv = Object.assign(document.createElement('canvas'), { className: 'roller' }); cv.dataset.act = 'proof'; cv.dataset.size = 'fit'; cv.setAttribute('aria-hidden', 'true'); sum.append(cv); mount(cv); });
}
if ($('postlist')) {
// The blog archive: pick tags to narrow it down. Tags that would leave nothing are switched off. #tag=x and #tags=x,y work as they do on the blog.
const tagsUI = folded('bytag', 'tags', 'Tags', () => { picked.clear(); sift(true); note(); });
const posts = [...document.querySelectorAll('#postlist > li')], tagb = [...document.querySelectorAll('#tags button[data-g]')], picked = new Set(), tagsOf = p => p.dataset.g.split(' ');
function sift(play) {
  let any = null; for (let i = posts.length; i--;) { const p = posts[i]; if (p.classList.contains('yr')) { p.hidden = !any; any = null; } else { p.hidden = ![...picked].every(g => tagsOf(p).includes(g)); any = any || !p.hidden; } }
  const left = posts.filter(p => p.dataset.g !== undefined && !p.hidden), can = new Set(left.flatMap(tagsOf)); tagb.forEach(b => { const g = b.dataset.g; b.setAttribute('aria-pressed', g ? picked.has(g) : !picked.size); b.disabled = !!g && !can.has(g); if (picked.has(g)) b.hidden = false; });
  tagsUI.name([...picked].map(g => label(tagb.find(b => b.dataset.g === g))).join(' + ')); $('shownp').textContent = picked.size ? `${left.length} post${left.length === 1 ? '' : 's'}` : ''; if (play && !nap) setTimeout(() => left.slice(0, 12).forEach((p, i) => { const s = p.querySelector('canvas')._s; s.after(i * 0.05, () => s.cr.forEach(c => { if (c.legs && !c.air) c.hop(8); })); }), 60);
}
const note = () => { try { history.replaceState(null, '', picked.size ? '#tags=' + [...picked].map(encodeURIComponent).join(',') : $('lobby') ? '#blog' : location.pathname); } catch (e) {} };
const readTags = () => { const m = location.hash.match(/^#tags?=(.+)/); picked.clear(); if (m) m[1].split(',').forEach(g => { g = decodeURIComponent(g).toLowerCase(); if (tagb.some(b => b.dataset.g === g)) picked.add(g); }); sift(); };
tagb.forEach(b => { b.onclick = () => { const g = b.dataset.g; if (!g) picked.clear(); else if (!picked.delete(g)) picked.add(g); sift(true); note(); }; });
$('moretags').onclick = () => { const open = $('moretags').textContent === 'More tags'; tagb.forEach(b => { if (b.dataset.g && +b.querySelector('small').textContent < 5) b.hidden = !open && !picked.has(b.dataset.g); }); $('moretags').textContent = open ? 'Fewer tags' : 'More tags'; const w = $('tags').querySelector('canvas')._s; w.lay(); }; readTags();

}
window.critters = { mount, act: actOf, unmount: cv => { const s = cv._s; if (!s) return; io.unobserve(cv); seen.delete(s); stages.splice(stages.indexOf(s), 1); } };
})();
