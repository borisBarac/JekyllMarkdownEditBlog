# JekyllBlog with MD Editorial System

A minimal Jekyll blog featuring an editorial design system.
All content is managed through Markdown and YAML files—no HTML editing required. This setup comes pre-configured with GitHub Actions CI, optimized for GitHub Pages (user sites).

**Key Features**:
- Fully Customizable Content: All main page paragraphs can be customized using Markdown.
- Automated Blogging: Create blog posts from Markdown with automatic navigation setup.
- Centralized Configuration: All static data (name, footer, navigation, links, and contact info) is fully customizable via YAML files.
- Rich Media Support: Built-in support for images and code blocks with syntax highlighting.

## Quick Start

```bash
bundle install
bundle exec jekyll serve
```

Open [http://127.0.0.1:4000/](http://127.0.0.1:4000/).

## Writing a New Post

Create a file in `_posts/` following this naming pattern:

```
_posts/YEAR-MONTH-DAY-title.md
```

Example: `_posts/2026-04-20-my-second-post.md`

Add YAML front matter at the top:

```yaml
---
layout: post
title: "My Second Post"
date: 2026-04-20
categories: [general]
---
```

Then write your content in Markdown below. The post will automatically appear on the homepage and blog index.

## Editing Pages

| Page | File |
|------|------|
| Homepage | `index.md` |
| About | `about.md` |
| Blog index | `blog.md` |

All pages use standard Markdown with YAML front matter. Edit the `.md` file, save, and refresh.

## Editing Site Data

| What | File |
|------|------|
| Navigation links | `_data/nav.yml` |
| Contact/social links | `_data/contacts.yml` |
| Footer text | `_data/footer.yml` |
| Site title & description | `_config.yml` |

### Example: Add a nav link

```yaml
# _data/nav.yml
- label: "Home"
  url: "/"
- label: "About"
  url: "/about/"
- label: "Blog"
  url: "/blog/"
- label: "Projects"
  url: "/projects/"
```

### Example: Add a contact link

```yaml
# _data/contacts.yml
- label: "GitHub"
  url: "https://github.com/yourusername"
```

## Adding Images

1. Drop image files into `assets/images/`
2. Reference them in your Markdown:

```markdown
![Alt text](/assets/images/my-photo.png)
```

## Code Snippets

Use fenced code blocks with a language identifier for syntax highlighting:

````
```python
def hello():
    print("Hello, World!")
```
````

Inline code: use single backticks — `bundle exec jekyll serve`.

## Dark Mode

A toggle sits in the top-right of the nav bar. It respects the user's OS preference on first visit and persists their choice via `localStorage`.

## Deploying

Push to `main`:

```bash
git add .
git commit -m "New post"
git push
```

GitHub Actions builds and deploys to GitHub Pages automatically via `.github/workflows/jekyll.yml`.

### First-time setup

1. Push the repo to GitHub
2. Go to **Settings → Pages**
3. Set source to **GitHub Actions**
4. The workflow runs on the next push to `main`

## File Structure

```
├── _config.yml          # Site settings
├── _data/
│   ├── nav.yml          # Navigation links
│   ├── contacts.yml     # Sidebar contact links
│   └── footer.yml       # Footer text
├── _layouts/
│   ├── default.html     # Main layout (nav + footer)
│   └── post.html        # Blog post layout
├── _includes/
│   └── fouc-prevent.html # Dark mode flash prevention
├── _posts/
│   └── YYYY-MM-DD-title.md  # Blog posts go here
├── assets/
│   ├── css/
│   │   ├── style.css    # Main styles
│   │   └── syntax.css   # Code highlighting
│   ├── js/
│   │   └── dark-mode.js # Theme toggle
│   └── images/          # Post images
├── index.md             # Homepage
├── about.md             # About page
└── blog.md              # Blog index
```

## Design

Built with an editorial design system — Swiss-inspired typography, tonal layering, no borders. Fonts: Inter (headlines), Space Grotesk (labels), JetBrains Mono (code).

## Requirements

- Ruby 3.3+
- Bundler
- Jekyll 4.4
