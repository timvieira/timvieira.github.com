#!/usr/bin/env python3
"""
Check blog_posts.yaml against the blog: list published posts missing from it, and entries whose
title differs from the post's own title (case included), so the research graph's titles never
drift from the blog's.

    python check_blog_posts.py [BLOG_CONTENT_DIR]

The directory defaults to $BLOG_CONTENT (the blog repo's content/ folder).
Exits with status 1 if anything is missing or differs, so CI flags it.
"""

import os, sys
from pathlib import Path

import yaml

SITE_ROOT = Path(__file__).resolve().parent.parent
BLOGS_YAML = SITE_ROOT / "blog_posts.yaml"

if len(sys.argv) > 1:
    os.environ["BLOG_CONTENT"] = sys.argv[1]

# Import after setting BLOG_CONTENT, which the module reads at import time.
from precompute_embeddings import BLOG_CONTENT, read_frontmatter


def main():
    if not BLOG_CONTENT.is_dir():
        sys.exit(f"Blog content folder not found: {BLOG_CONTENT}")

    listed = {b["title"] for b in yaml.safe_load(open(BLOGS_YAML))}
    listed_lower = {t.lower(): t for t in listed}

    missing, differs = [], []
    for md_file in sorted(BLOG_CONTENT.glob("*.md")):
        meta = read_frontmatter(md_file)
        title = meta.get("title")
        if not title or meta.get("status", "").lower() == "draft":
            continue
        if title in listed:
            continue
        if title.lower() in listed_lower:
            differs.append((listed_lower[title.lower()], title))
        else:
            missing.append((meta.get("date", "?"), title, md_file.name))

    if not missing and not differs:
        print("All published blog posts are in blog_posts.yaml, with their titles.")
        return
    if missing:
        print(f"{len(missing)} published blog post(s) missing from blog_posts.yaml:")
        for date, title, name in sorted(missing, reverse=True):
            print(f"  {date}  {title}  ({name})")
        print("Add them to blog_posts.yaml (with themes) so they appear in the research graph.")
    if differs:
        print(f"{len(differs)} title(s) in blog_posts.yaml differ from the post's own title:")
        for ours, theirs in differs:
            print(f"  {ours!r}  ->  {theirs!r}")
        print("Copy the post's title into blog_posts.yaml.")
    sys.exit(1)


if __name__ == "__main__":
    main()
