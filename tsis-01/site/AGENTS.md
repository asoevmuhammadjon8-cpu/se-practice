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
  lives in `lang/kk.json`, `lang/ru.json`, `lang/en.json`. All three files must
  have exactly the same keys. Templates call `te('key')` (escaped) — never
  hard-code text in PHP or JS.
- **Translations**: Kazakh in correct Kazakh Cyrillic (ә ғ қ ң ө ұ ү һ і), natural
  wording; Russian neutral; English plain. Name: Muhammad / Мұхаммад (kk) /
  Мухаммад (ru). "KBTU" in kk and en, "КБТУ" in ru. Levels B2, B1 as is.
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

## Acceptance criteria (from tsis-01/report.md §2.3 — keep the IDs)

| ID | Story | Given / When / Then |
|----|-------|---------------------|
| AC-01 | US-01 | Given the URL, when opened over HTTP, then it redirects to HTTPS and Home loads without certificate warnings |
| AC-02 | US-01 | Given any language, when visiting About, Projects, Contact, Privacy, then education/major, interests, academic interests, hobbies, projects, plans, contact and privacy are found |
| AC-03 | US-02 | Given Projects in English, when ҚАЗ is chosen, then Projects is shown in Kazakh and `<html lang>` is "kk" |
| AC-04 | US-02 | Given Russian chosen earlier, when coming back without ?lang, then the site opens in Russian (cookie `lang`) |
| AC-05 | US-03 | Given About, when read, then KBTU, Information Systems, 2nd year, Almaty, languages and the career goal are shown |
| AC-06 | US-04 | Given Projects, when the se-practice link is clicked, then the GitHub repository opens in a new tab |
| AC-07 | US-04 | Given no third project, when Projects loads, then the third card says "coming soon" with no invented content |
| AC-08 | US-05 | Given Contact, when submitting an empty name or an e-mail without "@", then submission is blocked with a translated error next to each field |
| AC-09 | US-05 | Given valid fields, when Send is clicked, then a translated confirmation shows, the form is cleared and the message is stored |
| AC-10 | US-06 | Given a 360 px phone, when any page is opened and the menu tapped, then no horizontal scroll and the menu lists all pages |
| AC-11 | US-07 | Given Privacy in any language, when read, then it says only the city is published and no tracking cookies are used |
| AC-12 | US-08 | Given one key changed in ru.json, when the Russian site reloads, then the new text shows without HTML changes |
| AC-13 | US-09 | Given /abc, when it loads, then the custom 404 page appears in the current language with a link to Home |
