---
permalink: /myshinnyapps/
title: "MyApps"
excerpt: "Interactive apps for structural equation modeling and exploring Nepal’s geography, national indicators, and agriculture."
author_profile: true
---

Explore Nepal’s geography and agriculture, or build and interpret a statistical model with SEM Studio.

<style>
.shiny-app-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.4rem;
  margin: 2rem 0;
}
.shiny-app-card {
  position: relative;
  overflow: hidden;
  border: 1px solid #d8e0eb;
  border-top: 6px solid var(--card-primary);
  border-bottom: 5px solid var(--card-accent);
  padding: 1.5rem;
  background: var(--card-background);
  box-shadow: 0 4px 14px rgba(16, 33, 61, 0.08);
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.shiny-app-card:hover,
.shiny-app-card:focus-within {
  transform: translateY(-5px);
  box-shadow: 0 12px 26px rgba(16, 33, 61, 0.17);
}
.shiny-app-topic {
  display: inline-block;
  margin-bottom: 0.65rem;
  color: var(--card-primary);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}
.shiny-app-card h2 {
  margin: 0 0 0.7rem;
  color: #10213d;
}
.shiny-app-card p {
  margin-bottom: 1.25rem;
  color: #26384f;
}
.shiny-launch {
  display: inline-block;
  padding: 0.65rem 1rem;
  background: var(--card-primary);
  color: #fff !important;
  border-bottom: 4px solid var(--card-accent);
  font-weight: 700;
  text-decoration: none;
}
.shiny-launch:hover {
  color: #fff !important;
  filter: brightness(1.08);
}
.nepal-dashboard-card {
  --card-primary: #174c91;
  --card-accent: #b91c35;
  --card-background: #f7faff;
}
.krishi-atlas-card {
  --card-primary: #236143;
  --card-accent: #ce962e;
  --card-background: #f6fbf6;
}
.sem-studio-card {
  --card-primary: #4147bd;
  --card-accent: #ff9475;
  --card-background: #f7f8ff;
}
</style>

<div class="shiny-app-grid">

  <article class="shiny-app-card nepal-dashboard-card">
    <span class="shiny-app-topic">Nepal · National and geographic indicators</span>
    <h2>Nepal at a Glance 🇳🇵</h2>
    <p>
      Explore national time series, indicator summaries, and district- and province-level geographic information for Nepal.
    </p>
    <a
      href="https://ssilwal050.shinyapps.io/nepal-at-a-glance/"
      class="shiny-launch"
      target="_blank"
      rel="noopener noreferrer"
    >Launch Dashboard</a>
  </article>

  <article class="shiny-app-card krishi-atlas-card">
    <span class="shiny-app-topic">Nepal · Agriculture</span>
    <h2>Nepal Krishi Atlas</h2>
    <p>Explore farming practices across Nepal and see how they vary by agroecological region.</p>
    <a
      href="https://nepkrishi.ai.studio/"
      class="shiny-launch"
      target="_blank"
      rel="noopener noreferrer"
    >Launch Atlas</a>
  </article>

  <article id="sem-studio" class="shiny-app-card sem-studio-card">
    <span class="shiny-app-topic">Statistics · Structural equation modeling</span>
    <h2>SEM Studio</h2>
    <p>Draw a path diagram, fit a model, and interpret the results with step-by-step guides. Try an example or use your own data.</p>
    <a
      href="https://ssilwal050.shinyapps.io/sem-studio/"
      class="shiny-launch"
      target="_blank"
      rel="noopener noreferrer"
    >Launch SEM Studio</a>
  </article>

</div>
