<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the technology partner strip. */
function renderPartner(array $partner): void
{
?>
<section class="partner-strip" aria-label="Technology partner">
  <div class="container partner-inner">
    <div class="partner-identity">
      <img src="<?= e($partner['logoSrc']) ?>" alt="<?= e($partner['logoAlt']) ?>" class="partner-logo" width="48" height="48" loading="lazy" decoding="async">
      <div>
        <p class="eyebrow partner-label"><?= e($partner['eyebrow']) ?></p>
        <p class="partner-name"><?= e($partner['name']) ?></p>
        <p class="partner-summary"><?= e($partner['summary']) ?></p>
      </div>
    </div>
    <a href="<?= e($partner['url']) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
      <span>Visit ImagineTech</span>
      <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
    </a>
  </div>
</section>
<?php
}
