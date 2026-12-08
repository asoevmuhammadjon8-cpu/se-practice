<?php
/**
 * Shared page header (FR-01, FR-02, FR-05, NFR-01, NFR-03).
 *
 * Expects before inclusion:
 *   $page      – 'home' | 'about' | 'projects' | 'contact' | 'privacy' | '404'
 *   $titleKey  – translation key for <title>
 *   $descKey   – translation key for the meta description
 */

declare(strict_types=1);

require_once __DIR__ . '/i18n.php';

$page     = $page ?? '';
$titleKey = $titleKey ?? 'home.title';
$descKey  = $descKey ?? 'home.description';
$lang     = current_lang();

$navItems = [
    'home'     => '/index.php',
    'about'    => '/about.php',
    'projects' => '/projects.php',
    'contact'  => '/contact.php',
    'privacy'  => '/privacy.php',
];
?>
<!DOCTYPE html>
<html lang="<?= e($lang) ?>">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= te($titleKey) ?></title>
    <meta name="description" content="<?= te($descKey) ?>">
    <meta name="color-scheme" content="dark">
    <meta name="theme-color" content="#0E131C">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;family=Onest:wght@400;500;600&amp;family=Unbounded:wght@500;700&amp;display=swap">
    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3E%3Crect%20width='32'%20height='32'%20rx='8'%20fill='%23F4A259'/%3E%3Cpath%20d='M8%2023V9h3l5%207%205-7h3v14h-3v-9l-5%207-5-7v9z'%20fill='%231A1206'/%3E%3C/svg%3E">
    <script>document.documentElement.classList.add('js');</script>
    <script src="/assets/js/main.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main"><?= te('skip') ?></a>

<header class="site-header">
    <div class="container header-inner">
        <a class="logo" href="/index.php" aria-label="<?= te('logo.home_label') ?>"><?= te('logo.name') ?><span class="logo-dot" aria-hidden="true">.</span></a>

        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav-list">
            <svg class="menu-icon" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                <path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span><?= te('nav.menu') ?></span>
        </button>

        <nav class="site-nav" aria-label="<?= te('nav.label') ?>">
            <ul class="nav-list" id="site-nav-list">
                <?php foreach ($navItems as $key => $href): ?>
                    <li><a href="<?= e($href) ?>"<?= $page === $key ? ' aria-current="page"' : '' ?>><?= te('nav.' . $key) ?></a></li>
                <?php endforeach; ?>
            </ul>
        </nav>

        <ul class="lang-switch" aria-label="<?= te('lang.label') ?>">
            <?php foreach (SUPPORTED_LANGS as $code): ?>
                <li><a href="<?= e(lang_url($code)) ?>" lang="<?= e($code) ?>" hreflang="<?= e($code) ?>" aria-label="<?= te('lang.' . $code . '.name') ?>"<?= $code === $lang ? ' aria-current="true" class="is-active"' : '' ?>><?= te('lang.' . $code . '.short') ?></a></li>
            <?php endforeach; ?>
        </ul>
    </div>
</header>

<main id="main" tabindex="-1">
