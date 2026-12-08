<?php
/** Shared page footer (FR-02, NFR-03). Closes <main> opened in header.php. */

declare(strict_types=1);

require_once __DIR__ . '/i18n.php';
?>
</main>

<footer class="site-footer" aria-label="<?= te('footer.label') ?>">
    <div class="container footer-inner">
        <p class="footer-copy"><?= te('footer.copy') ?></p>
        <ul class="footer-links">
            <li><a href="/privacy.php"><?= te('footer.privacy') ?></a></li>
            <li><a href="<?= e(SITE_SOURCE_URL) ?>" target="_blank" rel="noopener noreferrer"><?= te('footer.source') ?><span class="visually-hidden"> <?= te('common.new_tab') ?></span></a></li>
        </ul>
        <ul class="footer-langs">
            <?= lang_switch_items(false) ?>
        </ul>
    </div>
</footer>
</body>
</html>
