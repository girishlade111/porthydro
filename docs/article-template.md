# Article Template

Copy this frontmatter and outline when adding a new localized journal entry under `src/content/blog/<locale>/<slug>.md`:

```markdown
---
title: "Concise Technical Title"
description: "One-sentence factual summary of the article scope and takeaways."
locale: "en"
translationKey: "your-article-slug"
slug: "your-article-slug"
author: "girish-lade"
category: "engineering"
tags:
  - "astro"
  - "architecture"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/astro-foundation.svg"
  alt: "Descriptive alternative text for the cover illustration"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

## Context and Problem

Describe the concrete engineering or product problem without inflated claims.

## Implementation Notes

Include verified TypeScript/CSS snippets, directory structure examples, or workflow diagrams.

## Trade-offs and Limits

Summarize real constraints, verification boundaries, and maintenance lessons.
```
