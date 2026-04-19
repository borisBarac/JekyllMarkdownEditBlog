---
layout: default
title: "Blog"
permalink: /blog/
---

# Blog

Notes, essays, and technical write-ups. No schedule, no algorithm — just things worth sharing.

---

{% for post in site.posts %}
<article class="post-item">
  <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %d, %Y" }}</time>
  {% if post.excerpt %}
  <p>{{ post.excerpt | strip_html | truncatewords: 30 }}</p>
  {% endif %}
  <a href="{{ post.url | relative_url }}" class="post-item__read-more">Read more &rarr;</a>
</article>
{% endfor %}
