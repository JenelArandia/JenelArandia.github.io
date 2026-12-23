<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the core technical stack groups. */
function renderSkills(array $skills): void
{
?>
<section class="section" id="skills" aria-labelledby="skills-heading">
  <div class="container">
    <div class="section-header">
      <div>
        <p class="eyebrow">Core Stack</p>
        <h2 id="skills-heading">Tools I build and debug with daily</h2>
      </div>
    </div>

    <div class="skills-grid">
      <?php foreach ($skills as $group): ?>
        <div class="skill-group">
          <h3><?= e($group['group']) ?></h3>
          <ul class="tag-list">
            <?php foreach ($group['items'] as $item): ?>
              <li><?= e($item) ?></li>
            <?php endforeach; ?>
          </ul>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>
<?php
}
