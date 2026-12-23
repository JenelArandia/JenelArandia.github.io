<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the filterable shipped projects grid. */
function renderWork(array $filters, array $projects): void
{
    $projectTotal = count($projects);
?>
<section class="section" id="work" aria-labelledby="work-heading">
  <div class="container">
    <div class="section-header">
      <div>
        <p class="eyebrow">Shipped Projects</p>
        <h2 id="work-heading">Production platforms built and delivered</h2>
      </div>
      <div class="filter-bar" role="group" aria-label="Filter projects by domain">
        <?php foreach ($filters as $index => $filter): ?>
          <?php $isActive = $index === 0; ?>
          <button
            type="button"
            class="filter-pill<?= $isActive ? ' is-active' : '' ?>"
            data-filter="<?= e($filter['key']) ?>"
            aria-pressed="<?= $isActive ? 'true' : 'false' ?>"
          >
            <?= e($filter['label']) ?>
          </button>
        <?php endforeach; ?>
      </div>
    </div>

    <p class="filter-status" id="filter-status" aria-live="polite">
      Showing <?= $projectTotal ?> of <?= $projectTotal ?> projects
    </p>

    <div class="project-grid" id="project-grid">
      <?php foreach ($projects as $project): ?>
        <article class="project-card" data-category="<?= e($project['category']) ?>">
          <div class="project-media">
            <img src="<?= e($project['imageSrc']) ?>" alt="<?= e($project['imageAlt']) ?>" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span class="mono-tag"><?= e($project['categoryLabel']) ?></span>
              <span class="mono-tag"><?= e($project['domain']) ?></span>
            </div>
            <h3><?= e($project['title']) ?></h3>
            <p><?= e($project['summary']) ?></p>
            <div class="project-actions">
              <a href="<?= e($project['url']) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                <span>Visit Live</span>
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a>
              <button type="button" class="btn btn-ghost btn-sm" data-case-study="<?= e($project['id']) ?>">
                <span>Breakdown</span>
              </button>
            </div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>
<?php
}
