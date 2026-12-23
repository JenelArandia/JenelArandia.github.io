<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the accessible case-study dialog and embedded JSON payload. */
function renderModal(array $partner, array $caseStudies): void
{
?>
<dialog class="case-modal" id="case-modal" aria-labelledby="modal-title">
  <div class="modal-header">
    <div>
      <p class="eyebrow" id="modal-category"></p>
      <h2 class="modal-title" id="modal-title"></h2>
    </div>
    <button type="button" class="modal-close" id="modal-close" aria-label="Close project breakdown">
      <i class="fa-solid fa-xmark" aria-hidden="true"></i>
    </button>
  </div>
  <div class="modal-body">
    <div class="modal-block">
      <h3 class="modal-label">Overview</h3>
      <p id="modal-problem"></p>
    </div>
    <div class="modal-block">
      <h3 class="modal-label">Core Capabilities</h3>
      <p id="modal-solution"></p>
    </div>
    <div class="modal-block">
      <h3 class="modal-label">Engineering Focus</h3>
      <p id="modal-ai"></p>
    </div>
  </div>
  <div class="modal-footer">
    <span class="mono-tag" id="modal-stack"></span>
    <div class="modal-footer-actions">
      <a href="<?= e($partner['url']) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" id="modal-live-link">
        <span>Open Live Site</span>
        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
      </a>
      <button type="button" class="btn btn-ghost btn-sm" id="modal-done">Close</button>
    </div>
  </div>
</dialog>

<script id="portfolio-studies" type="application/json"><?= encodeJsonForScript($caseStudies) ?></script>
<?php
}
