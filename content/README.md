# SUNTRAYA content workspace

This directory is the Markdown-first editorial source for the public website. Published articles in `content/insights/` are loaded at build time into the Research & Insights library; no database or paid CMS is required.

## Publishing an insight

1. Create a descriptive kebab-case `.md` file inside `content/insights/`.
2. Add the frontmatter fields below.
3. Write the article in Markdown using headings, paragraphs, ordered lists and bullet lists.
4. Keep claims accurate, useful and proportionate to the evidence.
5. Add the article route to `public/sitemap.xml` when publishing.

```yaml
---
title: "A useful article title"
description: "A concise summary for readers and search results."
category: "Software development"
date: "2026-12-10"
readTime: "5 min read"
---
```

## Editorial rules

- Publish one topic per file with a descriptive filename.
- Use clear headings and explain technical terms.
- Do not publish confidential, personal or unverified claims.
- Clearly distinguish active services from research interests and future plans.
- Do not invent client stories, case studies, results or testimonials.
- Add publication dates only when content is genuinely ready.
- Keep security guidance defensive and responsible; hands-on testing requires explicit authorisation and a defined scope.

The website imports these Markdown files at build time, so content changes are version-controlled and deployed with the site.
