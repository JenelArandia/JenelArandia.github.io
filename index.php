<?php

declare(strict_types=1);

const PORTFOLIO_APP = true;

require_once __DIR__ . '/includes/helpers.php';
require_once __DIR__ . '/partials/head.php';
require_once __DIR__ . '/partials/header.php';
require_once __DIR__ . '/partials/hero.php';
require_once __DIR__ . '/partials/partner.php';
require_once __DIR__ . '/partials/work.php';
require_once __DIR__ . '/partials/workflow.php';
require_once __DIR__ . '/partials/skills.php';
require_once __DIR__ . '/partials/contact.php';
require_once __DIR__ . '/partials/footer.php';
require_once __DIR__ . '/partials/modal.php';

$portfolio = require __DIR__ . '/data/portfolio.php';

$site = $portfolio['site'];
$hero = $portfolio['hero'];
$partner = $portfolio['partner'];
$filters = $portfolio['filters'];
$projects = $portfolio['projects'];
$workflow = $portfolio['workflow'];
$skills = $portfolio['skills'];

$caseStudies = [];
foreach ($projects as $project) {
    $caseStudies[$project['id']] = [
        'category' => $project['modalCategory'],
        'title' => $project['modalTitle'],
        'stack' => $project['domain'],
        'url' => $project['url'],
        'problem' => $project['problem'],
        'solution' => $project['solution'],
        'ai' => $project['ai'],
    ];
}
?>
<!DOCTYPE html>
<html lang="en">
<?php renderHead($site); ?>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <?php renderHeader($site); ?>

  <main id="main-content">
    <?php renderHero($site, $hero); ?>
    <?php renderPartner($partner); ?>
    <?php renderWork($filters, $projects); ?>
    <?php renderWorkflow($workflow); ?>
    <?php renderSkills($skills); ?>
    <?php renderContact($site); ?>
  </main>

  <?php renderFooter($site, $partner); ?>
  <?php renderModal($partner, $caseStudies); ?>

  <script src="assets/js/main.js" defer></script>
</body>
</html>
