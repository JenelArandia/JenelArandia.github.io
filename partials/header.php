<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the sticky top navigation bar. */
function renderHeader(array $site): void
{
?>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="#top" aria-label="<?= e($site['name']) ?> home">
      <span class="brand-mark" aria-hidden="true"><?= e($site['initials']) ?></span>
      <span class="brand-name"><?= e($site['name']) ?></span>
    </a>

    <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Toggle navigation menu">
      <i class="fa-solid fa-bars" aria-hidden="true"></i>
    </button>

    <nav class="site-nav" id="site-nav" aria-label="Primary navigation">
      <a href="#work">Work</a>
      <a href="#workflow">Workflow</a>
      <a href="#skills">Stack</a>
      <a href="#contact" class="nav-cta">Contact</a>
    </nav>
  </div>
</header>
<?php
}
