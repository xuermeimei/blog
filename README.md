# Pixel Starfield Blog (Markdown content)

## Content structure

- `content/posts/*.md`: each post is one Markdown file with frontmatter
- `content/posts/index.json`: generated list used by the page
- `scripts/build-post-index.mjs`: generates/updates `index.json`

## Add a new post

1. Create a new file in `content/posts/`, for example `content/posts/p4-my-new-post.md`
2. Add frontmatter:

```md
---
id: p4
title: My New Post
date: 2026-03-16
displayDate: "MAR 16, 2026"
lang: en
---

Your content here...
```

3. Regenerate the index:

```bash
npm run posts:index
```

## Run locally

Because the page loads `content/posts/index.json` via `fetch()`, you should run a local server instead of opening the HTML via `file://`.

Example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/landingpage_journal%20draft%20design.html`.
