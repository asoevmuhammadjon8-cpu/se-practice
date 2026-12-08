<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/i18n.php';
require_once __DIR__ . '/includes/contact_store.php';

contact_session_start();

$values    = ['name' => '', 'email' => '', 'message' => ''];
$errors    = [];
$formError = '';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $result    = handle_contact_post(); // redirects on success
    $values    = $result['values'];
    $errors    = $result['errors'];
    $formError = $result['formError'];
}

$sent  = ($_GET['sent'] ?? '') === '1' && $formError === '';
$token = csrf_token();

$page     = 'contact';
$titleKey = 'contact.title';
$descKey  = 'contact.description';

$fields = [
    'name'    => ['type' => 'text',  'autocomplete' => 'name',  'min' => NAME_MIN,    'max' => NAME_MAX],
    'email'   => ['type' => 'email', 'autocomplete' => 'email', 'min' => null,        'max' => 254],
    'message' => ['type' => 'textarea', 'autocomplete' => 'off', 'min' => MESSAGE_MIN, 'max' => MESSAGE_MAX],
];

require __DIR__ . '/includes/header.php';
?>
<div class="container page">
    <header class="page-head">
        <h1><?= te('contact.h1') ?></h1>
        <p class="lead"><?= te('contact.lead') ?></p>
    </header>

    <div class="contact-grid">
        <section class="card" aria-labelledby="form-title">
            <h2 id="form-title"><?= te('contact.form_h2') ?></h2>

            <?php if ($sent): ?>
                <p class="notice notice-success" role="status"><?= te('contact.sent') ?></p>
            <?php endif; ?>

            <div id="form-status" class="notice notice-error" role="alert"<?= $formError === '' ? ' hidden' : '' ?>><?= $formError !== '' ? te($formError) : '' ?></div>

            <form id="contact-form" class="contact-form" action="/contact.php" method="post" novalidate
                  aria-label="<?= te('form.label') ?>"
                  data-msg-summary="<?= te('err.summary') ?>">
                <p class="form-note"><?= te('form.required_note') ?></p>
                <input type="hidden" name="csrf_token" value="<?= e($token) ?>">

                <?php foreach ($fields as $name => $f):
                    $hasError = isset($errors[$name]);
                    $errId = $name . '-error';
                ?>
                    <div class="field<?= $hasError ? ' has-error' : '' ?>">
                        <label for="<?= e($name) ?>"><?= te('form.' . $name) ?></label>
                        <?php if ($f['type'] === 'textarea'): ?>
                            <textarea id="<?= e($name) ?>" name="<?= e($name) ?>" rows="6" required
                                      minlength="<?= e($f['min']) ?>" maxlength="<?= e($f['max']) ?>"
                                      aria-describedby="<?= e($errId) ?>" aria-invalid="<?= $hasError ? 'true' : 'false' ?>"
                                      data-msg="<?= te('err.' . $name) ?>"><?= e($values[$name]) ?></textarea>
                        <?php else: ?>
                            <input id="<?= e($name) ?>" name="<?= e($name) ?>" type="<?= e($f['type']) ?>" required
                                   autocomplete="<?= e($f['autocomplete']) ?>"
                                   <?= $f['min'] !== null ? 'minlength="' . e($f['min']) . '"' : '' ?> maxlength="<?= e($f['max']) ?>"
                                   value="<?= e($values[$name]) ?>"
                                   aria-describedby="<?= e($errId) ?>" aria-invalid="<?= $hasError ? 'true' : 'false' ?>"
                                   data-msg="<?= te('err.' . $name) ?>">
                        <?php endif; ?>
                        <p class="field-error" id="<?= e($errId) ?>" aria-live="polite"><?= $hasError ? te($errors[$name]) : '' ?></p>
                    </div>
                <?php endforeach; ?>

                <div class="hp" aria-hidden="true">
                    <label for="website"><?= te('form.website') ?></label>
                    <input id="website" name="website" type="text" tabindex="-1" autocomplete="off" value="">
                </div>

                <button class="btn btn-primary" type="submit"><?= te('form.submit') ?></button>
            </form>
        </section>

        <section class="card" aria-labelledby="github-title">
            <h2 id="github-title"><?= te('contact.github_h2') ?></h2>
            <p><?= te('contact.github_text') ?></p>
            <p><a class="text-link" href="<?= e(GITHUB_PROFILE_URL) ?>" target="_blank" rel="noopener noreferrer"><?= e(preg_replace('#^https://#', '', GITHUB_PROFILE_URL)) ?><span class="visually-hidden"> <?= te('common.new_tab') ?></span></a></p>
        </section>
    </div>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
