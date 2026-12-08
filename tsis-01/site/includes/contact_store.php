<?php
/**
 * Contact form logic (FR-09, FR-10): session + CSRF, validation, storage.
 * Contains no visible text: error codes are translation keys.
 */

declare(strict_types=1);

require_once __DIR__ . '/i18n.php';

const CONTACT_LOG_FILE = __DIR__ . '/../data/messages.log';
const NAME_MIN = 2;
const NAME_MAX = 80;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;
const CONTACT_LOG_MAX_BYTES = 1048576;  // R-01: stop storing when the log reaches 1 MB
const CONTACT_THROTTLE_FILE = __DIR__ . '/../data/throttle.json';
const CONTACT_MIN_INTERVAL = 60;        // R-01: at most one message per visitor per minute

/** Start the PHP session with safe cookie settings (session cookie only). */
function contact_session_start(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/',
        'secure'   => is_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    ini_set('session.use_strict_mode', '1'); // R-07: refuse session IDs the server never issued
    session_start();
}

/** Return (and create if needed) the CSRF token stored in the session. */
function csrf_token(): string
{
    if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/** Constant-time comparison of the submitted token with the session token. */
function csrf_valid($submitted): bool
{
    return is_string($submitted)
        && !empty($_SESSION['csrf_token'])
        && is_string($_SESSION['csrf_token'])
        && hash_equals($_SESSION['csrf_token'], $submitted);
}

/** Unicode-aware string length. */
function text_length(string $value): int
{
    return function_exists('mb_strlen')
        ? mb_strlen($value, 'UTF-8')
        : (int) preg_match_all('/./us', $value);
}

/** Read a POST field as a trimmed string. */
function post_field(string $name): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value) || preg_match('//u', $value) !== 1) {
        return ''; // not a string or not valid UTF-8
    }
    // R-04: count a line break as one character, as the browser does (CRLF/CR -> LF).
    return trim(str_replace(["\r\n", "\r"], "\n", $value));
}

/**
 * Validate the contact fields.
 * @return array<string,string> field => translation key of the error (empty when valid)
 */
function validate_contact(array $input): array
{
    $errors = [];

    $nameLen = text_length($input['name']);
    if ($nameLen < NAME_MIN || $nameLen > NAME_MAX) {
        $errors['name'] = 'err.name';
    }

    if (filter_var($input['email'], FILTER_VALIDATE_EMAIL) === false) {
        $errors['email'] = 'err.email';
    }

    $messageLen = text_length($input['message']);
    if ($messageLen < MESSAGE_MIN || $messageLen > MESSAGE_MAX) {
        $errors['message'] = 'err.message';
    }

    return $errors;
}

/** Append one JSON line to data/messages.log. Returns false on failure (never throws). */
function store_message(array $input, string $lang): bool
{
    $record = [
        'time'    => gmdate('c'),
        'lang'    => $lang,
        'name'    => $input['name'],
        'email'   => $input['email'],
        'message' => $input['message'],
    ];
    $line = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($line === false) {
        return false;
    }

    // R-01: never let the log grow without limit (free hosting has a small disk quota).
    if (is_file(CONTACT_LOG_FILE) && (int) filesize(CONTACT_LOG_FILE) >= CONTACT_LOG_MAX_BYTES) {
        return false;
    }

    $dir = dirname(CONTACT_LOG_FILE);
    if (!is_dir($dir) || (!is_writable($dir) && !is_writable(CONTACT_LOG_FILE))) {
        return false;
    }

    try {
        $written = @file_put_contents(CONTACT_LOG_FILE, $line . "\n", FILE_APPEND | LOCK_EX);
    } catch (Throwable $e) {
        return false;
    }
    return $written !== false;
}

/**
 * R-01: true when this visitor (hashed IP, never stored in clear) sent a message less than
 * CONTACT_MIN_INTERVAL seconds ago. Records the attempt when allowed. Fails open on file errors.
 */
function contact_throttled(): bool
{
    $key = hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''));
    $now = time();
    $fh = @fopen(CONTACT_THROTTLE_FILE, 'c+');
    if ($fh === false) {
        return false;
    }
    $limited = false;
    if (flock($fh, LOCK_EX)) {
        $data = json_decode((string) stream_get_contents($fh), true);
        $data = is_array($data) ? $data : [];
        foreach ($data as $k => $t) {                 // forget entries older than a day
            if (!is_int($t) || $now - $t > 86400) {
                unset($data[$k]);
            }
        }
        if (isset($data[$key]) && $now - $data[$key] < CONTACT_MIN_INTERVAL) {
            $limited = true;
        } else {
            $data[$key] = $now;
            ftruncate($fh, 0);
            rewind($fh);
            fwrite($fh, (string) json_encode($data));
        }
        flock($fh, LOCK_UN);
    }
    fclose($fh);
    return $limited;
}

/** Redirect to the confirmation view (POST-redirect-GET). */
function redirect_sent(): void
{
    header('Location: /contact.php?sent=1', true, 303);
    exit;
}

/**
 * Handle a POST to the contact page.
 * @return array{values: array<string,string>, errors: array<string,string>, formError: string}
 */
function handle_contact_post(): array
{
    $values = [
        'name'    => post_field('name'),
        'email'   => post_field('email'),
        'message' => post_field('message'),
    ];
    $result = ['values' => $values, 'errors' => [], 'formError' => ''];

    if (!csrf_valid($_POST['csrf_token'] ?? null)) {
        $result['formError'] = 'err.csrf';
        return $result;
    }

    // Honeypot: bots fill the hidden "website" field. Pretend success, store nothing.
    if (post_field('website') !== '') {
        redirect_sent();
    }

    $errors = validate_contact($values);
    if ($errors) {
        $result['errors'] = $errors;
        $result['formError'] = 'err.summary';
        return $result;
    }

    if (contact_throttled()) {
        $result['formError'] = 'err.wait';
        return $result;
    }

    if (!store_message($values, current_lang())) {
        $result['formError'] = 'err.store';
        return $result;
    }

    // Fresh token for the next message.
    unset($_SESSION['csrf_token']);
    redirect_sent();
    return $result; // not reached
}
