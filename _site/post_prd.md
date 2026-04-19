# Blog Entry Page PRD

## Scope

A single layout (`_layouts/post.html`) that renders a full blog post from Markdown, with syntax-highlighted code blocks, images, and a back button. The post content itself lives entirely in `_posts/*.md`.

## Layout Structure

```
┌─────────────────────────────────────────┐
│  nav: Home | About | Blog              │
├─────────────────────────────────────────┤
│  ← Back to Blog                        │
│                                         │
│  Post Title                    date     │
│                                         │
│  ─────────────────────────────────────  │
│                                         │
│  Full markdown content:                 │
│  - headings, paragraphs, lists          │
│  - code blocks (syntax highlighted)     │
│  - images                               │
│                                         │
├─────────────────────────────────────────┤
│  footer                                │
└─────────────────────────────────────────┘
```

No sidebar on the post page — full-width reading experience.

---

## Implementation Checklist

| # | File | What it does |
|---|------|-------------|
| 1 | `_layouts/post.html` | Extends `default.html`. Renders title, date, `{{ content }}`, and a back link to `/blog/`. |
| 2 | `_config.yml` | Add `highlighter: rouge` (alongside existing `markdown: kramdown`) |
| 3 | `assets/css/syntax.css` | Generated via `rougify style colorful` — Rouge syntax highlighting theme |
| 4 | `assets/css/style.css` | Add post-specific styles: prose typography, image sizing, code block styling |
| 5 | `_layouts/default.html` | Add `<link>` to `syntax.css` in `<head>` |
| 6 | `assets/images/` | Directory for post images |
| 7 | `_posts/2026-04-19-first-post.md` | Sample post demonstrating code blocks + images |

---

## Content Editing Map (Post Page)

| You want to change... | Edit this file |
|---|---|
| Post text | `_posts/YYYY-MM-DD-title.md` (Markdown) |
| Post title | Front matter `title:` in the post `.md` |
| Post date | Front matter `date:` in the post `.md` |
| Post images | Drop images in `assets/images/`, reference in markdown |
| "Back" button label | `_layouts/post.html` (one-time setup) |

---

## Design Rules for Post Page

- **Code blocks:** `surface-container-highest` (#e0e3e5) background, JetBrains Mono font, rounded corners
- **Inline code:** same background, monospace font
- **Images:** max-width 100%, rounded, with subtle ambient shadow (`0 20px 40px rgba(25, 28, 30, 0.05)`)
- **Back button:** Space Grotesk, secondary color, leading arrow `← Back to Blog`
- **Post title:** Inter, `display-lg` scale, tight tracking
- **Date:** Space Grotesk, `label-md`, secondary color — positioned to the right of the title (asymmetric)
- **Prose:** generous line-height (1.7), `on-surface` text, adequate paragraph spacing

---

## Syntax Highlighting

- **Theme:** colorful (Rouge)
- **Config:** `highlighter: rouge` in `_config.yml`
- **CSS:** generated via `rougify style colorful > assets/css/syntax.css`
- **Linked in:** `_layouts/default.html` `<head>` block

---

## File Structure Additions (from main_prd.md)

```text
assets/
├─ css/
│  ├─ style.css
│  └─ syntax.css          ← NEW
└─ images/                ← NEW
   └─ (post images)
```

---

## Acceptance Criteria

- [ ] Post renders full markdown content
- [ ] Code blocks have syntax highlighting (Rouge + syntax.css)
- [ ] Images render from `assets/images/`
- [ ] "Back to Blog" link works, returns to `/blog/`
- [ ] Post title and date render from front matter
- [ ] No sidebar — full-width reading layout
- [ ] Design matches editorial tokens from main_prd.md
- [ ] Post page works locally with `bundle exec jekyll serve`
