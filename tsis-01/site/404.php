<?php
declare(strict_types=1);

http_response_code(404);

require_once __DIR__ . '/includes/i18n.php';

$page     = '404';
$titleKey = 'notfound.title';
$descKey  = 'notfound.description';

require __DIR__ . '/includes/header.php';
?>
<div class="container page page-narrow notfound">
    <p class="notfound-code" aria-hidden="true"><?= te('notfound.code') ?></p>
    <h1><?= te('notfound.h1') ?></h1>
    <p class="lead"><?= te('notfound.text') ?></p>
    <p><a class="btn btn-primary" href="/index.php"><?= te('notfound.link') ?></a></p>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
