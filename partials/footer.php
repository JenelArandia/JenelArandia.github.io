<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the site footer with partner attribution and back-to-top link. */
function renderFooter(array $site, array $partner): void
{
?>
<footer class="site-footer">
  <div class="container footer-inner">
    <p>
      &copy; <span id="current-year"><?= e(date('Y')) ?></span> <?= e($site['name']) ?> &middot; Partnered with
      <a href="<?= e($partner['url']) ?>" target="_blank" rel="noopener noreferrer" class="back-to-top"><?= e($partner['name']) ?></a>
    </p>
    <a href="#top" class="back-to-top">
      <span>Back to top</span>
      <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
    </a>
  </div>
</footer>
<?php
}
