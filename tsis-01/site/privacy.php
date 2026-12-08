<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/i18n.php';

$page     = 'privacy';
$titleKey = 'privacy.title';
$descKey  = 'privacy.description';

require __DIR__ . '/includes/header.php';
?>
<div class="container page page-narrow">
    <header class="page-head">
        <h1><?= te('privacy.h1') ?></h1>
        <p class="lead"><?= te('privacy.lead') ?></p>
    </header>

    <section class="card" aria-labelledby="shown-title">
        <h2 id="shown-title"><?= te('privacy.shown.h2') ?></h2>
        <p><?= te('privacy.shown.text') ?></p>
        <p><?= te('privacy.omitted') ?></p>
    </section>

    <section class="card" aria-labelledby="not-title">
        <h2 id="not-title"><?= te('privacy.not.h2') ?></h2>
        <p><?= te('privacy.not.text') ?></p>
        <ul class="bullets">
            <li><?= te('privacy.cookie.lang') ?></li>
            <li><?= te('privacy.cookie.session') ?></li>
        </ul>
        <p><?= te('privacy.fonts') ?></p>
    </section>

    <section class="card" aria-labelledby="messages-title">
        <h2 id="messages-title"><?= te('privacy.messages.h2') ?></h2>
        <p><?= te('privacy.messages.text') ?></p>
    </section>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
