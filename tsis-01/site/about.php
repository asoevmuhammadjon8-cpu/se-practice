<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/i18n.php';

$page     = 'about';
$titleKey = 'about.title';
$descKey  = 'about.description';

$study = ['university', 'program', 'year', 'city'];
$languages = [
    ['name' => 'about.lang.tajik',   'level' => 'about.lang.native'],
    ['name' => 'about.lang.english', 'level' => 'about.lang.english_level'],
    ['name' => 'about.lang.russian', 'level' => 'about.lang.russian_level'],
];

require __DIR__ . '/includes/header.php';
?>
<div class="container page">
    <header class="page-head">
        <h1><?= te('about.h1') ?></h1>
        <p class="lead"><?= te('about.lead') ?></p>
    </header>

    <div class="grid-2">
        <section id="study" class="card" aria-labelledby="study-title">
            <p class="mono-label"><?= te('about.study.num') ?></p>
            <h2 id="study-title"><?= te('about.study.h2') ?></h2>
            <dl class="facts">
                <?php foreach ($study as $k): ?>
                    <div><dt><?= te('about.study.' . $k . '_label') ?></dt><dd><?= te('about.study.' . $k) ?></dd></div>
                <?php endforeach; ?>
            </dl>
        </section>

        <section id="languages" class="card" aria-labelledby="languages-title">
            <p class="mono-label"><?= te('about.lang.num') ?></p>
            <h2 id="languages-title"><?= te('about.lang.h2') ?></h2>
            <ul class="lang-levels">
                <?php foreach ($languages as $l): ?>
                    <li>
                        <span><?= te($l['name']) ?></span>
                        <span class="level"><?= te($l['level']) ?></span>
                    </li>
                <?php endforeach; ?>
            </ul>
        </section>
    </div>

    <section id="interests" class="card" aria-labelledby="interests-title">
        <p class="mono-label"><?= te('about.interests.num') ?></p>
        <h2 id="interests-title"><?= te('about.interests.h2') ?></h2>
        <ul class="chips">
            <?php for ($i = 1; $i <= 7; $i++): ?>
                <li class="chip"><?= te('about.interest.' . $i) ?></li>
            <?php endfor; ?>
        </ul>
    </section>

    <section id="hobbies" class="card" aria-labelledby="hobbies-title">
        <p class="mono-label"><?= te('about.hobbies.num') ?></p>
        <h2 id="hobbies-title"><?= te('about.hobbies.h2') ?></h2>
        <ul class="chips">
            <?php for ($i = 1; $i <= 6; $i++): ?>
                <li class="chip"><?= te('about.hobby.' . $i) ?></li>
            <?php endfor; ?>
        </ul>
    </section>

    <section id="plans" class="card card-accent" aria-labelledby="plans-title">
        <p class="mono-label"><?= te('about.plans.num') ?></p>
        <h2 id="plans-title"><?= te('about.plans.h2') ?></h2>
        <p><?= te('about.plans.p1') ?></p>
        <p><?= te('about.plans.p2') ?></p>
    </section>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
