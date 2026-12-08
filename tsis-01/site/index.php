<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/i18n.php';

$page     = 'home';
$titleKey = 'home.title';
$descKey  = 'home.description';

$teasers = [
    ['n' => 's1', 'href' => '/about.php#study'],
    ['n' => 's2', 'href' => '/projects.php'],
    ['n' => 's3', 'href' => '/about.php#hobbies'],
    ['n' => 's4', 'href' => '/about.php#plans'],
];

require __DIR__ . '/includes/header.php';
?>
<section class="hero container" aria-labelledby="hero-title">
    <div class="hero-text">
        <p class="mono-label"><?= te('home.greeting') ?></p>
        <h1 id="hero-title" class="hero-title"><?= te('home.h1.before') ?><span class="accent"><?= te('home.h1.highlight') ?></span><?= te('home.h1.after') ?></h1>
        <p class="hero-intro"><?= te('home.intro') ?></p>
        <div class="hero-actions">
            <a class="btn btn-primary" href="/projects.php"><?= te('home.cta_projects') ?></a>
            <a class="btn btn-outline" href="/contact.php"><?= te('home.cta_contact') ?></a>
        </div>
    </div>

    <aside class="profile-card card" aria-label="<?= te('profile.label') ?>">
        <div class="profile-tile" aria-hidden="true"><?= te('profile.initial') ?></div>
        <dl class="profile-list">
            <div><dt><?= te('profile.studying_label') ?></dt><dd><?= te('profile.studying') ?></dd></div>
            <div><dt><?= te('profile.city_label') ?></dt><dd><?= te('profile.city') ?></dd></div>
            <div><dt><?= te('profile.languages_label') ?></dt><dd><?= te('profile.languages') ?></dd></div>
            <div><dt><?= te('profile.now_label') ?></dt><dd><span class="status-dot" aria-hidden="true"></span><?= te('profile.now') ?></dd></div>
        </dl>
    </aside>
</section>

<div class="ornament" aria-hidden="true">
    <svg width="100%" height="24" focusable="false">
        <defs>
            <pattern id="diamonds" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M12 4 L20 12 L12 20 L4 12 Z" fill="none" stroke="currentColor" stroke-width="1.25"/>
                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
            </pattern>
        </defs>
        <rect width="100%" height="24" fill="url(#diamonds)"/>
    </svg>
</div>

<div class="container teasers">
    <?php foreach ($teasers as $item): $n = $item['n']; ?>
        <section class="teaser card" aria-labelledby="teaser-<?= e($n) ?>">
            <p class="mono-label"><?= te('home.' . $n . '.num') ?></p>
            <h2 id="teaser-<?= e($n) ?>"><?= te('home.' . $n . '.title') ?></h2>
            <p><?= te('home.' . $n . '.text') ?></p>
            <a class="text-link" href="<?= e($item['href']) ?>"><?= te('home.' . $n . '.link') ?></a>
        </section>
    <?php endforeach; ?>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
