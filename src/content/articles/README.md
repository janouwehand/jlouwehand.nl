# Adding an article

Create one folder per article:

```text
src/content/articles/my-article/
|-- index.md
|-- 01-introduction.md
`-- 02-next-step.md
```

`index.md` contains the article introduction and:

```yaml
---
title: My article
summary: A short summary for the homepage and article archive.
publishedAt: 2026-08-07
---
```

Each numbered step contains a title:

```yaml
---
title: Introduction
---
```

Use two-digit prefixes (`01-`, `02-`, and so on).
