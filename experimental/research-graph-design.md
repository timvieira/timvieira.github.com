# Research Graph — Design Document

This document describes the visual encoding and layout algorithms used in
`research-graph.html`.

---

## Data

Every item is either a **paper** or a **blog post**, loaded from `papers.yaml`
and `blog_posts.yaml` via `build_graph_data.py`. Each item carries:

| Field     | Description                                    |
|-----------|------------------------------------------------|
| `id`      | Unique string identifier                       |
| `title`   | Full title                                     |
| `kind`    | `"paper"` or `"blog"`                          |
| `year`    | Publication year (integer)                      |
| `themes`  | List of theme keys (e.g. `["parsing", "dp"]`)  |
| `award`   | Optional award string (e.g. `"Best paper"`)    |
| `authors` | Author list (papers only)                      |
| `venue`   | Conference/journal name (papers only)          |
| `url`     | Primary URL                                    |
| `links`   | Map of supplementary links (arXiv, code, etc.) |

### Themes

Each theme has a human-readable label and a fixed color:

| Key            | Label                   | Color     |
|----------------|-------------------------|-----------|
| `parsing`      | Structured Prediction   | <span style="background-color:#0d4f9e;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#0d4f9e</span> |
| `tokenization` | Tokenization            | <span style="background-color:#f5b414;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#f5b414</span> |
| `generation`   | Controlled Generation   | <span style="background-color:#d4261c;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#d4261c</span> |
| `beam`         | Beam Search             | <span style="background-color:#12877f;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#12877f</span> |
| `gumbel`       | Gumbel Trick            | <span style="background-color:#2fa866;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#2fa866</span> |
| `automata`     | Formal Language Theory  | <span style="background-color:#7443a8;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#7443a8</span> |
| `dp`           | Dynamic Programming     | <span style="background-color:#14110f;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#14110f</span> |
| `alignment`    | Alignment               | <span style="background-color:#e06a9a;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#e06a9a</span> |
| `semantics`    | Language Understanding  | <span style="background-color:#8d8f22;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#8d8f22</span> |
| `sampling`     | Sampling                | <span style="background-color:#ef7d22;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#ef7d22</span> |
| `swor`         | Sampling w/o Replacement| <span style="background-color:#f7a76c;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#f7a76c</span> |
| `optimization` | Optimization            | <span style="background-color:#a9761b;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#a9761b</span> |
| `autodiff`     | Gradients               | <span style="background-color:#8c2c1c;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#8c2c1c</span> |
| `numerical`    | Numerical Methods       | <span style="background-color:#5aa0d8;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#5aa0d8</span> |
| `ml`           | Machine Learning        | <span style="background-color:#6fae3a;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#6fae3a</span> |
| `logic-programming` | Logic Programming | <span style="background-color:#3b6fe0;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#3b6fe0</span> |
| `rl`           | Reinforcement Learning  | <span style="background-color:#a81d6d;color:#fff;padding:2px 6px;border-radius:3px;font-family:monospace">#a81d6d</span> |

---

The colours are flat and strong, in keeping with the homepage's red, blue, yellow and
black. `THEMES[k].hex` is the colour itself; `.on` is ink or paper, whichever reads on top
of it (chips); `.color` is a CSS variable, brighter in dark mode; `.text` is a darker shade
of the same hue for words on paper (slider labels, axis names, cluster names).

## Page style

The page matches the homepage: its paper (`#f7f0dd`), ink (`#14110f`), Libre Caslon Text, and
Jost Black for headings and years; square boxes with ink outlines; and the same bar, with the
small sign leading home and links to the four rooms. In dark mode the ground is near-black, and
the canvases drawn by the homepage's engine (the sign, the acts) stand on a sheet of paper.

## Nodes

### Shape, color, and size

Every node is a little critter, as on the homepage: a **round** body for a paper, a
**square** one for a blog post, with two legs and two eyes. The body has radius
**7.5 px** (6 px on screens under 700 px wide) and the solid colour of the node's
**primary theme** (first entry in `themes`). Award winners wear a small yellow
rosette with red ribbons. Legs take the ink colour, so they show in dark mode too.

**Drawing.** The critters and the theme links are drawn on one canvas over the SVG (`crew`),
and only when something has changed; the 3D view likewise skips a frame when nothing has
moved. (As some 1,800 SVG elements they were sluggish on phones.) `crew.dim(f)` and
`crew.links(f)` say how much of each node and link shows, and the canvas eases there. In the
SVG, each node is only an invisible disc of radius 12 px, to hover and drag.

**Taps.** A press that moves less than 6 px (14 px for a finger) and lasts under 0.9 s is a tap, and pins the nearest
critter within 13 px (28 px for a finger) of where it began; with none in reach it unpins and clears a filter.
The browser's click event is not used: the drag, zoom and turn handlers swallow it at the slightest movement.

Color is never the only cue for kind: the shape carries it, and the legend shows
both critters.

**Life** (off with reduced motion): legs step while a node is being moved by a layout,
a slider or a turn of the 3D view; eyes follow the pointer, or wander when there is
none; now and then somebody blinks; and a pinned node hops. A dimmed critter
fades as a whole, over the page colour, so nothing behind it shows through.

**The item's own act.** The detail panel and the cards show the item's act from the
homepage. `../critters/critters.js` (built by `critters/build.py`) finds it by title,
through `window.critters`; without that script the page works, with no pictures.

**Labels:** none on the nodes. The title is in the tooltip on hover and in the
detail panel on tap. (Until Dec 2026 the titles were drawn beside the nodes,
placed where they fit; they were dropped as clutter.)

---

## Edges

An edge connects two nodes that **share at least one theme**. Edge attributes
are computed as follows.

### Strength

```
kind_factor = 1.0  if same kind (both papers or both blogs)
              0.7  if cross-type (paper ↔ blog)

strength = |shared_themes| × kind_factor
```

An edge is only created if `strength` meets a threshold:

- Same-kind edges: `strength ≥ 0.4`
- Cross-type edges: `strength ≥ 0.55`

Any two nodes sharing at least one theme will be connected (1 × 1.0 = 1.0 ≥ 0.4
for same-kind; 1 × 0.7 = 0.7 ≥ 0.55 for cross-type).

### Visual attributes

<svg width="480" height="90" xmlns="http://www.w3.org/2000/svg" style="background:#faf9f7;border-radius:6px">
  <!-- Same-kind edges -->
  <text x="120" y="16" font-family="sans-serif" font-size="11" fill="#555" text-anchor="middle">Same-kind (solid)</text>
  <line x1="20" y1="35" x2="220" y2="35" stroke="#0d4f9e" stroke-opacity="0.1" stroke-width="0.65"/>
  <text x="235" y="38" font-family="sans-serif" font-size="9" fill="#888">weak</text>
  <line x1="20" y1="55" x2="220" y2="55" stroke="#0d4f9e" stroke-opacity="0.15" stroke-width="1.25"/>
  <text x="235" y="58" font-family="sans-serif" font-size="9" fill="#888">medium</text>
  <line x1="20" y1="75" x2="220" y2="75" stroke="#0d4f9e" stroke-opacity="0.2" stroke-width="2.15"/>
  <text x="235" y="78" font-family="sans-serif" font-size="9" fill="#888">strong</text>
  <!-- Cross-type edges -->
  <text x="390" y="16" font-family="sans-serif" font-size="11" fill="#555" text-anchor="middle">Cross-type (dashed)</text>
  <line x1="300" y1="35" x2="480" y2="35" stroke="#d4261c" stroke-opacity="0.1" stroke-width="0.75" stroke-dasharray="3,3"/>
  <line x1="300" y1="55" x2="480" y2="55" stroke="#d4261c" stroke-opacity="0.13" stroke-width="1.25" stroke-dasharray="3,3"/>
  <line x1="300" y1="75" x2="480" y2="75" stroke="#d4261c" stroke-opacity="0.16" stroke-width="2.0" stroke-dasharray="3,3"/>
</svg>

| Property         | Same-kind edge                       | Cross-type edge                       |
|------------------|--------------------------------------|---------------------------------------|
| Stroke color     | Color of first shared theme          | Color of first shared theme           |
| Stroke opacity   | `0.05 + strength × 0.025`           | `0.07 + strength × 0.015`            |
| Stroke width     | `0.35 + strength × 0.3`             | `0.5 + strength × 0.25`              |
| Dash pattern     | Solid                                | Dashed (`3,3`)                        |

Cross-type edges are dashed to visually distinguish paper–blog connections
from same-kind connections.

---

## Layout Modes

The visualization offers five layout modes. All graph modes use a D3 force
simulation (`d3.forceSimulation`) with `velocityDecay = 0.55` and
`alphaDecay = 0.015`.

### 1. Semantic (MDS + sliders) — default

The page opens in this mode, in 3D (`#dims=2` or `#dims=1` opens it flat), and its button comes first in the mode switcher. Until three.js has loaded, the nodes wait in a flat scatter of the first two dimensions, then glide into 3D.
The subtitle reads "nearby items are about similar things · sliders reshape
the map", and the slider panel opens with it. On phones the panel is a
collapsed drawer, and the legend moves up to sit above it.
A URL hash such as `#mode=force` opens a different mode instead.

The most complex mode. Items are positioned via **classical multidimensional
scaling (MDS)** on their embeddings, steered by the sliders. See the dedicated section below.

### 2. Force-directed

A standard force-directed layout with edges active. Its spacing was tuned for a
desktop window, so every length is multiplied by `f = min(1, min(W, H) / 900)`
and the repulsion by `f²`: 1 on windows at least 900 px in their shorter side,
smaller on phones, so the whole graph fits (checked on a 390×844 phone in both
orientations: 92–93 of 93 nodes on screen, against about 57 before).

| Force       | Configuration                                                      |
|-------------|--------------------------------------------------------------------|
| Link        | `distance = f × (crossType ? 120 : 65) / √strength`; `strength = min(0.4, s × (crossType ? 0.025 : 0.05))` |
| Charge      | Many-body, strength `−110 f²`                                      |
| Center      | Center of canvas, strength 0.01                                    |
| Collision   | Radius `r + 5f`                                                    |
| X-position  | Papers pulled to left (`W × 0.275`), blogs to right (`W × 0.725`), strength 0.055 |
| Y-position  | All pulled to vertical center, strength 0.025                      |

A vertical dashed barrier line separates the paper and blog zones. Zone labels
("PUBLICATIONS" / "BLOG · GRADUATE DESCENT") are shown at reduced opacity, at
`max(H × 0.12, 135)` so they clear the mode caption when it wraps on a phone.

The theme links (see Edges) are drawn only in this mode, where they shape the
layout; the other modes hide them.

### 3. Timeline

Nodes are positioned by year along the x-axis. No link forces.

| Force       | Configuration                                                 |
|-------------|---------------------------------------------------------------|
| X-position  | `x = linearScale(year, [first year, last year] → [100, W−100])`; strength 0.9 |
| Y-position  | Papers at `H × 0.38`, blogs at `H × 0.62`, with a small jitter `(index % 7 − 3) × 15`; strength 0.25 |
| Charge      | −50                                                           |
| Collision   | Radius `r + 4`                                                |

The year range is taken from the data (earliest and latest `year` of any item),
so a new year needs no code change. Year labels and dashed vertical gridlines
are drawn for every other year (every fourth on a phone), counting back from the latest year so that it is
always labelled.

### 4. Theme clusters

Nodes cluster around their primary theme's grid position. No link forces.

Every theme that is some item's primary theme gets a cell of a grid (4 columns; 3 on a
phone) that fills the space between the bar and the legend. With `top = 105` and
`bottom = H - 75` (140 and `H - 190` on a phone), each theme's center is at:

```
col = index mod cols,  row = ⌊index / cols⌋
x = W / cols × (col + 0.5)
y = top + (bottom - top) / rows × (row + 0.6)
```

| Force       | Configuration                                   |
|-------------|--------------------------------------------------|
| X-position  | Theme center x; strength 0.7                     |
| Y-position  | Theme center y; strength 0.7                     |
| Charge      | −40                                              |
| Collision   | Radius `r + 4`                                   |

Theme names are displayed as labels above each cluster center.

### 5. Cards

A non-graph view. Nodes are rendered as a filterable card grid (CSS grid,
`minmax(280px, 1fr)`). Filterable by kind (paper/blog) and theme. The force
simulation is stopped in this mode.

---

## Semantic Mode: MDS with Interactive Sliders

### Overview

The semantic layout maps high-dimensional embeddings down to 2D positions using
classical MDS. Users control the relative importance of each semantic axis via
sliders, causing the layout to smoothly reconfigure.

### Embedding models

Two pre-computed embeddings are available (selectable in the Advanced panel).
Both use the same model and differ only in how much of each document it reads:

| Key         | Model                  | Max tokens | Notes   |
|-------------|------------------------|------------|---------|
| `qwen3`     | Qwen3-Embedding-0.6B   | 2048       | default |
| `qwen3-512` | Qwen3-Embedding-0.6B   | 512        |         |

Qwen3 was chosen (Oct 2026) by checking how well each candidate model ranks
items that share a theme tag above items that don't (mean average precision,
87 items). Qwen3 at 2048 tokens scored 0.67, against 0.57 for all-MiniLM-L6-v2,
0.56 for bge-base-en-v1.5 and 0.53 for nomic-embed-text-v1.5, the previous
models. nomic had been run at 8192 tokens without its rotary scaling setting,
beyond its 2048-token training length; cut to 2048 tokens it scored 0.61.

Each item is embedded from its full text: the paper PDF (first ~3000 words),
the blog post's Markdown or notebook, or, for posts that live on their own
page (`external_url`), that page's text. The Build site GitHub Actions workflow
recomputes the embeddings whenever `papers.yaml` or `blog_posts.yaml` changes.

For each model, the build step (`precompute_embeddings.py`) writes three arrays
into the page's `MODEL_DATA`:

| Array    | Shape    | Contents |
|----------|----------|----------|
| `AXES`   | $a$      | One name per slider axis: each theme with at least two items, `style`, and `dim1`…`dim10` |
| `COORDS` | $n\times r$ | Each item's centered embedding in an orthonormal basis of the items' span ($r \le n-1$), so distances between items are exactly those of the embeddings |
| `DIRS`   | $a\times r$ | Each axis's unit direction $d_j$ in the same basis |

The directions:

- **Theme $j$**: the mean embedding of the items tagged $j$ minus the mean of
  all items, after the style direction has been removed from every embedding.
- **`style`** ("Paper vs Blog"): the mean paper embedding minus the mean blog
  post embedding.
- **`dim1`…`dim10`**: the principal directions of what is left after the theme
  and style directions are projected out, for structure no named theme captures.

Every direction is built from differences of item means, so it lies in the
items' span and nothing is lost by expressing it in that basis.

### Steering: what a slider does

A slider scales the items' embeddings along its axis's direction. With $w_j$ the
slider value for axis $j$ (default 1, range [0, 5]), $\mathbf{D}$ the $a\times r$
matrix whose rows are the $d_j$, and $G = \mathbf{D}\mathbf{D}^\top$, each item's
coordinates $x$ are mapped to

$$\varphi_w(x) = x + \sum_j (w_j - 1)\, c_j(x)\, d_j, \qquad c(x) = G^{-1}\mathbf{D}\,x .$$

This is the linear map that multiplies each axis direction by its own slider,
$\varphi_w(d_j) = w_j\, d_j$ for every $j$, and leaves alone everything orthogonal
to all axes. It does not depend on the order the sliders were moved in. With one
axis it is $x - (1-w_j)\,d_jd_j^\top x$, the subspace projection used in the
steering-embeddings article.

- **$w_j = 0$**: $d_j$ is in the kernel of $\varphi_w$, so items that differ
  only along $d_j$ land in the same place.
- **$w_j = 1$**: no change.
- **$w_j > 1$**: items are spread further apart along $d_j$.

The theme directions overlap (for example Sampling, Gumbel Trick and Sampling
w/o Replacement), so the map must act on the embedding, not on per-theme scores.
An earlier version (until Nov 2026) z-scored each item's projection
$d_j^\top x$ onto each axis and multiplied that score by $w_j$. Setting $w_j = 0$
then deleted one score, but the overlapping themes' scores still carried
$d_j$: the other axes predicted 98% of the Sampling score, and zeroing the
Sampling slider barely loosened the Sampling cluster.

A slider at 0 removes the theme's mean direction, not every way its items
resemble each other. To check how far that goes, the table gives, for each
theme's items, the share of their 5 nearest neighbours on the 2D map that are in
the same theme (Qwen3, 2048 tokens, all other sliders at 1). Fully mixed in is
the theme's share of all items.

| Theme                 | Items | Mixed in | Slider at 1 | Slider at 0 |
|-----------------------|-------|----------|-------------|-------------|
| Sampling              | 20    | 0.22     | 0.71        | 0.28        |
| Structured Prediction | 19    | 0.21     | 0.63        | 0.49        |
| Tokenization          | 8     | 0.09     | 0.57        | 0.30        |
| Optimization          | 9     | 0.10     | 0.44        | 0.36        |
| Gumbel Trick          | 5     | 0.05     | 0.28        | 0.24        |

Two alternatives did worse overall (Nov 2026): removing a subspace per theme
(the top 3 or 8 principal directions of its items' offsets from the mean) and
shifting only the theme's items by its mean offset. Removing more directions
pulls a theme's items toward a common point, because they also resemble each
other in the directions that remain.

The coefficients $c(x)$ do not depend on the sliders, so the page computes them
once per model (`loadSteering`).

### Feature construction

The vector MDS is run on, for item $i$, is two blocks:

1. **Text**: $\varphi_w(x_i)$, scaled so the block has total variance 1 with
   every slider at 1.
2. **Theme tags**: one column per theme, the item's tag (1 if tagged, else 0)
   minus that column's mean, multiplied by the theme's slider $w_j$ and by the
   **Theme tags** slider $w_{\text{tags}}$. The block is scaled to total
   variance 0.2 with every slider at 1 (`TAG_SHARE`), so the tags carry about a
   sixth of the layout, as in the earlier version.

A theme slider at 0 therefore removes both the theme's direction and its tag.
The Theme tags slider weighs the hand-assigned tags against the text: at 0 the
layout comes from the text alone.

For example, setting the "Paper vs Blog" slider to 0 causes publications and
blog posts to intermix, and setting Theme tags to 0 shows the layout of the text
alone.

### Plot axes and dimensions

The slider panel's **Plot in** switch draws the semantic map in 1, 2 or 3
dimensions (2 by default), and each axis row except Theme tags has a checkbox
that makes that axis a plot axis.

- **Ticked axes** fill the plot's dimensions first, in the order they were
  ticked (x, then y, then z). An item's coordinate on a ticked axis $j$ is its
  projection $d_j^\top \varphi_w(x)$ onto the axis direction, in the steered
  text block. The projection ranks a theme's own items above the rest at least
  as well as the item's coefficient $c_j$ does (ROC AUC 0.90–1.00 against
  0.82–1.00 across themes), so it is what the axis shows.
- **At most as many ticked axes as dimensions.** Ticking another axis unticks
  the oldest ticked one, and lowering the dimensions unticks the oldest until
  they fit. The axis line names the axes that were unticked for a few seconds
  ("Unticked Tokenization: 2D plots two axes."), so the change is not silent.

- **Dimensions left over** are filled by classical MDS (top $k$ eigenvectors by
  power iteration with deflation) of what remains: the shown axes' directions
  are projected out of the text block and their themes' tag columns are
  dropped, so the MDS dimensions show what else separates the items. They are
  labelled MDS 1, MDS 2, ….

All dimensions share **one scale and one origin**, as in the dpp-lm-demo, so
distances are drawn true. The origin is the **average item**: the coordinates
are centered, and the sliders, the projections and classical MDS are all linear
or centered, so the mean stays at 0 on every dimension. A coordinate on a
ticked axis therefore reads "more (or less) like that theme's items than the
average item", on a linear scale.

The scale is fixed by the layout **at default slider settings** (every slider at
1) for the current model, dimensions and ticked axes, and cached, so moving a
slider (or Reset) never re-zooms the plot or resizes its axes: shrinking a topic
visibly pulls its items in. It changes only with the model, the dimensions, the
ticked axes or the window size. The unit is the 95th-percentile distance from
the origin at default sliders, and the plot is as large as possible: that
sphere overfills the plot box by up to 25%, while 98% of the items (all of them
on a phone) stay in the window at any 3D turn; the window is usually the limit
(`plotScale`). The plot box spans the window below the mode switcher (top
115 px; 135 px on a phone) and above the legend (bottom 60 px), and on desktop stops short of the
slider panel's default place at the right. On a 1920×932 window the 3D cloud
spans about 765×669 px. Each 3D axis runs 0.12 units past the items' range along it at default
sliders (at least ±0.3), so it does not move with the sliders and its end stays
clear of the mode switcher and the panel; each
label sits just past its axis's positive end, not clamped to the plot box: it
follows the axis off-screen when a turn or pan takes the axis end out of view.

MDS here is computed exactly: the Gram matrix of the (centered) rows is
diagonalized by cyclic Jacobi rotations (`eigSym`), which gives every
eigenvalue as well as the top eigenvectors. The demo uses uncentered PCA,
because its volumes are measured from the embedding space's origin; here only
distances between items matter, so the axes come from MDS about the average
item.

| Dimensions | Placement |
|------------|-----------|
| 1D | x from the one dimension. As in the timeline, papers are pulled above the axis and blog posts below it, with a small jitter, and collisions spread them. Behind them: the floor grid seen flat (vertical lines every 1/8 unit, fading with distance from the origin), a dashed vertical line at the origin, and the labelled axis. |
| 2D | x and y (up is positive) through the force simulation. Behind them: the floor grid seen flat (1/8-unit cells fading out by 2.2 units), an origin cross labelled "average item", and a labelled axis through the origin for each dimension. |
| 3D | three.js, loaded from jsDelivr (pinned 0.160.0, through an import map) the first time 3D is opened. As in the demo: an orthographic camera whose home view is from (1.6, 1.2, 2.2), so every point is drawn the same size at any depth, framed so the sphere holding 95% of the items (radius 1) slightly overfills the plot box while the farthest item stays in the window at any turn; OrbitControls with damping (no pan); an endless floor grid of 1/8 cells (ink at up to 20% over the background) fading out by 2.4 units, in a horizontal plane just under the lowest item (y at most −1.1) rather than through the origin, with the camera kept above it, so the floor is always behind the points; the three axes through the origin, coloured by dimension and faded on the far side, each with a small cone for an arrowhead at its positive end, as in the demo, and its label just past it; one 30° opening turn about the vertical axis, as in the demo, starting once the points have glided into place (plus a 250 ms pause), easing out over about 2 s and ending at the home view, once per page (none with reduced motion), stopped by any press; Shift-drag or right-drag pans the picture (the view still turns about the origin), and on touch screens two fingers pan and pinch to zoom; double-click returns to the home view and undoes the pan. The canvas fills the view and the camera is framed so the origin is at the plot box's centre. The nodes stay SVG, placed every frame at their projected positions, so hover, pin and highlighting work as in 2D; nearer nodes are drawn on top and more opaque (70% to 100%, on the coloured shape only, so the node's solid backing still hides what is behind it). The svg sits above the canvas (`position: relative; z-index: 1`; a positioned canvas would otherwise paint over it), so the floor and axes are always behind the nodes. To keep near-ties from swapping back and forth (flicker), the nodes are re-stacked only when one has clearly passed another: depths are compared in 25 bands of the current depth range, items in one band keep their previous order, and re-stacking happens at most every 150 ms. The axis labels are created once per set of axes and updated in place, each centred just past its axis's positive end and pushed out along the axis's on-screen direction (blending toward "up" when the axis points at the viewer), a continuous function of the view, so a label never jumps from one side to the other, and pressing a node does not turn the view. Points glide to new positions when a slider or an axis changes. Each frame the camera's matrices are updated before the SVG nodes and labels are projected, so they move in step with the drawn axes and floor (three.js would otherwise update them only while rendering, a frame late). d3.zoom is off in 3D (the wheel and pinch zoom the camera) and back on when leaving it. |

**Spectrum.** Under the axis names, a collapsible **Spectrum** gives each shown
dimension's share of the total variance (of the text and tag blocks, as steered)
and then the next MDS axes, faded, up to 8 rows, with the share the current view
shows in its summary. A ticked axis's share is the variance of its projection;
an MDS axis's is its eigenvalue. The view's share counts the span of the shown
axes' directions plus the shown MDS axes, so tag columns dropped for a ticked
theme are not counted. With every slider at 1, the default 2D map shows 18% of
the variance.

Slider moves are coalesced to one layout per animation frame.

The URL hash can set both: `#dims=3&axes=tokenization,sampling`.

### Classical MDS

Given the feature matrix $\mathbf{F}$ (one row per item, as above, after the
shown axes are projected out), classical MDS proceeds as follows:

1. **Gram matrix** of the centered rows, which equals the double-centered
   matrix of squared distances:

$$B = \tilde{\mathbf{F}}\tilde{\mathbf{F}}^\top = -\tfrac{1}{2} H D^{(2)} H, \qquad \tilde{\mathbf{F}} = H\mathbf{F},\quad H = I - \tfrac{1}{n}\mathbf{1}\mathbf{1}^\top$$

2. **Eigendecomposition** of $B$ by cyclic Jacobi rotations (`eigSym`), which
   gives every eigenvalue $\lambda_1 \ge \lambda_2 \ge \dots$ (each is $n$ times
   the variance along that MDS axis, and they sum to the total) and the
   eigenvectors $\mathbf{v}_k$.

3. **Coordinates** on the top $k$ axes (as many as the plot has dimensions left):

$$x_{ik} = v_{k,i} \sqrt{\lambda_k}$$

4. **Drawing**: one scale for every dimension, about the origin (the average
   item); see "Plot axes and dimensions".

### Procrustes alignment

When sliders change, MDS is recomputed. Since eigenvectors are only defined up
to sign and rotation, the new coordinates are aligned to the previous frame
using a two-step Procrustes procedure:

1. **Sign correction**: flip each axis if its correlation with the previous
   frame is negative.
2. **Optimal rotation**: find the angle $\theta$ that minimizes the sum of
   squared differences between the aligned and target coordinates, via:

$$\theta = \arctan2\!\left(\sum_i (t_{i,y} s_{i,x} - t_{i,x} s_{i,y}),\; \sum_i (t_{i,x} s_{i,x} + t_{i,y} s_{i,y})\right)$$

   Then apply the rotation:

$$\begin{bmatrix} x_i' \\ y_i' \end{bmatrix} = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \begin{bmatrix} x_i \\ y_i \end{bmatrix}$$

This prevents the layout from flipping or jumping when a slider is nudged.

### Force simulation in semantic mode

The MDS coordinates are used as target positions, not direct placements. A D3
force simulation guides nodes to their targets:

| Force       | Configuration                        |
|-------------|--------------------------------------|
| X-position  | MDS x-coordinate; strength 0.85      |
| Y-position  | MDS y-coordinate; strength 0.85      |
| Charge      | −30                                  |
| Collision   | Radius `r + 4`                       |
| Links       | Disabled                             |

The high strength (0.85) ensures nodes closely track their MDS targets while
the collision force prevents overlap.

---

## Dark mode

The page is dark between sunset and sunrise, and whenever the system prefers
dark (`rgAutoTheme`, in the head, so the right theme is set before the page
draws). Sunrise and sunset come from the standard sunrise equation for the
day's date (`rgSun`), without the visitor's location: latitude 40° north, or
south when the time zone's summer time falls in January, 25° in a zone with no
summer time; solar noon at 12:00 standard time. For New York that gives about
7:20–16:40 in late December and 5:30–20:30 in late June. The sun/moon button
at the header's right picks the other theme until the next sunrise or sunset
(stored in `localStorage` as `rg-theme`, `{theme, until}`); after that the page
follows the sun again. An open page
re-checks every minute and when it becomes visible. Every switch cross-fades
the whole page over 0.9 s (a view transition; instant where unsupported or with
reduced motion). `data-theme` on `<html>` is always set. Every colour is a CSS
variable with a light and a dark value: the page's own tones (`--bg`, `--ink`,
`--ink-light`, `--ink-faint`, `--link`, and `--ink-rgb`, `--paper-rgb`,
`--link-rgb`, `--gold-rgb` for translucent tints) and the theme colours
(`--t-<theme>`, generated from `THEMES`, in dark mode the same hue with saturation
raised (×1.5 + 10%, at most 85%) and lightness 62%, so they read vividly on the
dark ground; theme chips with white text keep the original
colour). The plot's nodes, links, axes and text take their colours as CSS
styles (SVG presentation attributes cannot read variables), so switching theme
recolours them at once; the 3D view resolves the variables when it draws, and
the floor is repainted on a theme change (its ink at 11% in dark mode, 20% in
light). The paper texture behind the page is hidden in dark mode.

## Text in the plot

Nothing in the plot can be selected (`user-select: none`, and no long-press
callout on phones), and its text (axis labels, years, theme names, zone labels,
"average item") lets pointer events through, so a drag that starts on a label
pans, zooms or turns the view instead of selecting text.

## Most similar items

The detail panel's **Most similar** list, and the highlighting on hover and pin,
use an item's nearest neighbours by embedding distance (the model's `COORDS`,
not the sliders, so the lists stay put), closest first: at most 5, and only
those among the closest 5% of all pairs of items (`SIMILAR_MAX`,
`SIMILAR_PCT`). An item with none says "Nothing closely similar." Theme links
stay lit only between the item and its similar items.

This replaced a "Connected" list of every item sharing a theme tag (median 18
items, up to 43). Reviewing all 93 items' six nearest neighbours (Nov 2026):
66% share a tag with the item, against 22% for six random items, and many of
the rest are links the tags miss (the dependency-sampling paper and the
spanning-tree papers, the KL paper and KL posts, the importance-sampling post
and the expectations paper). But items unlike anything else (Steering Word
Embeddings, The Wobbly Table Theorem, Multidimensional array index) got
arbitrary filler, hence the cutoff instead of a fixed count. With it, 9 items
list none, 20 list one or two, 18 three or four, and 46 five.

## Interaction

| Action                  | Effect                                                |
|-------------------------|-------------------------------------------------------|
| Hover node              | Tooltip with title, authors, venue, themes; highlight the item and its most similar items |
| Click node              | Pin: detail panel slides in from right (or bottom on mobile), listing the most similar items |
| Click pinned node       | Unpin                                                 |
| Escape / click empty    | Unpin                                                 |
| Click legend theme      | Filter: dim all nodes not in that theme               |
| Click legend again      | Clear filter                                          |
| Drag node               | Temporarily fix position (`fx`, `fy`)                 |
| Scroll / pinch          | Zoom (d3.zoom, extent [0.3, 5])                       |
| Drag canvas             | Pan (in the 3D semantic plot: turn)                   |
| Slider panel header     | Desktop: drag the bar to reposition the panel. Phone: tap the bar or title to open or close the drawer, or swipe it: a drag of more than 40 px or a flick (over 0.2 px/ms in the last 100 ms) opens or closes it in that direction; a shorter, slow drag snaps back. A drag or flick down on the detail panel closes it |
| Plot axis checkbox      | Use that axis as a plot axis (semantic mode) |
| Plot in 1D / 2D / 3D    | Set the semantic plot's dimensions |
| Drag background (3D)    | Turn the plot; double-click returns to the starting view |
