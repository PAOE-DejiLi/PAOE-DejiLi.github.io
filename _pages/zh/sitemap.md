---
lang: zh
alt_url: /sitemap/
layout: archive
title: "站点地图"
permalink: /zh/sitemap/
author_profile: true
---
{% include base_path %}
{% assign page_lang = page.lang | default: "en" %}
{% assign pages_in_lang = site.pages | where: "lang", page_lang %}
{% assign posts_in_lang = site.posts | where: "lang", page_lang %}

本站所有文章和页面的列表。供爬虫使用的 [XML 版本]({{ base_path }}/sitemap.xml) 也已提供。

<h2>页面</h2>
{% for post in pages_in_lang %}
  {% include archive-single.html %}
{% endfor %}

<h2>文章</h2>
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
