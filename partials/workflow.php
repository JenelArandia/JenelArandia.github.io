<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the 3-step AI-assisted workflow section. */
function renderWorkflow(array $workflow): void
{
?>
<section class="section section-surface" id="workflow" aria-labelledby="workflow-heading">
  <div class="container">
    <div class="section-header">
      <div>
        <p class="eyebrow">AI-Assisted Workflow</p>
        <h2 id="workflow-heading">How AI accelerates my work without cutting corners</h2>
      </div>
    </div>

    <ol class="workflow-grid">
      <?php foreach ($workflow as $step): ?>
        <li class="workflow-card">
          <span class="step-num"><?= e($step['num']) ?></span>
          <h3><?= e($step['title']) ?></h3>
          <p><?= e($step['summary']) ?></p>
        </li>
      <?php endforeach; ?>
    </ol>
  </div>
</section>
<?php
}
