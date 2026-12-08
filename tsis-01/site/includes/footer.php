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
            <li><a href="<?= e(GITHUB_PROFILE_URL) ?>" target="_blank" rel="noopener noreferrer"><?= te('footer.source') ?><span class="visually-hidden"> <?= te('common.new_tab') ?></span></a></li>
        </ul>
        <ul class="footer-langs" aria-label="<?= te('footer.lang_label') ?>">
            <?php foreach (SUPPORTED_LANGS as $code): ?>
                <li><a href="<?= e(lang_url($code)) ?>" lang="<?= e($code) ?>" hreflang="<?= e($code) ?>"<?= $code === current_lang() ? ' aria-current="true"' : '' ?>><?= te('lang.' . $code . '.name') ?></a></li>
            <?php endforeach; ?>
        </ul>
    </div>
</footer>
</body>
</html>
