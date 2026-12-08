<?php
/**
 * Internationalisation helpers (FR-02, FR-03, FR-04, FR-05, NFR-05).
 *
 * current_lang()  – language for this request: ?lang=xx, then cookie "lang", then "en".
 * t($key)         – translated string; falls back to English, then to the key itself.
 * lang_url($lang) – URL of the current page with only ?lang=xx.
 * e($value)       – HTML-escape any value for output.
 */

declare(strict_types=1);

const SUPPORTED_LANGS = ['kk', 'ru', 'en'];
const DEFAULT_LANG = 'en';
const LANG_COOKIE = 'lang';
const LANG_COOKIE_LIFETIME = 31536000; // 1 year in seconds

// Public links used in several templates (not translated).
const GITHUB_PROFILE_URL = 'https://github.com/asoevmuhammadjon8-cpu';
const SE_PRACTICE_URL = 'https://github.com/asoevmuhammadjon8-cpu/se-practice';
const SITE_SOURCE_URL = 'https://github.com/asoevmuhammadjon8-cpu/se-practice/tree/tsis-01/tsis-01/site';

/** True when the request arrived over HTTPS (directly or via a proxy). */
function is_https(): bool
{
    if (!empty($_SERVER['HTTPS']) && strtolower((string) $_SERVER['HTTPS']) !== 'off') {
        return true;
    }
    $proto = $_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '';
    return strtolower((string) $proto) === 'https';
}

/** Return the active language code and remember an explicit choice in a cookie. */
function current_lang(): string
{
    static $lang = null;
    if ($lang !== null) {
        return $lang;
    }

    $requested = isset($_GET['lang']) && is_string($_GET['lang']) ? $_GET['lang'] : '';
    // Apache ErrorDocument (404 for /abc?lang=ru) passes the original query string only in
    // REDIRECT_QUERY_STRING, so read ?lang from there too (found by T-10 on the live site).
    if ($requested === '' && isset($_SERVER['REDIRECT_QUERY_STRING']) && is_string($_SERVER['REDIRECT_QUERY_STRING'])) {
        parse_str($_SERVER['REDIRECT_QUERY_STRING'], $original);
        $requested = isset($original['lang']) && is_string($original['lang']) ? $original['lang'] : '';
    }
    if (in_array($requested, SUPPORTED_LANGS, true)) {
        $lang = $requested;
        if (!headers_sent()) {
            setcookie(LANG_COOKIE, $lang, [
                'expires'  => time() + LANG_COOKIE_LIFETIME,
                'path'     => '/',
                'secure'   => is_https(),
                'httponly' => true,
                'samesite' => 'Lax',
            ]);
        }
        return $lang;
    }

    $cookie = isset($_COOKIE[LANG_COOKIE]) && is_string($_COOKIE[LANG_COOKIE]) ? $_COOKIE[LANG_COOKIE] : '';
    $lang = in_array($cookie, SUPPORTED_LANGS, true) ? $cookie : DEFAULT_LANG;
    return $lang;
}

/** Load (once) and return the dictionary for a language. */
function load_dictionary(string $lang): array
{
    static $cache = [];
    if (!isset($cache[$lang])) {
        $file = __DIR__ . '/../lang/' . $lang . '.json';
        $data = is_readable($file) ? json_decode((string) file_get_contents($file), true) : null;
        $cache[$lang] = is_array($data) ? $data : [];
    }
    return $cache[$lang];
}

/** Translate a key into the current language (raw string; escape with e() on output). */
function t(string $key): string
{
    $dict = load_dictionary(current_lang());
    if (isset($dict[$key]) && is_string($dict[$key])) {
        return $dict[$key];
    }
    $fallback = load_dictionary(DEFAULT_LANG);
    if (isset($fallback[$key]) && is_string($fallback[$key])) {
        return $fallback[$key];
    }
    return $key;
}

/** Link to the current page in another language, keeping no other parameters. */
function lang_url(string $lang): string
{
    if (!in_array($lang, SUPPORTED_LANGS, true)) {
        $lang = DEFAULT_LANG;
    }
    $script = basename((string) ($_SERVER['SCRIPT_NAME'] ?? 'index.php'));
    if (!preg_match('/^[a-z0-9_-]+\.php$/i', $script)) {
        $script = 'index.php';
    }
    return '/' . $script . '?lang=' . rawurlencode($lang);
}

/**
 * List items of the language switch (FR-02, NFR-03), used by the header and the footer.
 *
 * $short = true  – header: visible short label (ҚАЗ) plus the full name in a visually-hidden
 *                  span, so the accessible name "ҚАЗ Қазақша" starts with the visible text
 *                  (WCAG 2.5.3 Label in Name).
 * $short = false – footer: the full language name only.
 * The current language gets aria-current="true" (and class="is-active" in the header).
 */
function lang_switch_items(bool $short): string
{
    $html = '';
    foreach (SUPPORTED_LANGS as $code) {
        $current = $code === current_lang();
        $label = $short
            ? te('lang.' . $code . '.short') . '<span class="visually-hidden"> ' . te('lang.' . $code . '.name') . '</span>'
            : te('lang.' . $code . '.name');
        $html .= '<li><a href="' . e(lang_url($code)) . '" lang="' . e($code) . '" hreflang="' . e($code) . '"'
            . ($current ? ' aria-current="true"' . ($short ? ' class="is-active"' : '') : '')
            . '>' . $label . "</a></li>\n";
    }
    return $html;
}

/** HTML-escape a value (NFR-05). */
function e($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Shortcut: escaped translation. */
function te(string $key): string
{
    return e(t($key));
}

// Resolve the language (and set the cookie) before any output is sent.
current_lang();
