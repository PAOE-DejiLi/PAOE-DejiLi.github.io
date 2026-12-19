---
lang: zh
alt_url: /sitemap/
layout: archive
title: "Sitemap"
permalink: /zh/sitemap/
author_profile: true
---
（中文）

{% include base_path %}
{% assign page_lang = page.lang | default: "en" %}
{% assign pages_in_lang = site.pages | where: "lang", page_lang %}
{% assign posts_in_lang = site.posts | where: "lang", page_lang %}

A list of all the posts and pages found on the site. For you robots out there is an [XML version]({{ base_path }}/sitemap.xml) available for digesting as well.

<h2>Pages</h2>
{% for post in pages_in_lang %}
  {% include archive-single.html %}
{% endfor %}

<h2>Posts</h2>
{% for post in posts_in_lang %}
  {% include archive-single.html %}
{% endfor %}

{% capture written_label %}'None'{% endcapture %}

{% for collection in site.collections %}
{% unless collection.output == false or collection.label == "posts" %}
  {% capture label %}{{ collection.label }}{% endcapture %}
  {% if label != written_label %}
  <h2>{{ label }}</h2>
  {% capture written_label %}{{ label }}{% endcapture %}
  {% endif %}
{% endunless %}
{% for post in collection.docs %}
  {% unless collection.output == false or collection.label == "posts" %}
  {% include archive-single.html %}
  {% endunless %}
{% endfor %}
{% endfor %}
