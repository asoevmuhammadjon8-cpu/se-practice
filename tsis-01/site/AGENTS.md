# AGENTS.md — working on this site

Instructions for AI coding agents (and humans) changing this project.

## Scope

- Only the files in this `site/` folder. Plain PHP 8 + HTML + CSS + vanilla JS.
- No frameworks, no package managers, no build step, no database, no images
  except inline SVG, no analytics or third-party scripts.
- Personal facts are fixed by the owner. **Do not invent** awards, jobs, grades,
  projects or other details. **Never publish**: hometown, school name, e-mail,
  phone, address, student ID, grades.

## Commands

```bash
php -S localhost:8000                                   # run locally (from site/)
for f in $(find . -name '*.php'); do php -l "$f"; done  # PHP syntax check
for f in lang/*.json; do python3 -m json.tool "$f" >/dev/null && echo "$f OK"; done
```

## Conventions

- **Text**: every visible string, `<title>`, meta description and aria-label
  lives in `lang/tg.json`, `lang/ru.json`, `lang/en.json`. All three files must
  have exactly the same keys. Templates call `te('key')` (escaped) — never
  hard-code text in PHP or JS.
- **Translations**: Tajik in correct Tajik Cyrillic (ғ ӣ қ ӯ ҳ ҷ), natural
  wording; Russian neutral; English plain. Name: Muhammad / Муҳаммад (tg) /
  Мухаммад (ru). "KBTU" in tg and en, "КБТУ" in ru. Levels B2, B1 as is.
- **Output**: escape everything with `e()` / `te()` (htmlspecialchars). Never
  echo raw input.
- **Pages**: set `$page`, `$titleKey`, `$descKey`, then
  `require includes/header.php` … `require includes/footer.php`.
- **Links**: root-relative (`/about.php`). External links:
  `target="_blank" rel="noopener noreferrer"` plus the hidden "new tab" text.
- **CSS**: colours only through the custom properties in `:root`. Mobile first;
  no horizontal scroll at 320 / 768 / 1024 / 1440 px.
- **JS**: progressive enhancement only — the site must work without it.
- Requirement IDs (FR-xx, NFR-xx) are referenced in comments; keep them.

## Acceptance criteria (summary)

| ID    | Criterion |
|-------|-----------|
| AC-01 | Six pages exist (Home, About, Projects, Contact, Privacy, 404); all but 404 in the main nav (FR-01). |
| AC-02 | The ТОҶ / РУС / ENG switch on every page reloads the same page with only `?lang=xx` (FR-02). |
| AC-03 | The choice is kept in cookie `lang` (1 year, `/`, SameSite=Lax, HttpOnly); default `en` (FR-03). |
| AC-04 | No hard-coded interface text; the three JSON files have identical keys; `t()` falls back to English (FR-04). |
| AC-05 | `<html lang>` matches the shown language; `<meta charset="utf-8">` (FR-05). |
| AC-06 | About shows KBTU, Information Systems, 2nd year, Almaty, languages with levels, interests, hobbies, plans (FR-06). |
| AC-07 | Projects shows the three cards; external links open safely in a new tab (FR-07). |
| AC-08 | Contact form (name, email, message) + GitHub link; no phone or address; client and server validation with translated inline errors, `aria-invalid`, `aria-describedby`, honeypot `website`, CSRF token (FR-08, FR-09). |
| AC-09 | A valid POST appends one JSON line to `data/messages.log` and redirects to `contact.php?sent=1`; a write failure shows a translated error; `data/` is not web-readable (FR-10). |
| AC-10 | Privacy page explains what is shown, what is not collected, the two cookies, and how messages are kept and used (FR-11). |
| AC-11 | `.htaccess`: 404 page, HTTPS 301 (with X-Forwarded-Proto), no indexes, security headers; 404.php returns status 404 (FR-12). |
| AC-12 | Responsive without horizontal scroll; menu button below 768 px with `aria-expanded`/`aria-controls`; WCAG AA contrast, labels, focus outlines, skip link, `aria-current`, landmarks (NFR-01, NFR-03). |
| AC-13 | All output escaped; no frameworks; fonts with `display=swap`; page weight < 500 KB; `php -l` and JSON checks pass (NFR-05, NFR-06, NFR-07). |
