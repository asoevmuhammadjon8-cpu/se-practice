/*
 * main.js — progressive enhancement only; the site works without it.
 *  1. Mobile menu toggle (NFR-01): aria-expanded / aria-controls.
 *  2. Contact form validation (FR-09): messages are read from data-msg
 *     attributes rendered by PHP from lang/*.json — no text lives here.
 */
(function () {
    'use strict';

    // ---------- 1. Menu toggle ----------
    function initMenu() {
        // R-02: hide the mobile menu list only when this script really runs.
        document.documentElement.classList.add('js');
        var button = document.querySelector('.menu-toggle');
        var nav = document.querySelector('.site-nav');
        if (!button || !nav) { return; }

        function setOpen(open) {
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            nav.classList.toggle('is-open', open);
        }

        button.addEventListener('click', function () {
            setOpen(button.getAttribute('aria-expanded') !== 'true');
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
                setOpen(false);
                button.focus();
            }
        });
    }

    // ---------- 2. Contact form validation ----------
    var NAME_MIN = 2, NAME_MAX = 80, MESSAGE_MIN = 10, MESSAGE_MAX = 1000;
    // Close to PHP's FILTER_VALIDATE_EMAIL for normal addresses; the server has the final say.
    var EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

    function length(value) {
        return Array.from(value).length; // count Unicode characters like mb_strlen
    }

    function isValid(field) {
        var value = field.value.trim();
        switch (field.name) {
            case 'name':
                return length(value) >= NAME_MIN && length(value) <= NAME_MAX;
            case 'email':
                return EMAIL_RE.test(value);
            case 'message':
                return length(value) >= MESSAGE_MIN && length(value) <= MESSAGE_MAX;
            default:
                return true;
        }
    }

    function showFieldState(field, valid) {
        var errorEl = document.getElementById(field.getAttribute('aria-describedby'));
        field.setAttribute('aria-invalid', valid ? 'false' : 'true');
        if (field.parentElement) { field.parentElement.classList.toggle('has-error', !valid); }
        if (errorEl) { errorEl.textContent = valid ? '' : (field.getAttribute('data-msg') || ''); }
    }

    function initForm() {
        var form = document.getElementById('contact-form');
        if (!form) { return; }
        var fields = Array.prototype.slice.call(form.querySelectorAll('[data-msg]'));
        var status = document.getElementById('form-status');

        // A blur caused by pressing the mouse/finger on another control (e.g. Send)
        // happens between pointerdown and pointerup. Changing the layout then would
        // move that control away from the pointer, and the click would be lost.
        // So blur checks wait until the press is over (after its click has run).
        var pointerHeld = false;
        var pendingBlur = [];
        function flushBlurChecks() {
            var queue = pendingBlur;
            pendingBlur = [];
            queue.forEach(function (field) {
                if (field.value.trim() !== '') { showFieldState(field, isValid(field)); }
            });
        }
        document.addEventListener('pointerdown', function () { pointerHeld = true; }, true);
        ['pointerup', 'pointercancel'].forEach(function (type) {
            document.addEventListener(type, function () {
                pointerHeld = false;
                setTimeout(flushBlurChecks, 0); // runs after this press's click/submit
            }, true);
        });

        fields.forEach(function (field) {
            // Re-check on blur, and live once a field has been marked invalid.
            field.addEventListener('blur', function () {
                if (pointerHeld) {
                    if (pendingBlur.indexOf(field) === -1) { pendingBlur.push(field); }
                    return;
                }
                if (field.value.trim() !== '') { showFieldState(field, isValid(field)); }
            });
            field.addEventListener('input', function () {
                if (field.getAttribute('aria-invalid') === 'true') { showFieldState(field, isValid(field)); }
            });
        });

        form.addEventListener('submit', function (event) {
            var firstInvalid = null;
            fields.forEach(function (field) {
                var valid = isValid(field);
                showFieldState(field, valid);
                if (!valid && !firstInvalid) { firstInvalid = field; }
            });
            if (firstInvalid) {
                event.preventDefault();
                if (status) {
                    status.textContent = form.getAttribute('data-msg-summary') || '';
                    status.hidden = false;
                }
                firstInvalid.focus();
            }
        });
    }

    function init() {
        initMenu();
        initForm();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
