# Project: timvieira.github.com

## After editing `papers.yaml` or `blog_posts.yaml`

The **Build site** workflow (`.github/workflows/build-site.yml`) regenerates all
dependent files, including the semantic embeddings, on every push to `master`
that touches these files, and commits the results back to `master`. Pull before
editing locally.

To regenerate by hand instead:

```
python build.py                                  # -> cv/cv.bib, cv/blog-count.tex, generated_index.html
cp generated_index.html index.html               # promote regenerated publications list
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

## Critters page (`critters/`)

A playful version of the homepage, at https://timvieira.github.io/critters/. The **Build site**
workflow rebuilds `critters/index.html` from `papers.yaml` and `blog_posts.yaml`; by hand:
`python critters/build.py <blog repo>/content`. Edit `template.html` (text and the topic
scenes), `stage.js` (the engine and shared acts), `acts_papers.js`, `acts_posts.js` or `page.js` (page
behavior), never `critters/index.html`. The text in `template.html`
is a copy, so changes to the bio or links in `index.html` need making there too.
A 🏆 in a paper's `note` gives it a proud critter beside the award.

Every paper and post has an act of its own, with no duplicates, based on what it actually says: read the
abstract or post before drawing one. Assign it in `ACT` or `PACT` in `critters/build.py`. A new item borrows
its topic's act until then, and the build lists it as needing its own.
The header (`builders` in `stage.js`) is one scene: the crowd builds the TIM VIEIRA logo (by hand, by wire, by rolling
scaffold), straightens crooked letters and repairs ones that get knocked loose. They always forget the second I of VIEIRA first, because everybody does.
The front page is only the building site, with a door to each room. Papers, Blog, About and Fun are rooms (`page.js`), one shown at a time, at `#papers`,
`#blog`, `#about` and `#fun`: pick a door (`entry`) and the room rises from it, with the critter who lives there riding on top (`riders`), and sinks back when you leave, and going from room to room, the next one is towed in by its own team (`haul`).
The small sign (`badge`) leads back outside. The Blog room is the archive: every post, by year, with the blog's own tags read from the posts' `tags:` lines;
`#tag=x` and `#tags=x,y` filter it.
Characters may recur where they mean the same thing: the critter shaped like ∇ (`shape: 'nabla'`, `deco: nablaInk`)
is always the gradient.
