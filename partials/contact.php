<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Render the direct contact section. */
function renderContact(array $site): void
{
?>
<section class="section section-surface" id="contact" aria-labelledby="contact-heading">
  <div class="container contact-box">
    <div>
      <p class="eyebrow">Contact</p>
      <h2 id="contact-heading">Open for web development roles and freelance builds</h2>
      <p class="contact-note">Prefer direct communication—reach out via email or copy my address below.</p>
    </div>
    <div class="contact-actions">
      <a href="mailto:<?= e($site['email']) ?>" class="btn btn-primary">
        <i class="fa-solid fa-envelope" aria-hidden="true"></i>
        <span>Email Jenel</span>
      </a>
      <button type="button" class="btn btn-secondary" id="copy-email-btn" data-email="<?= e($site['email']) ?>">
        <i class="fa-regular fa-copy" aria-hidden="true"></i>
        <span>Copy Email</span>
      </button>
    </div>
    <p class="copy-feedback" id="copy-feedback" role="status" aria-live="polite"></p>
  </div>
</section>
<?php
}
