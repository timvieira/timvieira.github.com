# Project: timvieira.github.com

## After editing `papers.yaml` or `blog_posts.yaml`

The **Build site** workflow (`.github/workflows/build-site.yml`) regenerates all
dependent files, including the semantic embeddings, on every push to `master`
that touches these files, and commits the results back to `master`. Pull before
editing locally.

To regenerate by hand instead:

```
python build.py                                  # -> cv/cv.bib, cv/blog-count.tex, publications list in classic/index.html
python critters/build.py <blog repo>/content     # -> index.html (the homepage)
cd experimental && python build_graph_data.py    # -> experimental/research-graph.html
BLOG_CONTENT=<blog repo>/content python precompute_embeddings.py   # -> semantic embeddings
```

The embeddings are matched to graph nodes by position, so after adding or
removing a paper or blog post, `research-graph.html` is wrong in semantic mode
until `precompute_embeddings.py` has run.

## New blog posts

Each published post in the blog repo (`timvieira/blog`) needs an entry in
`blog_posts.yaml`, with themes, to appear in the research graph.
`python experimental/check_blog_posts.py <blog repo>/content` lists any that
are missing; the workflow runs it on every build and every Monday, and fails
if posts are missing.

## After changing `experimental/research-graph.html`

Keep `experimental/research-graph-design.md` in sync with any changes to the
visualization's data model, visual encoding, layout algorithms, interaction
behavior, or semantic mode.

## Homepage (`critters/`)

The homepage, https://timvieira.github.io/, is built from `critters/`. The **Build site** workflow rebuilds `index.html` from
`papers.yaml` and `blog_posts.yaml`; by hand: `python critters/build.py <blog repo>/content`. Edit `template.html` (text and the topic
scenes), `stage.js` (the engine and shared acts), `acts_papers.js`, `acts_posts.js`, `common.js` (poking, folded filters),
`tags.js` (the archive's tags) or `page.js` (the rooms), never `index.html`. `critters/index.html` only redirects to the front page.
The previous homepage is kept at `/classic/` as a backup: edit `classic/index.html` directly; `build.py` refreshes its publications list.
A 🏆 in a paper's `note` gives it a proud critter beside the award, a 🎤 (oral) an orator, and a 🌟 (spotlight) a critter in a spotlight.

Every paper and post has an act of its own, with no duplicates, based on what it actually says: read the
abstract or post before drawing one. Assign it in `ACT` or `PACT` in `critters/build.py`. A new item borrows
its topic's act until then, and the build lists it as needing its own. How to draw one, and what makes a good one: `critters/DRAWING.md`;
`python critters/draw.py show <act>` films it.
The header (`builders` in `stage.js`) is one scene: the crowd builds the TIM VIEIRA logo (by hand, by wire, by rolling
scaffold), straightens crooked letters and repairs ones that get knocked loose. They always forget the second I of VIEIRA first, because everybody does.
The front page is only the building site, with a door to each room. Papers, Blog, About and Fun are rooms (`page.js`), one shown at a time, at `#papers`,
`#blog`, `#about` and `#fun`. Changing rooms has no zooms, fades or slides: critters take the page apart (`takeApart`: tumbling, lasers, shrink rays or lassos,
a different crew each time) and build the next one (`build`: papers are carried in, posts come on a roll of paper that critters log-roll down the page, About is towed and lowered on wires, Fun comes out of pipes).
All of that is `ACTS.works`, a canvas over the window whose jobs move the real page elements; a tap skips it. The sign itself travels between the roof and the corner.
The small sign (`badge`) leads back outside. The Blog room is the archive: every post, by year, with the blog's own tags read from the posts' `tags:` lines;
`#tag=x` and `#tags=x,y` filter it.
The Topics and Tags filters are folded behind a button; opened, they hang on washing lines run out by critters (`washline`), and one sits on whatever is picked.
Section titles are drawn from the same letter kit as the sign (`KIT`, `ACTS.title`): in `data-text`, capitals have a living, colored part and small letters are solid.
`preview.png` (link previews, 1200×630) is a screenshot of the finished front page, and `icon.svg`, `icon.png` and `touch-icon.png` show the red guide. Without JavaScript the
page is one plain long list (the `noscript` styles at the end of `template.html`).
Characters may recur where they mean the same thing: the critter shaped like ∇ (`shape: 'nabla'`, `deco: nablaInk`)
is always the gradient.

### `/hair/`

"In loving memory of my hair", linked from the Fun room. One hand-edited file, `hair/index.html`: the hair is traced from the photos (`ART`), which are inside the file too (`PHOTO`); `POSE` and `FIT` place
each critter's eyes and head. It has the site's bar, from `critters/frame.css` and `critters/critters.js`. Its critter in the Fun room is the act `hair` in `stage.js`.
The song, Pachelbel's Canon as a slow dance, is made in the page (`band`; no sound file) and never plays by itself. The hair band on `#band` plays it: `cues` tell the drums, accordion, bells and bass (`GEAR`) when each note sounds.
`hair/preview.png` is its link preview, a screenshot.

### The blog

The blog, https://timvieira.github.io/blog/, wears the same style. Its pages come from `template.html` in the blog repo, which loads four files from here, so changes to them are live on the blog at once:
`critters/frame.css` (the bar and the crowd) and `critters/archive.css` (the Blog room's styles), both built from `critters/template.html`; `critters/article.css`, the articles' look, edited by hand
(it sits above the blog's own `/blog/css/blog.css`, which is loaded in a lower cascade layer); and `critters/critters.js`, all the critter scripts wrapped in one function, because articles have scripts of their own.
Opening a proof (`<details class="derivation">`) is `proof.js`: the end-of-proof mark is a critter who log-rolls the paper down over the text and sits down as the ∎ (`.qed`); a tap on him rolls it back up. No fades.
The homepage uses it too, for "Where did the critters come from?" at the end of About (`details.origins` in `template.html`).
The page is laid out once; then ready-painted layers slide by browser-run animations (Tim found the first version, which repainted the box on every frame, a little unsmooth). Don't move anything there by script on each frame.
In that script, `prelude.js` gives each heading (`canvas[data-post]`) the act of its post, by title, and counts the archive's tags; `blog.js` puts the guide on "Blog"; and `window.critters` lets
the research graph find an item's act and mount it. Don't rename an id or class that the blog's template uses.
The box on a draft (`.draft-banner`) is a road barricade, 🚧 (`.staffed` in `article.css`; without JavaScript it stays a plain yellow box). It gets a building crew in hard hats (act `drafting`), or, if the box mentions AI, the crew with robots (`draftbots`); both are `drafting` in `stage.js`, 240 × 90, put there by `prelude.js`.
A new post shows a stand-in critter until it is in `blog_posts.yaml` (and has an act of its own).
Link previews: `critters/previews.py` draws `critters/previews/<slug>.png` for every post, its critter in mid-act beside the title. The Build site workflow draws the ones that are new
or changed; the blog's template uses them for any page without an `image:` of its own.
`critters/` and `critters/blog/` (where these pages were first shown) only redirect to the real addresses.

### Safari

The **Safari check** workflow (run by hand) opens the live site in Safari's engine, as a desktop and as an iPhone, and in Safari itself on an iPhone simulator.
Pictures and reports land on the `safari-shots` and `safari-shots-iphone` branches. Its scripts are in `safari/`.
