---
layout: default
title: "Home"
---

# The Digital Curator

Exploring the intersection of design, technology, and intentional living.

---

## About This Space

I write about software engineering, design systems, and the craft of building things that last. Every post is an exercise in clarity — no fluff, no hype, just honest documentation of what works and what doesn't.

Learn more [About](/about/) me.

## Posts

{% for post in site.posts %}
<article class="post-item">
  <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %d, %Y" }}</time>
  {% if post.excerpt %}
  <p>{{ post.excerpt | strip_html | truncatewords: 30 }}</p>
  {% endif %}
</article>
{% endfor %}

→ [View all posts](/blog/)
