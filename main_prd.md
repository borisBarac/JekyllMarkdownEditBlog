# Jekyll Blog — Implementation PRD

## Overview

A minimal personal Jekyll site with an editorial design system ("The Digital Curator" aesthetic). Every content element is editable via Markdown or YAML files — no HTML editing required for content changes.

## Design Principles

- "The Digital Curator" — Swiss editorial rigor meets technical README honesty
- Intentional asymmetry, oversized margins, monospace accents as structural anchors
- No 1px borders — boundaries defined through tonal shifts
- Typography as identity: Inter (headlines), Space Grotesk (labels), JetBrains Mono (code)

---

## Design Tokens

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#004532` | Headings accent, links, nav active |
| `background` | `#f7f9fb` | Body background |
| `on-surface` | `#191c1e` | Body text (never pure black) |
| `on-surface-variant` | `#3f4944` | Secondary/muted text |
| `secondary` | `#496458` | Date labels, tags |
| `tertiary` | `#652925` | Annotations (signature element) |
| `surface-container-low` | `#f2f4f6` | Section backgrounds (tonal shift) |
| `surface-container-highest` | `#e0e3e5` | Code blocks |
| `surface-container-lowest` | `#ffffff` | Cards, interactive elements |
| `outline-variant` | `#bec9c2` | Ghost borders (15% opacity only) |

### Typography

- **Display & Headlines:** Inter — tight letter-spacing (-0.02em)
- **Labels & Metadata:** Space Grotesk — the "dev accent"
- **Code:** JetBrains Mono

### Elevation

No material shadows. Hierarchy via tonal layering:
1. Base: `background` (#f7f9fb)
2. Sectioning: `surface-container-low` (#f2f4f6)
3. Cards: `surface-container-lowest` (#ffffff)

### Rules

- No 1px solid borders for sectioning
- No pure black text
- Use whitespace (48px padding) instead of dividers
- Primary color only for interactive or brand-essential elements

---

## Layout Structure

```
┌─────────────────────────────────────────┐
│  nav: Home | About | Blog              │
├────────────────────────┬────────────────┤
│  main (8-col)          │ sidebar (4-col)│
│  - Hero heading        │ - Contact links│
│  - Bio block           │                │
│  - Blog post list      │                │
├────────────────────────┴────────────────┤
│  footer                                │
└─────────────────────────────────────────┘
```

---

## File Structure

```text
blog/
├─ _config.yml
├─ Gemfile
├─ main_prd.md
├─ index.md
├─ about.md
├─ blog.md
├─ _data/
│  ├─ nav.yml
│  ├─ contacts.yml
│  └─ footer.yml
├─ _layouts/
│  ├─ default.html
│  └─ post.html
├─ _posts/
│  └─ 2026-04-19-first-post.md
├─ assets/
│  └─ css/
│     └─ style.css
└─ .github/
   └─ workflows/
      └─ jekyll.yml
```

---

## Implementation Checklist

| # | File | Purpose | Format |
|---|------|---------|--------|
| 1 | `Gemfile` | Gem dependencies (jekyll, webrick, jekyll-feed) | Ruby |
| 2 | `_config.yml` | Site title, description, author name | YAML |
| 3 | `_data/nav.yml` | Nav links (label + URL pairs) | YAML |
| 4 | `_data/contacts.yml` | Sidebar: GitHub, LinkedIn, Email links | YAML |
| 5 | `_data/footer.yml` | Footer: site name, copyright text | YAML |
| 6 | `_layouts/default.html` | HTML shell — reads nav/contacts/footer from `_data/` | HTML |
| 7 | `_layouts/post.html` | Post wrapper — extends default, adds title + date | HTML |
| 8 | `assets/css/style.css` | Full CSS matching design tokens | CSS |
| 9 | `index.md` | Homepage: hero heading, bio, link to blog | Markdown |
| 10 | `about.md` | About page: bio, stack, interests | Markdown |
| 11 | `blog.md` | Blog index: intro text + auto-generated post list | Markdown |
| 12 | `_posts/2026-04-19-first-post.md` | Sample blog post | Markdown |
| 13 | `.github/workflows/jekyll.yml` | GitHub Pages deployment via Actions | YAML |
| 14 | Test locally | `bundle install && bundle exec jekyll serve` | — |

---

## Content Editing Map

Every content element is editable without touching HTML.

| You want to change... | Edit this file | Format |
|---|---|---|
| Homepage text | `index.md` | Markdown |
| About page text | `about.md` | Markdown |
| A blog post | `_posts/YYYY-MM-DD-title.md` | Markdown |
| Blog index intro | `blog.md` | Markdown |
| Navigation links | `_data/nav.yml` | YAML |
| Contact/social links | `_data/contacts.yml` | YAML |
| Footer text | `_data/footer.yml` | YAML |
| Site title/description | `_config.yml` | YAML |

Layouts (`_layouts/`) contain zero hardcoded content strings — everything is pulled from data files and markdown via Liquid.

---

## Acceptance Criteria

- [ ] Homepage renders from Markdown
- [ ] About page renders from Markdown
- [ ] Blog page lists posts automatically from `_posts/`
- [ ] Each post is Markdown with YAML front matter
- [ ] Site runs locally with `bundle exec jekyll serve`
- [ ] Internal links use `relative_url`
- [ ] All content editable via `.md` or `.yml` files (no HTML edits needed)
- [ ] Design matches editorial aesthetic (colors, typography, tonal layering)
- [ ] GitHub Actions workflow present for deployment
- [ ] No JavaScript frameworks, no CMS, no database

---

## Constraints

- No CMS, no database, no server-side runtime
- No JavaScript framework
- No Tailwind CDN — custom CSS only
- Keep first version minimal
- Prefer standard Jekyll conventions
- Preserve compatibility with GitHub Pages
- All content via Markdown files or YAML data files

---

## Local Development

```bash
bundle install
bundle exec jekyll serve
# Site available at http://127.0.0.1:4000/
```

## Deployment

Push to `main` — GitHub Actions builds and deploys to GitHub Pages automatically via `.github/workflows/jekyll.yml`.

---

## Future Iterations

- Tags or categories
- RSS feed via jekyll-feed
- Projects page
- Dark mode toggle
- SEO metadata
