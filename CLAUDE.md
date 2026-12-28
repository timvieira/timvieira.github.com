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
A 🏆 in a paper's `note` gives it a proud critter beside the award.

Every paper and post has an act of its own, with no duplicates, based on what it actually says: read the
abstract or post before drawing one. Assign it in `ACT` or `PACT` in `critters/build.py`. A new item borrows
its topic's act until then, and the build lists it as needing its own.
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

### The blog (`critters/blog.py`)

The blog, https://timvieira.github.io/blog/, wears the same style: the archive, and every article with its own critter in the heading.
The blog repo's Publish workflow checks out this repo and runs `python critters/blog.py <blog repo>` over the output of the blog's own `build.py`, on every push
there and once a day, so changes here reach the blog's pages within a day (or run that workflow by hand). It renders posts with the blog's `build.py` and
`template.html`, takes the archive from the homepage's Blog room, and changes only the frame and the look: edit `article.css` (it sits above
`/blog/css/blog.css`, which is loaded in a lower cascade layer) and `blog.js`. `article.css` and `critters.js` load from `/critters/`, so changes to those two are live at once;
don't rename or drop an act that the blog's pages may still use.
Posts with a site of their own (`external_url`) are framed at `/blog/<slug>/` from their live page; their own site keeps its look.
`critters/` and `critters/blog/` (where these pages were first shown) only redirect to the real addresses.
`critters/build.py` also writes `critters/critters.js`: all the critter scripts wrapped in one function (other pages have scripts of their own), with
`window.critters` to find an item's act by its title and mount it. The blog and the research graph use it; never edit it.
