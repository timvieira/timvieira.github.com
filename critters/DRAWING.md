# Drawing a critter's act

Every paper and post has an act of its own: a small looping scene, 120 × 90, shown beside its title on the homepage, on the blog, and in the research graph.

## What makes a good one

1. **Read the abstract or the post first.** Not the title. Find the one idea that makes the work what it is, and let the critters *do* it: speculative decoding runs ahead,
   value functions run along collecting rewards, a steered embedding is balanced on a head, the bias in a test is found with a magnifying glass.
2. **It must be recognizable without words.** No captions, and nothing that explains the joke. A single symbol or digit is fine where it is part of the scene.
3. **Playful, and simple.** One idea, one to four critters, one or two props. If it needs a paragraph to describe, it is too much. "Mid" is a critter that only hops next to a prop: rework it.
4. **No duplicates.** Look at the acts there are (`grep "^mini(" *.js`; each has a comment saying what happens) and don't repeat a scene.
   Characters may recur where they mean the same thing: the critter shaped like ∇ (`shape: 'nabla'`, `deco: nablaInk`) is always the gradient.
5. **The math must be right.** If something is sampled, sample it from the real distribution; if a sum is conserved, conserve it.
6. **Critters do the moving.** No fades, zooms or slides. Flat colors only: `R`, `B`, `Y`, `K` (ink), `W`, `DIM` (sand), on paper.

## How

Add the act to `acts_papers.js` or `acts_posts.js`, starting with a comment that says what happens, and assign it in `ACT` (by paper id) or `PACT` (by post title) in `build.py`.

```js
mini('ladder', s => { // a small one climbs a ladder one rung at a time, and slides back down when poked
  const k = s.add({ x: 60, y: G, w: 20, h: 18, c: B, shape: 'half' }); let rung = 0;
  s.auto = [1.2, 2];                                       // seconds between calls to s.act by itself
  s.act = p => { rung = p ? 0 : (rung + 1) % 4; k.jumpTo(60, G - rung * 14, 4); if (rung === 3) k.glad = 1; };   // p: where it was poked, if it was
  s.under = (c, t, nap) => { line(c, [[46, G], [46, 24]], K, 2.5); line(c, [[74, G], [74, 24]], K, 2.5); [1, 2, 3].forEach(i => line(c, [[46, G - i * 14], [74, G - i * 14]], K, 2.5)); };
});
```

- The floor is at `y = G = 80` and is drawn for you; `s.floor = 0` leaves it out. A critter's `x, y` is the middle of its feet.
- `s.add({x, y, w, h, c, shape, legs, run, deco, blind, eyeAt})`; shapes: `circ rect half tri nabla bun`. To move one: `k.tx = x` (walks there), `k.hop(px)`, `k.jumpTo(x, y, up)`, `k.size(v)`, `k.onland = f`;
  moods: `k.glad = seconds`, `k.sleep`, `k.eye = {x, y}` (looks there), `k.rot`; `k.arm(c, side, [x, y])` draws an arm, in `s.over`.
- `s.pre(dt, p, nap)` runs every step (`p` is the pointer). `s.under` and `s.over(c, t, nap)` draw behind and in front. With `s.own = true` the act draws its critters itself (`k.draw(c, t, nap)`).
- `s.after(seconds, f)`, `s.seq([t, f], …)`, `s.val(v)` (a number that springs to `.to`). Drawing: `line poly disc ring curve`; helpers: `rnd any clamp pick gumbel spring`.
- `nap` is true for visitors who ask for reduced motion: hold a still pose that makes sense by itself.
- Keep everything inside 0–120 × 0–90, and readable at 104 px wide.

## Checking

1. `python critters/draw.py show <act>`, then look at `/tmp/acts/<act>.png`: is the idea clear? Does anything overlap, get cut off, float, or stand still for long? Fix it and look again, at least once.
2. `python critters/build.py <blog repo>/content` fails if an act is missing, and lists items still without one. `python critters/draw.py todo <blog repo>/content` lists them without building.
