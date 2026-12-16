# Prabhat Bhattarai — Blog

A Vite + React blog that publishes Markdown files from `src/posts/`.

## Write a post

Create a `.md` file in `src/posts/` with frontmatter and Markdown content:

```md
---
title: "Post title"
date: "2026-12-15"
category: "Web Development"
excerpt: "A short summary for the post card and search."
cover: "https://example.com/cover.jpg"
tags: ["React", "Learning"]
readTime: "5 min read"
trending: false
featured: false
popularity: 0
---

Write the article here.
```

The filename becomes the post URL, for example `my-post.md` becomes
`/blog/my-post`. Reading time is calculated automatically when `readTime` is
omitted. `trending` and `featured` are optional booleans; `popularity` is an
optional manual ranking weight (leave it at `0` unless you have a real basis for
changing it). The Trending section recalculates its ranking every minute from
these fields, post recency, and tag count. Relative timestamps refresh every 30
seconds. Each production build generates `rss.xml` and `sitemap.xml` from the
Markdown post metadata.

## Local development

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Deployments to Vercel use the `main` branch and the SPA rewrite in `vercel.json`
supports refreshing nested blog URLs.
