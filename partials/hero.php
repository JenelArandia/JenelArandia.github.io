<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the hero section with primary CTA and portrait frame. */
function renderHero(array $site, array $hero): void
{
?>
<section class="hero section" id="top">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><?= e($site['role']) ?></p>
      <h1><?= e($hero['headline']) ?></h1>
      <p class="hero-lead"><?= e($hero['lead']) ?></p>
      <div class="hero-actions">
        <a href="#work" class="btn btn-primary">
          <span>View Selected Work</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
        <a href="#contact" class="btn btn-secondary">Get in Touch</a>
      </div>
      <ul class="hero-metrics" aria-label="Engineering focus areas">
        <?php foreach ($hero['metrics'] as $metric): ?>
          <li>
            <span class="metric-value"><?= e($metric['num']) ?></span>
            <span class="metric-label"><?= e($metric['label']) ?></span>
          </li>
        <?php endforeach; ?>
      </ul>
    </div>

    <figure class="portrait-frame">
      <img src="<?= e($hero['portraitSrc']) ?>" alt="<?= e($hero['portraitAlt']) ?>" width="420" height="525" loading="eager" decoding="async">
      <figcaption class="portrait-caption">
        <span><?= e($site['name']) ?></span>
        <span class="mono-tag"><?= e($hero['portraitTag']) ?></span>
      </figcaption>
    </figure>
  </div>
</section>
<?php
}
