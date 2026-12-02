# Research Graph — Semantic Embeddings

## Goal
Compute sentence-transformer embeddings for paper/blog content and inject what the semantic mode steers (item coordinates and one direction per slider axis) into `research-graph.html`. Items are loaded dynamically from `papers.yaml` and `blog_posts.yaml`.

## Steps

These steps run automatically in the **Build site** GitHub Actions workflow
(`.github/workflows/build-site.yml`). To run them by hand:

1. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

2. Run `BLOG_CONTENT=<blog repo>/content python precompute_embeddings.py` — it automatically injects MODEL_DATA (`AXES`, `COORDS`, `DIRS`) into `research-graph.html` for each embedding model in `MODELS` (currently Qwen3-Embedding-0.6B at 2048 and 512 tokens).

Text sources: paper PDFs (local `doc/`, arXiv, or ACL Anthology), blog post
Markdown/notebooks from `$BLOG_CONTENT`, and the linked page for posts with an
`external_url`. Downloads are cached in `.content_cache/`. Embeddings are cached
per item and text hash, so only items whose text changed are re-encoded; an
item whose download failed falls back to its title and is retried next run.

## Validation
Open `research-graph.html` in a browser. Click the "Semantic" button in the mode switcher. Nodes should animate to positions where semantically similar titles cluster together.

## Later

Ideas for the research graph, not started (Dec 2026):

- **3D force-directed layout**: Force mode in 3D, with the same orbiting three.js view as the semantic 3D plot.
- **Similarity-matrix view**: items ordered by greedy volume (pivoted Cholesky), as in the dpp-lm-demo's `docs/matrix-views.md`.
- **Slider explainer page** (a claude.ai artifact, "Why the topic sliders don't remove a topic"): update or retire. It still calls the fix a proposal and says the tags sit behind one slider; each theme slider now also scales its own tag.
- **Coauthors as tags**: treat each coauthor like a theme tag, so the graph and the cards can be filtered to the papers with a given coauthor.
- **Pinch zoom about the fingers** in 3D: it zooms about the screen's centre, so the picture also drifts.

Decided against: outlines around a theme's items when it is picked in the legend.

Home page as a graph (`home-graph.html`, `home-graph.js`): a prototype, kept for reference, not
linked. The page's boxes placed by a force layout with edges between them; set aside (Dec 2026)
because the edges carry no meaning and the layout loses the page's reading order. Ideas that remain
open for `index.html`: a small topic map in About, a preview of the research graph, photos that
sprout from the Fun box.
