---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

<style>
.pub-scholar-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--theme-surface);
  border: 1px solid var(--theme-border);
  border-left: 3px solid var(--theme-accent);
  padding: 11px 16px;
  border-radius: 0 8px 8px 0;
  margin-bottom: 2em;
  font-size: 0.875rem;
  color: #335566;
}
.pub-scholar-bar a {
  color: var(--theme-accent);
  font-weight: 600;
  text-decoration: none;
}
.pub-scholar-bar a:hover { text-decoration: underline; }

.pub-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 2em;
}
.pub-stat {
  background: var(--theme-surface);
  border: 1px solid var(--theme-border);
  border-radius: 8px;
  padding: 12px;
  text-align: center;
}
.pub-stat-n {
  font-size: 1.4rem;
  font-weight: 700;
  color: #0e4d6b;
  margin: 0;
}
.pub-stat-l {
  font-size: 0.72rem;
  color: #557;
  margin: 3px 0 0;
}

.pub-section-title {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--theme-accent);
  margin: 2em 0 0.75em;
  padding-bottom: 6px;
  border-bottom: 2px solid var(--theme-border);
}

.pub-card {
  background: var(--theme-surface);
  border: 1px solid var(--theme-border);
  border-left: 3px solid var(--theme-accent);
  border-radius: 0 8px 8px 0;
  padding: 14px 16px;
  margin-bottom: 12px;
  transition: box-shadow 0.2s, transform 0.2s;
}
.pub-card:hover {
  box-shadow: 0 4px 14px rgba(14, 77, 107, 0.1);
  transform: translateX(3px);
}

.pub-badges {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.pub-badge {
  display: inline-block;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 2px 9px;
  border-radius: 20px;
}
.badge-journal { background: #e0f2f1; color: #00695c; }
.badge-year    { background: #f0f4f8; color: #445566; }
.badge-oa      { background: #fff8e1; color: #bf6c00; }

.pub-title a {
  font-size: 0.95rem;
  font-weight: 600;
  color: #0e4d6b;
  line-height: 1.45;
  text-decoration: none;
}
.pub-title a:hover {
  text-decoration: underline;
  color: var(--theme-accent);
}
.pub-authors {
  font-size: 0.8rem;
  color: #557;
  margin: 4px 0 3px;
}
.pub-authors strong { color: #0e4d6b; }
.pub-venue {
  font-size: 0.8rem;
  color: var(--theme-accent);
  font-style: italic;
  margin: 0 0 10px;
}
.pub-links {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
}
.pub-link {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 3px 11px;
  border-radius: 20px;
  text-decoration: none;
  border: 1px solid;
  transition: opacity 0.15s;
}
.pub-link:hover { opacity: 0.75; }
.link-doi      { color: #0e4d6b; border-color: #0e4d6b; }
.link-pdf      { color: #c62828; border-color: #c62828; }
.link-cite     { color: var(--theme-accent); border-color: var(--theme-accent); }
.link-rg       { color: #b26a00; border-color: #b26a00; }
.link-abstract { color: #557;    border-color: #c0ccd6; }
.link-abstract:hover { background: #f0f4f8; color: #0e4d6b; opacity: 1; }
</style>

{% if site.author.googlescholar %}
<div class="pub-scholar-bar">
  📖 Find my full list of articles on
  <a href="https://scholar.google.com/citations?hl=en&user=RZAbmdMAAAAJ" target="_blank">
    Google Scholar ↗
  </a>
</div>
{% endif %}

<div class="pub-stats">
  <div class="pub-stat">
    <p class="pub-stat-n">2</p>
    <p class="pub-stat-l">Publications</p>
  </div>
  <div class="pub-stat">
    <p class="pub-stat-n">2019–2026</p>
    <p class="pub-stat-l">Years active</p>
  </div>
  <div class="pub-stat">
    <p class="pub-stat-n">2</p>
    <p class="pub-stat-l">Journals</p>
  </div>
</div>

<p class="pub-section-title">Journal Articles</p>

<div class="pub-card">
  <div class="pub-badges">
    <span class="pub-badge badge-journal">Journal Article</span>
    <span class="pub-badge badge-year">May 2026</span>
    <span class="pub-badge badge-oa">Open Access</span>
  </div>
  <p class="pub-title"><a href="/publication/2026-mnp-missing-values">Parameter-Expanded Data Augmentation for Analyzing Nominal Data With Missing Values Using Multinomial Probit Models</a></p>
  <p class="pub-authors"><strong>Silwal, S.</strong> &amp; Zhang, X.</p>
  <p class="pub-venue">Journal of Mathematics and Statistics, Vol. 22, No. 1, pp. 19–28, 2026</p>
  <div class="pub-links">
    <a class="pub-link link-abstract" href="/publication/2026-mnp-missing-values">Abstract ↗</a>
    <a class="pub-link link-doi"      href="https://doi.org/10.3844/jmssp.2026.19.28" target="_blank">DOI ↗</a>
    <a class="pub-link link-pdf"      href="https://thescipub.com/pdf/jmssp.2026.19.28.pdf" target="_blank">PDF ↗</a>
    <a class="pub-link link-cite"     href="https://thescipub.com/citation/jmssp.2026.19.28/ris" target="_blank">Cite ↗</a>
  </div>
</div>

<div class="pub-card">
  <div class="pub-badges">
    <span class="pub-badge badge-journal">Journal Article</span>
    <span class="pub-badge badge-year">2019</span>
  </div>
  <p class="pub-title"><a href="/publication/2019-oral-health">Assessment of Oral Health Knowledge, Attitude and Practice among School Children in Kathmandu Metropolitan City, Nepal</a></p>
  <p class="pub-authors">Suwash Silwal et al.</p>
  <p class="pub-venue">Research &amp; Reviews: Journal of Statistics, 2019</p>
  <div class="pub-links">
    <a class="pub-link link-abstract" href="/publication/2019-oral-health">Abstract ↗</a>
    <a class="pub-link link-pdf"      href="https://www.researchgate.net/profile/Pravat-Uprety/publication/347489592_Assessment_of_Oral_Health_Knowledge_Attitude_and_Practice_among_School_Children_in_Kathmandu_Metropolitan_City_Nepal/links/5fddf2ac92851c13fe9d43f5/Assessment-of-Oral-Health-Knowledge-Attitude-and-Practice-among-School-Children-in-Kathmandu-Metropolitan-City-Nepal.pdf" target="_blank">PDF ↗</a>
    <a class="pub-link link-rg"       href="https://www.researchgate.net/publication/347489592" target="_blank">ResearchGate ↗</a>
  </div>
</div>