# Jekyll Personal Site Plan

## Purpose

Build a small personal website with Jekyll where all content is stored in Markdown files. [page:1][web:19]  
The site must support local development and deployment to GitHub Pages. [page:1][page:2]

## Project goals

- Create a personal homepage.
- Add an about page.
- Add a blog index page.
- Store blog posts as Markdown in `_posts/`. [web:12][web:13]
- Test the site locally with Jekyll before publishing. [page:2]
- Deploy automatically with GitHub Pages. [page:1]

## Non-goals

- No CMS.
- No database.
- No server-side runtime.
- No dynamic backend features.

## Architecture

Use Jekyll as the static site generator and keep all page content in Markdown with YAML front matter. [page:1][web:19]  
Use layouts for shared HTML structure and `_posts/` for blog entries. [web:12][web:13]  
Use GitHub Pages for hosting, with GitHub Actions as the deployment method recommended by GitHub. [page:1]

## Repository structure

```text
my-site/
├─ _config.yml
├─ Gemfile
├─ index.md
├─ about.md
├─ blog.md
├─ _layouts/
│  ├─ default.html
│  └─ post.html
├─ _posts/
│  ├─ 2026-04-19-first-post.md
│  └─ 2026-04-20-second-post.md
└─ assets/
   └─ css/
      └─ style.scss
```

This structure follows Jekyll’s standard directory model for layouts and posts. [web:12][web:13]

## Content rules

### Pages

Each page must be a Markdown file with YAML front matter. [web:19]  
Use these top-level pages:

- `index.md` for the homepage.
- `about.md` for personal info.
- `blog.md` for the list of blog posts.

### Posts

All blog posts must live in `_posts/`. [web:12][web:13]  
Each post filename must follow the pattern `YEAR-MONTH-DAY-title.md`. [web:12]  
Each post must include front matter with at least:

- `layout`
- `title`
- `date` [web:19]

Example:

```md
***
layout: post
title: "First post"
date: 2026-04-19
***

Hello, this is my first post written in Markdown.
```

## Minimal implementation

### `index.md`

```md
***
layout: default
title: Home
***

# Boris

iOS engineer in Prague. Thoughts on software, systems, and markets.

[Read blog]({{ "/blog/" | relative_url }})
```

### `about.md`

```md
***
layout: default
title: About
permalink: /about/
***

# About

This page contains a short bio, interests, and links.
```

### `blog.md`

```md
***
layout: default
title: Blog
permalink: /blog/
***

# Blog

<ul>
  {% for post in site.posts %}
    <li>
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      <small>{{ post.date | date: "%Y-%m-%d" }}</small>
    </li>
  {% endfor %}
</ul>
```

### `_layouts/default.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ page.title }} | {{ site.title }}</title>
    <link rel="stylesheet" href="{{ "/assets/css/style.css" | relative_url }}">
  </head>
  <body>
    <header>
      <nav>
        <a href="{{ "/" | relative_url }}">Home</a>
        <a href="{{ "/about/" | relative_url }}">About</a>
        <a href="{{ "/blog/" | relative_url }}">Blog</a>
      </nav>
    </header>

    <main>
      {{ content }}
    </main>
  </body>
</html>
```

### `_layouts/post.html`

```html
***
layout: default
***

<article>
  <h1>{{ page.title }}</h1>
  <p>{{ page.date | date: "%Y-%m-%d" }}</p>
  {{ content }}
</article>
```

### `_config.yml`

```yml
title: Boris
description: Personal website and blog
theme: minima
markdown: kramdown
plugins:
  - jekyll-feed
```

GitHub Pages supports configuring the Markdown processor for Jekyll sites. [web:3]

## Local development instructions

### Prerequisites

Install the following before starting:

- Ruby
- Bundler
- Jekyll
- Git [page:1][page:2]

GitHub recommends Bundler to manage gem dependencies and reduce local build issues. [page:2]

### Setup steps

1. Create a new repository folder.
2. Initialize the Jekyll site.
3. Install dependencies.
4. Start the local development server. [page:1][page:2]

Commands:

```bash
mkdir my-site
cd my-site
jekyll new --skip-bundle .
bundle install
bundle exec jekyll serve
```

Jekyll serves the site locally at `http://127.0.0.1:4000/` and builds the generated output into `_site/`. [page:2]

### Local workflow

Use this workflow for every content change:

1. Edit Markdown files.
2. Run the local server.
3. Open the local site in a browser.
4. Verify page navigation, blog links, and post rendering.
5. Commit only after the site looks correct. [page:2]

### Local troubleshooting

If links break locally because `baseurl` is set for a project site, run:

```bash
bundle exec jekyll serve --baseurl=""
```

GitHub documents this local testing workaround for project sites that use a repository subpath. [page:2]

If Ruby 3.x reports a missing `webrick` dependency, add it with:

```bash
bundle add webrick
```

GitHub’s local testing documentation notes this for newer Ruby versions. [page:2]

## GitHub Pages deployment instructions

### Deployment strategy

Use GitHub Pages with GitHub Actions. [page:1]  
GitHub recommends GitHub Actions as the deployment and automation approach for Pages sites. [page:1]

### Repository naming

Use one of these repository modes:

- User site: repository name must be `<username>.github.io`. [page:1]
- Project site: repository name can be anything, but the site usually needs a `baseurl` that matches the repository name. [page:1]

### Pages setup

1. Push the site to GitHub. [page:1]
2. Open the repository.
3. Go to **Settings → Pages**. [page:1]
4. Set the source to **GitHub Actions**. [page:1]
5. Add a workflow file to build and deploy the site automatically. [page:1]

### Workflow file

Create `.github/workflows/jekyll.yml`:

```yml
name: Deploy Jekyll site to Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Setup Ruby
        uses: ruby/setup-ruby@v1
        with:
          ruby-version: "3.3"
          bundler-cache: true

      - name: Install dependencies
        run: bundle install

      - name: Build site
        run: bundle exec jekyll build --baseurl "${{ steps.pages.outputs.base_path }}"
        env:
          JEKYLL_ENV: production

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./_site

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

After the workflow runs, GitHub publishes the site, and the first publish can take several minutes. [page:1]

## Agent execution plan

Follow this exact order:

1. Initialize the Jekyll project. [page:1]
2. Add `_config.yml`.
3. Add layouts in `_layouts/`. [web:13]
4. Add `index.md`, `about.md`, and `blog.md`. [web:19]
5. Add at least one sample post in `_posts/` using the documented filename pattern. [web:12]
6. Run the site locally with `bundle exec jekyll serve`. [page:2]
7. Verify the blog page lists posts correctly.
8. Push the repository to GitHub.
9. Enable GitHub Pages with GitHub Actions. [page:1]
10. Add the deployment workflow.
11. Push again and verify the live site.

## Acceptance criteria

The project is complete when all of the following are true:

- The homepage renders from Markdown.
- The about page renders from Markdown.
- The blog page lists posts automatically from `_posts/`.
- Each post is written in Markdown with YAML front matter. [web:12][web:19]
- The site runs locally with `bundle exec jekyll serve`. [page:2]
- The site deploys successfully to GitHub Pages. [page:1]
- Internal links use `relative_url` so they work both locally and when published.
- The repository contains a working GitHub Actions workflow for deployment. [page:1]

## Constraints for an LLM agent

- Do not introduce a database.
- Do not introduce a JavaScript framework.
- Do not replace Markdown content with hardcoded HTML unless needed for layout.
- Keep the first version minimal.
- Prefer standard Jekyll conventions over custom abstractions. [web:12][web:13][web:19]
- Preserve compatibility with GitHub Pages. [page:1]

## Suggested next iteration

After the first version works, add:

- A cleaner CSS theme.
- Tags or categories.
- An RSS feed plugin if needed.
- A projects page.
- A navigation header and footer.
- Basic SEO metadata.

## Prompt template for an LLM agent

```text
Build a small Jekyll personal website using standard Jekyll conventions.

Requirements:
- All content must come from Markdown files.
- Include:
  - homepage
  - about page
  - blog index page
  - blog posts in _posts/
- Must run locally with:
  - bundle install
  - bundle exec jekyll serve
- Must deploy to GitHub Pages with GitHub Actions.
- Use YAML front matter on all pages and posts.
- Use relative_url for internal links.
- Keep implementation minimal and compatible with GitHub Pages.

Deliver:
1. Final file tree
2. Full contents of each file
3. Commands to run locally
4. GitHub Pages deployment steps
5. Workflow file for deployment
```