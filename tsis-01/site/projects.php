<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/i18n.php';

$page     = 'projects';
$titleKey = 'projects.title';
$descKey  = 'projects.description';

require __DIR__ . '/includes/header.php';
?>
<div class="container page">
    <header class="page-head">
        <h1><?= te('projects.h1') ?></h1>
        <p class="lead"><?= te('projects.lead') ?></p>
    </header>

    <ul class="project-grid">
        <li>
            <article class="card project" aria-labelledby="p1-title">
                <p class="mono-label"><?= te('projects.p1.num') ?></p>
                <h2 id="p1-title"><?= te('projects.p1.title') ?></h2>
                <p><?= te('projects.p1.text') ?></p>
                <p class="mono-label tags"><?= te('projects.p1.tags') ?></p>
                <p class="project-note"><span class="status-dot" aria-hidden="true"></span><?= te('projects.p1.note') ?></p>
            </article>
        </li>
        <li>
            <article class="card project" aria-labelledby="p2-title">
                <p class="mono-label"><?= te('projects.p2.num') ?></p>
                <h2 id="p2-title"><?= te('projects.p2.title') ?></h2>
                <p><?= te('projects.p2.text') ?></p>
                <p class="mono-label tags"><?= te('projects.p2.tags') ?></p>
                <a class="text-link" href="<?= e(SE_PRACTICE_URL) ?>" target="_blank" rel="noopener noreferrer"><?= te('projects.p2.link') ?><span class="visually-hidden"> <?= te('common.new_tab') ?></span></a>
            </article>
        </li>
        <li>
            <article class="card project project-empty" aria-labelledby="p3-title">
                <p class="mono-label"><?= te('projects.p3.num') ?></p>
                <h2 id="p3-title"><?= te('projects.p3.title') ?></h2>
                <p><?= te('projects.p3.text') ?></p>
            </article>
        </li>
    </ul>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
