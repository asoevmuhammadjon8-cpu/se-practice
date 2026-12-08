# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---


## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude (claude.ai agent session) — sub-agent, model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | My confirmed facts, my privacy decisions, the brief's constraints (three languages, InfinityFree, pages, contact rules), the required table formats |

### Prompt

```text
You are helping a university student plan a personal website for a course assignment (KBTU, "AI-Driven Software Engineering", TSIS 01). Write ONLY the planning artefacts below, in English, as Markdown tables. Do not write any code. Do not use any tools; answer directly from this prompt.

FACTS ABOUT THE STUDENT (the only facts you may use; invent nothing):
- Name: Muhammad. Student at KBTU (Kazakh-British Technical University), Information Systems, 2nd year. Lives in Almaty.
- Languages: Tajik (native), English B2, Russian B1. Does not speak Kazakh.
- Academic interests: Software Engineering, Artificial Intelligence, Programming, Information Systems, Discrete Mathematics, Mathematical Statistics, Technology and Business.
- Hobbies: gym and fitness, boxing, learning new technologies, programming and software development, business and entrepreneurship, personal and professional development.
- Career goal: become a professional software engineer and IT specialist; interested in AI, software development, business; wants to build his own technology company and useful products.
- Projects: (1) this personal portfolio website, (2) "se-practice" GitHub repository with weekly software-engineering labs. A third project card stays empty until a real project exists.
- GitHub username: asoevmuhammadjon8-cpu. No LinkedIn. No photo of himself.
- Privacy decisions already made by the student: publish city (Almaty) only; OMIT hometown, previous school name, personal e-mail address, phone, home address, student ID, grades, documents, photo.

CONSTRAINTS FROM THE ASSIGNMENT:
- Site in three languages: Tajik (tg, his mother tongue, replacing Kazakh as the brief allows), Russian (ru), English (en). Navigation, buttons, validation messages and page metadata translated. A language switch on every page that keeps the visitor on the same page. Correct lang attribute and UTF-8.
- Works on desktop and mobile. Hosted free on an InfinityFree subdomain over HTTPS. No paid services. Static HTML/CSS/vanilla JavaScript, texts kept in lang/tg.json, ru.json, en.json.
- Pages: Home, About, Projects, Contact, Privacy, plus a 404 page. Contact via a validated form and a GitHub link; no phone or address.
- Must present: education and major, interests, learning portfolio/academic interests, hobbies, projects, future plans, a contact method and a short privacy statement. Truthful only.
- Authentication: none.

PRODUCE EXACTLY THESE SECTIONS:
1. Baseline: a two-column table with rows Target audience, User goals, Scope, Constraints, Risks, Exclusions.
2. At least 8 functional requirements FR-01..FR-NN (table: ID | Functional requirement). Each testable.
3. At least 7 non-functional requirements NFR-01..NFR-NN (table: ID | Quality | Requirement (measurable)), covering all seven qualities: responsiveness, usability, accessibility, privacy, security, performance, maintainability. Each with a number or a checkable threshold (e.g. Lighthouse score, max page weight, breakpoints, WCAG contrast).
4. At least 7 user stories US-01.. (table: ID | As a ... I want ... so that ...). One of them is the course teacher checking the site.
5. Acceptance criteria AC-01.. in Given/When/Then, at least one per story (table: ID | Story | Given | When | Then).
6. A prioritized backlog (table: Item | Stories / requirements | Priority (must/should/could) | Iteration (1 or 2)) with 8-10 items across two iterations.
Keep every cell to one or two sentences.
```

### Response

```text
## TSIS 01: Planning artefacts for Muhammad's personal website

### 1. Baseline

| Aspect | Description |
|---|---|
| Target audience | The course teacher who grades the work, classmates at KBTU, and future employers or collaborators in IT. They may read Tajik, Russian or English. |
| User goals | Visitors want to learn quickly who Muhammad is, what he studies, what he is interested in and what he has built. They also want a safe way to contact him. |
| Scope | A static three-language site (tg, ru, en) with Home, About, Projects, Contact, Privacy and 404 pages, a language switch and a validated contact form. It is hosted free on an InfinityFree subdomain over HTTPS. |
| Constraints | Only static HTML/CSS/vanilla JavaScript, with texts in lang/tg.json, ru.json and en.json. No paid services, no authentication, no framework or backend. Only true facts that the student has approved. |
| Risks | Tajik translations may be wrong because tools support Tajik poorly. A static host cannot send form messages without a backend, and the free host may add ads, limit bandwidth or have downtime. |
| Exclusions | No photo, hometown, previous school, personal e-mail, phone, home address, student ID, grades or documents. No LinkedIn, no Kazakh version, no login, no CMS, no analytics or tracking cookies. |

### 2. Functional requirements

| ID | Functional requirement |
|---|---|
| FR-01 | The site has six pages: Home, About, Projects, Contact, Privacy and 404. All of them can be reached from the main navigation except 404. |
| FR-02 | Every page has a tg / ru / en language switch. Choosing a language reloads the same page in that language. |
| FR-03 | The chosen language is saved in localStorage and used again on the next visit. The default is en if nothing is saved. |
| FR-04 | All interface text (navigation, buttons, headings, form labels, validation messages, title and meta description) is loaded from the matching lang/*.json file. No interface string is hard-coded in HTML. |
| FR-05 | When the language changes, the `<html lang>` attribute is set to tg, ru or en, and every page declares `<meta charset="UTF-8">`. |
| FR-06 | The About page shows education (KBTU, Information Systems, 2nd year), city (Almaty), languages, academic interests, hobbies and future plans. |
| FR-07 | The Projects page shows three cards: the portfolio website, the se-practice repository (linked to GitHub) and an empty "coming soon" card. |
| FR-08 | The Contact page has a form with name, e-mail and message fields, plus a link to github.com/asoevmuhammadjon8-cpu. It shows no phone number or address. |
| FR-09 | The form checks for required fields, a valid e-mail format and a message length of 10–1000 characters before submitting. It shows translated inline errors and blocks invalid submission. |
| FR-10 | A valid submission shows a translated confirmation message and clears the form. |
| FR-11 | The Privacy page says what data the site shows, what it does not collect, and how form input is handled. |
| FR-12 | Any unknown URL shows the custom 404 page with links back to Home and the language switch. |

### 3. Non-functional requirements

| ID | Quality | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | Layout works without horizontal scrolling at widths of 320, 768, 1024 and 1440 px. The navigation collapses into a menu below 768 px. |
| NFR-02 | Usability | Any page is at most 2 clicks from any other page. A first-time tester finds the contact form and the language switch within 10 seconds each. |
| NFR-03 | Accessibility | Lighthouse Accessibility score is at least 90 on every page. Text contrast is at least 4.5:1 (WCAG 2.1 AA), every form field has a label, and every interactive element can be reached and used by keyboard. |
| NFR-04 | Privacy | A manual check of all three language versions finds 0 occurrences of the excluded data (photo, hometown, school, e-mail, phone, address, student ID, grades). The site sets no tracking cookies and uses no third-party trackers. |
| NFR-05 | Security | All pages are served over HTTPS, and HTTP redirects to HTTPS. Form input is shown only through textContent (never innerHTML), and external links use rel="noopener noreferrer". |
| NFR-06 | Performance | Each page weighs at most 500 KB in total. Lighthouse Performance is at least 85 on mobile, and Largest Contentful Paint is 2.5 s or less. |
| NFR-07 | Maintainability | Changing a text takes an edit to exactly one JSON file. All three JSON files have the same set of keys (0 missing keys), HTML passes the W3C validator with 0 errors, and the code is versioned in Git. |

### 4. User stories

| ID | As a ... I want ... so that ... |
|---|---|
| US-01 | As a course teacher, I want to open the HTTPS site and check every required section in all three languages, so that I can grade TSIS 01 against the brief. |
| US-02 | As a Tajik-speaking visitor, I want to switch the site to Tajik on any page and stay on that page, so that I can read it in my mother tongue. |
| US-03 | As a potential employer, I want to read Muhammad's education, interests and career goal, so that I can judge whether he fits an IT role. |
| US-04 | As a classmate, I want to see his projects with a link to the se-practice repository, so that I can look at his lab work. |
| US-05 | As a visitor, I want to send a message through a form that tells me what I filled in wrong, so that I can contact Muhammad without his phone or e-mail being public. |
| US-06 | As a mobile visitor, I want the site to be readable and easy to navigate on my phone, so that I do not have to zoom or scroll sideways. |
| US-07 | As a privacy-aware visitor, I want to read a short privacy statement, so that I know what data the site shows and handles. |
| US-08 | As Muhammad (the site owner), I want all texts kept in three JSON files, so that I can update content without editing HTML. |
| US-09 | As a visitor who types a wrong URL, I want a clear 404 page, so that I can get back to the site. |

### 5. Acceptance criteria

| ID | Story | Given | When | Then |
|---|---|---|---|---|
| AC-01 | US-01 | The teacher has the site URL. | They open it over HTTP. | They are redirected to HTTPS and the Home page loads without certificate warnings. |
| AC-02 | US-01 | The teacher is on the site in any language. | They visit About, Projects, Contact and Privacy. | They find education/major, interests, academic interests, hobbies, projects, future plans, a contact method and a privacy statement. |
| AC-03 | US-02 | A visitor is on the Projects page in English. | They choose "TG" in the language switch. | The Projects page is shown in Tajik and `<html lang>` is "tg". |
| AC-04 | US-02 | A visitor chose Russian earlier. | They come back to the site later. | The site opens in Russian. |
| AC-05 | US-03 | An employer opens the About page. | They read the page. | They see KBTU, Information Systems, 2nd year, Almaty, languages and the goal of becoming a software engineer and founding a tech company. |
| AC-06 | US-04 | A classmate opens the Projects page. | They click the se-practice card link. | The GitHub repository of asoevmuhammadjon8-cpu opens in a new tab. |
| AC-07 | US-04 | No third project exists yet. | The Projects page loads. | The third card shows a translated "coming soon" text and no invented content. |
| AC-08 | US-05 | A visitor is on the Contact page. | They submit with an empty name or an e-mail without "@". | Submission is blocked and a translated error appears next to each invalid field. |
| AC-09 | US-05 | All fields are valid. | The visitor clicks Send. | A translated confirmation message appears and the form is cleared. |
| AC-10 | US-06 | A visitor uses a 360 px wide phone. | They open any page and tap the menu. | There is no horizontal scroll and the menu opens with links to all pages. |
| AC-11 | US-07 | A visitor opens the Privacy page in any language. | They read it. | It says that only the city is published and that no tracking cookies are used. |
| AC-12 | US-08 | Muhammad changes one key in ru.json. | He reloads the Russian site. | The new text shows on the site without any HTML change. |
| AC-13 | US-09 | A visitor enters /abc on the site. | The page loads. | The custom 404 page appears in the current language with a link to Home. |

### 6. Prioritized backlog

| Item | Stories / requirements | Priority | Iteration |
|---|---|---|---|
| Page skeleton and navigation for all six pages | US-01, US-09; FR-01, FR-12 | must | 1 |
| i18n engine with tg/ru/en JSON files, language switch and lang attribute | US-02, US-08; FR-02–FR-05; NFR-07 | must | 1 |
| About page content (education, interests, hobbies, future plans) | US-01, US-03; FR-06 | must | 1 |
| Projects page with three cards and the GitHub link | US-04; FR-07 | must | 1 |
| Responsive layout and mobile menu | US-06; NFR-01, NFR-02 | must | 1 |
| Contact form with translated validation and confirmation | US-05; FR-08–FR-10; NFR-05 | must | 2 |
| Privacy page and privacy audit of all languages | US-07; FR-11; NFR-04 | must | 2 |
| Deploy to InfinityFree with HTTPS and HTTP redirect | US-01; NFR-05 | must | 2 |
| Accessibility and performance pass (Lighthouse, contrast, keyboard) | US-01, US-06; NFR-03, NFR-06 | should | 2 |
| Saved language preference in localStorage | US-02; FR-03 | could | 2 |

**One risk to decide early:** a static site cannot deliver contact-form messages without a backend. So FR-10 only shows a confirmation, and nothing is actually sent to Muhammad. Before iteration 2 he should either accept this and say so on the Privacy page, or pick a free form-delivery option that fits the brief.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Kept: the baseline, 12 FR, 7 NFR covering all seven qualities with measurable thresholds, 9 stories, 13 Given/When/Then criteria and the backlog; they match my facts and invent nothing. Changed before committing (report §2): the draft assumed a purely static site, but its own closing risk showed that a static form sends nothing. InfinityFree runs PHP, so the stack became HTML/CSS/JS with small PHP templates; FR-03 uses a cookie (the server can read it) instead of localStorage; FR-09 adds server-side validation; FR-10 stores the message in a file blocked by .htaccess; NFR-05 uses htmlspecialchars instead of textContent. Verified by reading every row against my facts and running python tests/check_tsis.py (L2, L3 PASS).

---


## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude (claude.ai agent session) — sub-agent, model Claude Opus 5.5 (claude-opus-5-5), with a shell and file tools |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Facts and privacy decisions; FR-01..FR-12 and NFR-01..NFR-07 from report §2; the approved design tokens and layout from the Design canvas; target folder, allowed commands and the hosting (InfinityFree, PHP) |

### Prompt

```text
Build the first version of a personal website. Write all files into the folder /home/claude/work/first-output/site/ (create it). Do not touch any other folder, do not use git, do not install anything. When you finish, run `php -l` on every PHP file and `python3 -m json.tool` on every JSON file, then reply with a short list of the files you created and anything you could not do.

WHO: Muhammad, 2nd-year Information Systems student at KBTU (Kazakh-British Technical University), Almaty. Use ONLY these facts; invent nothing (no awards, jobs, grades, extra projects).
- Languages: Tajik (native), English B2, Russian B1.
- Academic interests: Software Engineering, Artificial Intelligence, Programming, Information Systems, Discrete Mathematics, Mathematical Statistics, Technology and Business.
- Hobbies: gym and fitness, boxing, learning new technologies, programming and software development, business and entrepreneurship, personal and professional development.
- Goal: become a professional software engineer and IT specialist; interested in AI, software development and business; wants to build his own technology company and useful products one day.
- Projects: (1) this personal portfolio website (trilingual, built through a documented AI-assisted engineering process for the KBTU course AI-Driven Software Engineering); (2) se-practice, his GitHub repository of weekly software-engineering labs, https://github.com/asoevmuhammadjon8-cpu/se-practice ; (3) an empty card: "coming soon".
- GitHub: https://github.com/asoevmuhammadjon8-cpu . No LinkedIn. No photo. NEVER publish: hometown, school name, e-mail, phone, address, student ID, grades.

REQUIREMENTS (from the report; IDs must stay):
FR-01 six pages: index.php (Home), about.php, projects.php, contact.php, privacy.php, 404.php; all but 404 in the main navigation.
FR-02 a tg / ru / en switch on every page that reloads the SAME page in that language (links to the current page with ?lang=xx, keeping no other parameters).
FR-03 remember the language in a cookie "lang" (1 year, path /, SameSite=Lax, HttpOnly); default en.
FR-04 every interface string (navigation, buttons, headings, labels, validation messages, confirmation, <title>, meta description, aria-labels) comes from lang/tg.json, lang/ru.json, lang/en.json; no hard-coded visible text in the PHP templates. Same keys in all three files.
FR-05 <html lang="tg|ru|en"> for the language shown; <meta charset="utf-8">.
FR-06 About: KBTU, Information Systems, 2nd year, Almaty, languages with levels, academic interests, hobbies, future plans.
FR-07 Projects: the three cards above; external links target=_blank rel="noopener noreferrer".
FR-08 Contact: form (name, email, message) + GitHub link; no phone or address.
FR-09 validation in the browser (JS, translated messages taken from the page, not hard-coded in JS) AND on the server (PHP): name required 2-80 chars, valid e-mail (filter_var), message 10-1000 chars; inline translated errors next to each field; aria-invalid and aria-describedby. Keep a hidden honeypot field "website" (if filled, pretend success, store nothing). Add a CSRF token in the PHP session.
FR-10 on valid POST: append one JSON line {time, lang, name, email, message} to data/messages.log (create data/.htaccess with "Require all denied" and "Deny from all"), then redirect (POST-redirect-GET) to contact.php?sent=1 showing a translated confirmation. If writing fails, show a translated error instead of crashing.
FR-11 Privacy page: what is shown (first name, city, university, interests, GitHub), what is not collected (no tracking, no analytics; only the cookie "lang" for the language and the PHP session cookie for the form), how messages are kept and that they are used only to reply.
FR-12 root .htaccess: ErrorDocument 404 /404.php; force HTTPS with a 301 (RewriteCond %{HTTPS} off plus X-Forwarded-Proto check for proxies); Options -Indexes; basic security headers (X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options SAMEORIGIN). 404.php sends http_response_code(404).
NFR-01 responsive, no horizontal scroll at 320/768/1024/1440 px; below 768 px the nav collapses into a menu button (aria-expanded, aria-controls) toggled by JS; without JS the links must still be reachable.
NFR-03 WCAG AA: contrast >= 4.5:1, labels for every field, visible focus outlines, a "skip to content" link, aria-current="page" on the active link, landmark elements (header, nav, main, footer).
NFR-05 escape every output with htmlspecialchars; never echo raw input.
NFR-06 light: no frameworks, no images except inline SVG; fonts from Google Fonts with display=swap; total page < 500 KB.
NFR-07 maintainable: includes/i18n.php (functions current_lang(), t($key) with en fallback, lang_url($lang)), includes/header.php, includes/footer.php, includes/contact_store.php; assets/css/style.css (CSS custom properties for colours); assets/js/main.js; README.md (what, how to run: php -S localhost:8000, how to deploy to InfinityFree htdocs via FTP/File Manager, licences) and AGENTS.md (scope, commands, conventions, acceptance criteria AC-01..AC-13 summary).

DESIGN (approved mockup): dark "night ink" theme. Colours: background #0E131C, surface #161D2A, border #263044, stronger border #3A4660, text #E8ECF2, secondary text #B4BECD, muted #9AA6B8, accent apricot #F4A259 (text on accent #1A1206), status mint #7FD1B9, error #F09A86. Fonts: Unbounded 500/700 (headings), Onest 400/500/600 (body), JetBrains Mono 400/500 (small labels like "01 / study"). Logo text "muhammad." with the dot in apricot. Header: logo left, nav centre, language pill right (labels ТОҶ / РУС / ENG, active one filled apricot). Home: small mono greeting "// Салом · Привет · Hello", big H1 "I'm Muhammad — an Information Systems student at KBTU, on my way to software engineering." (translated) with KBTU in apricot, an intro line, two buttons (projects filled apricot, contact outlined), and a profile card on the right: a square apricot tile with a big "M" (no photo) and a definition list (studying / city / languages / now: building this site, with a mint dot). Under the hero a thin band with a repeating diamond ornament (inline SVG pattern, decorative, aria-hidden). Then sections numbered "01 / study", "02 / projects", "03 / outside class", "04 / next", each with a short teaser on Home and a link to the full page. Cards: rounded 16px, 1px border. Chips for interests and hobbies. Future plans card filled apricot. Footer: © 2026 Muhammad, Privacy, Source (GitHub link), language links.

TRANSLATIONS: Tajik must use correct Tajik Cyrillic letters (ғ ӣ қ ӯ ҳ ҷ), natural wording, not word-for-word. Russian natural and neutral. English plain. Name: Muhammad / Муҳаммад (tg) / Мухаммад (ru). KBTU stays "KBTU" in tg and en, "КБТУ" in ru. Language level labels: B2, B1 kept as is.
```

### Response

```text
I built the first version of the site in /home/claude/work/first-output/site/ (18 files). `php -l` passes on all 10 PHP files and `python3 -m json.tool` passes on all 3 JSON files. Nothing outside that folder was touched, no git was used and nothing was installed.

**Files created**
- Pages: `index.php`, `about.php`, `projects.php`, `contact.php`, `privacy.php`, `404.php`
- `includes/i18n.php`: `current_lang()`, `t()` (falls back to English), `lang_url()`, plus `e()`/`te()` for escaping and the two GitHub URL constants
- `includes/header.php`, `includes/footer.php`
- `includes/contact_store.php`: session, CSRF, validation, honeypot, saving to `data/messages.log`, redirect after sending
- `lang/tg.json`, `lang/ru.json`, `lang/en.json`: 158 keys, identical in all three files
- `assets/css/style.css` (colours as CSS custom properties), `assets/js/main.js` (menu toggle and form validation; error messages come from `data-msg` attributes in the page)
- `.htaccess` (root) and `data/.htaccess` (`Require all denied` and `Deny from all`)
- `README.md`, `AGENTS.md`

**What I checked with a local `php -S` server**
- All 6 pages × 3 languages: correct `<html lang>` and translated `<title>`; `404.php` returns status 404.
- The `lang` cookie is set with a 1-year expiry, path `/`, HttpOnly and SameSite=Lax.
- Invalid form input shows translated inline errors with `aria-invalid="true"`.
- A wrong CSRF token shows a translated error.
- Submitted values are escaped when shown again (`<script>` came back as `&lt;script&gt;`).
- A filled honeypot gives a 303 redirect to `contact.php?sent=1` and stores nothing.
- A valid post writes one UTF-8 JSON line, redirects, and shows the translated confirmation.
- A failed write (forced) shows the translated error instead of crashing.
- I deleted the test `messages.log` afterwards; `data/` now holds only `.htaccess`.

**What I could not do or check**
- **No browser:** layout at 320/768/1024/1440 px, the mobile menu, JS validation and colour contrast were not tested in a browser. The colour pairs used for text should pass 4.5:1, but I did not measure them.
- **No Apache:** the `.htaccess` rules (HTTPS 301, ErrorDocument, headers, `Options -Indexes`) were not run on Apache. The PHP built-in server ignores them.
- **Fonts:** I believe Unbounded and Onest include the Tajik letters (Cyrillic-ext), but I did not confirm it. If not, the browser uses a system font for those letters.
- **AC-01..AC-13:** I didn't have the report's wording, so the table in `AGENTS.md` is my own summary built from the FR/NFR list. Check it against the report.
- **Code licence:** not specified, so the README says none has been chosen yet. The font licences (SIL OFL 1.1) are listed.

**Decisions to confirm**
- The footer "Source" link points to the GitHub profile (https://github.com/asoevmuhammadjon8-cpu), because the site's own repository URL wasn't given.
- The Privacy page also says fonts load from Google Fonts, so the browser connects to Google. I added this so the "no tracking" statement stays accurate.
- The site assumes it lives at the domain root, because links and `ErrorDocument` use `/` paths. That fits InfinityFree `htdocs`.
- The root `.htaccess` also blocks web access to `includes/` and `data/`. This wasn't in the requirements.
- The README warns to turn on InfinityFree's SSL before uploading, because the HTTPS redirect would otherwise show visitors a certificate warning.

**Translations to review:** Tajik "Донишгоҳи техникии Қазоқистону Бритониё" for Kazakh-British Technical University, and "Алмаато" for Almaty in Tajik ("Алматы" in Russian). A native speaker should proofread the Tajik.

[The 18 files themselves are not repeated here: the folder site/ as committed in 25d0fe9, "tsis-01: first AI output, unchanged".]
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Right: all 18 files work on php -S; every text is in lang/*.json with the same 158 keys; output is escaped with htmlspecialchars; CSRF, honeypot, POST-redirect-GET and a graceful storage error are there; it listed what it could not test. Wrong or missing: the confirmation says the message was "sent" although it is stored; the profile card lost "native" after Tajik; CSS hyphens:auto split "stu-dent" in the H1; AGENTS.md summarised AC-01..AC-13 in its own words instead of the report's; the footer "Source" link went to my profile, not to the site's code. I committed it unchanged as 25d0fe9 and fixed these in the clean-up (report §5.2). Verified by screenshots at 1440 px (en) and 390 px (tg) and by reading the en.json texts against my facts.

---


## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude (claude.ai agent session) — sub-agent, model Claude Opus 5.5 (claude-opus-5-5), with a shell, Playwright and Chrome |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | The site source in tsis-01/site, the 15 test IDs with their categories and the acceptance criteria they cover (AC-01..AC-13, NFR-04), the local php -S server, the axe-core path, the rule not to change the site |

### Prompt

```text
Write an automated end-to-end test script for a small trilingual PHP website, then run it and report the results. Do not change any file of the website itself.

WHERE: the site source is /home/claude/se-practice/tsis-01/site/ (read it first: index.php, about.php, projects.php, contact.php, privacy.php, 404.php, includes/*.php, lang/{tg,ru,en}.json, assets/js/main.js, .htaccess). A local copy is served by `php -S 127.0.0.1:8000` from that folder (already running; if not, start it in the background). Write the script to /home/claude/se-practice/tsis-01/tests/site_test.py. Use Python 3 standard library + Playwright for Python (already installed) with Chrome at /usr/bin/google-chrome (launch(executable_path=...)). Do not install anything else and do not use pytest.

INTERFACE: `python3 tests/site_test.py --base http://127.0.0.1:8000 [--only T-01,T-05] [--axe /home/claude/work/tools/node_modules/axe-core/axe.min.js]`. For every test print one line `T-NN | PASS|FAIL|SKIP | short observed result`, then a summary line, exit code 1 if any FAIL. Every test must assert something observable; print the real observed values in the FAIL message. Tests that need a server we cannot reach locally (HTTPS redirect) must work against any --base and SKIP with a reason when the base is http://127.0.0.1.

TESTS (IDs fixed; the acceptance criteria are in brackets):
T-01 navigation: from each of the five main pages, follow every link in the main navigation and check the target page's <h1> is the expected page (Home, About, Projects, Contact, Privacy), in en.
T-02 language switching [AC-03]: open /projects.php?lang=en, click the ТОҶ link in the header switch; expect the URL path still /projects.php, <html lang="tg">, and the <h1> equal to the "projects.h1" value of lang/tg.json.
T-03 language switching [AC-04]: in one browser context open /about.php?lang=ru, then open /index.php without ?lang; expect <html lang="ru"> and the Russian nav labels; also check the "lang" cookie attributes (HttpOnly, SameSite=Lax, about one year).
T-04 responsive layout [AC-10]: for widths 320, 360, 768, 1024, 1440 on all five main pages, document.documentElement.scrollWidth <= window.innerWidth; at 360 px the menu button is visible, aria-expanded toggles to "true" on click and the five page links become visible.
T-05 links [AC-06]: collect every <a href> on all pages in all three languages; every internal link returns HTTP 200 (404.php excepted); every target=_blank link has rel containing noopener and noreferrer; the se-practice link points to https://github.com/asoevmuhammadjon8-cpu/se-practice.
T-06 forms [AC-08]: on /contact.php?lang=tg submit with an empty name and the e-mail "abc"; expect no navigation, aria-invalid="true" on both fields and the Tajik error texts err.name and err.email from tg.json shown next to them. Repeat with JavaScript disabled (new context java_script_enabled=False): the server must answer with the same Tajik errors and store nothing.
T-07 forms [AC-09]: fill valid values (name "Test Reviewer", e-mail "test@example.com", a 20-character message) on /contact.php?lang=en and submit; expect a redirect to contact.php?sent=1, the en "contact.sent" text, empty fields, and exactly one new line in data/messages.log (read the file; afterwards delete the line you added, leaving the file as it was or removing it if it did not exist).
T-08 accessibility: inject axe-core (path from --axe) on all six pages in en and tg; FAIL on any violation with impact "serious" or "critical"; print the rule ids found.
T-09 browser compatibility: run the Home page and the language switch in two engines/profiles that are available here: desktop Chrome and Chrome with a mobile device descriptor (Playwright devices["Pixel 7"]); check no console errors and that the switch works in both. Print which browsers were really tested.
T-10 error handling [AC-13]: open /abc?lang=ru; expect HTTP status 404, <html lang="ru"> and a link to the Home page. (On php -S, .htaccess is ignored: request /404.php?lang=ru directly for the local run and say so in the output.)
T-11 deployed-site [AC-01]: request http://<host>/ without following redirects; expect 301/302 to https://<host>/; then load https://<host>/ and expect status 200. SKIP locally.
T-12 deployed-site: for all six pages × three languages expect status 200 (404 page: 404), the right <html lang>, <meta charset="utf-8">, a non-empty translated <title>; on the tg pages the text contains the Tajik letters ҳ ҷ ӣ ӯ қ ғ.
T-13 privacy [NFR-04, AC-11]: the visible text of every page in every language contains none of: "Vahdat", "Ваҳдат", "Вахдат", "Balami", "Баламӣ", "gmail", "@gmail", "+7", "+992", "25B"; and the privacy page in each language contains its "privacy.omitted" sentence.
T-14 maintainability [AC-12]: temporarily change the value of "about.h1" in lang/ru.json, reload /about.php?lang=ru and expect the new text; restore the file byte-for-byte afterwards (also on failure, using try/finally).
T-15 content [AC-02, AC-05, AC-07]: in en, About contains KBTU, Information Systems, 2nd year, Almaty, Tajik, B2, B1, every academic interest and hobby from en.json and both plan sentences; Projects shows three cards and the third card text equals "projects.p3.text".

Keep the script readable: one function per test, a small helper for loading the JSON dictionaries, no clever metaprogramming. When done, run it with --base http://127.0.0.1:8000 and the --axe path above, paste the complete output into your reply, and list every FAIL with your diagnosis of the cause (do not fix the site).
```

### Response

```text
[Pasted unedited, except that the response's own inner code fence is shown as ~~~ so that it does not close this block.]

I wrote the test script and ran it against the local server: 11 PASS, 3 FAIL (T-06, T-08, T-12), 1 SKIP (T-11, the HTTPS redirect). Exit code is 1. No website file was changed: the MD5 of every `lang/*.json` file was the same before and after the run, and `site/data/` again holds only `.htaccess`.

**Script:** `/home/claude/se-practice/tsis-01/tests/site_test.py`. It uses only the standard library plus Playwright, launches Chrome from `/usr/bin/google-chrome`, and follows the interface you specified (`--base`, `--only`, `--axe`). Each test is one function, and `load_dict()` loads the JSON dictionaries.
- **Local-only tests:** T-07 and T-14 SKIP when `--base` is not local, because they write to files in the local site folder. T-11 SKIPs when the base is local. T-06 still runs against a remote base but cannot check that nothing was stored.
- **Cleanup:** T-14 restores `ru.json` byte-for-byte inside try/finally. T-07 puts `messages.log` back exactly as it was, or deletes it if it did not exist before.
- **Two choices of mine:** T-01 compares each target page's `<h1>` with that page's h1 text from `en.json`. The Home h1 is a sentence ("I'm Muhammad — …"), not the word "Home". T-04 runs the scroll-width check on the Tajik pages, because Tajik has the longest words.

**Complete output** of `python3 tests/site_test.py --base http://127.0.0.1:8000 --axe /home/claude/work/tools/node_modules/axe-core/axe.min.js` (about 61 seconds):
~~~
T-01 | PASS | 25 nav links followed from 5 pages, every h1 as expected
T-02 | PASS | path=/projects.php, html lang=tg, h1='Лоиҳаҳо' (expected 'Лоиҳаҳо')
T-03 | PASS | html lang=ru, nav=['Главная', 'Обо мне', 'Проекты', 'Контакты', 'Конфиденциальность'], cookie lang=ru HttpOnly=True SameSite=Lax lifetime=365.0 days
T-04 | PASS | 25 page/width combinations without horizontal scroll; 360px menu: button visible=True, aria-expanded false->true, links hidden before=5, visible after=5
T-05 | PASS | 30 distinct anchors; 21 internal URLs all HTTP 200; 3 target=_blank links with noopener noreferrer; se-practice -> https://github.com/asoevmuhammadjon8-cpu/se-practice
T-06 | FAIL | JS on: name: aria-invalid=false error='' (expected 'Номатонро ворид кунед (аз 2 то 80 аломат).')
T-07 | PASS | redirected to /contact.php?sent=1, en confirmation shown, fields empty, 1 line added to messages.log (removed again)
T-08 | FAIL | serious/critical: label-content-name-mismatch(serious) on /index.php?lang=en /index.php?lang=tg /about.php?lang=en /about.php?lang=tg /projects.php?lang=en /projects.php?lang=tg /contact.php?lang=en /contact.php?lang=tg /privacy.php?lang=en /privacy.php?lang=tg /404.php?lang=en /404.php?lang=tg
T-09 | PASS | Home loads and ТОҶ switch works, no console errors [tested: desktop Chrome 158.0.8127.107 + Chrome 158.0.8127.107 with Pixel 7 descriptor; Firefox/WebKit not available here]
T-10 | PASS | /404.php?lang=ru: HTTP 404, html lang=ru, home links in main=1 (php -S ignores .htaccess, so /404.php?lang=ru was requested instead of /abc?lang=ru)
T-11 | SKIP | needs the deployed host with HTTPS; local base http://127.0.0.1:8000
T-12 | FAIL | /projects.php?lang=tg: Tajik letters missing ӯ ғ; /contact.php?lang=tg: Tajik letters missing ӯ; /404.php?lang=tg: Tajik letters missing ғ
T-13 | PASS | 18 pages: none of the 10 forbidden strings; privacy.omitted present in tg, ru, en
T-14 | PASS | h1 after edit='Обо мне (тест T-14)' (expected 'Обо мне (тест T-14)', was 'Обо мне'); ru.json restored byte-for-byte=True
T-15 | PASS | About has all 22 required items; Projects has 3 cards, card 3 = 'The next project will appear here.'
SUMMARY | 15 tests: 11 PASS, 3 FAIL, 1 SKIP | base http://127.0.0.1:8000
~~~

**Diagnosis of each FAIL**

1. **T-06, JavaScript on: the first click on the submit button is lost. This is a real site bug.**
   - **What happens:** when the mouse is pressed on the button, the e-mail field loses focus. Its handler in `main.js` writes the error into `#email-error`.
   - **Why the click is lost:** `style.css` line 378 (`.field-error:empty { display: none; }`) makes that empty `<p>` take no space. When the error text appears, the button moves down 28.6 px (y 759.1 → 787.8, measured). So the mouse-up lands outside the button and no click or submit happens. Only the e-mail field gets its error; the name field stays `aria-invalid=false` with no message.
   - **Confirmed separately:** if the e-mail field is blurred before clicking, or the form is submitted with Enter, the name error and `aria-invalid=true` appear correctly. The submit validation itself works; the layout shift swallows the click, and a real mouse user would hit the same thing.
   - **Possible fix:** keep space reserved for the error line, e.g. a `min-height` and no `display: none` on the empty state.
   - The JavaScript-off half of T-06 passed: the server showed the same Tajik errors and `messages.log` did not change.

2. **T-08: one serious accessibility violation, `label-content-name-mismatch` (WCAG 2.5.3 "Label in Name"), on all 12 page/language runs.** axe-core is version 4.14.1.
   - **Where:** the three header language-switch links in `includes/header.php`. Their `aria-label` is the full language name, which does not contain the visible short label:
     `<a href="/index.php?lang=tg" ... aria-label="Тоҷикӣ">ТОҶ</a>` (and the same for "Русский" / РУС and "English" / ENG).
   - **Effect:** a voice-control user saying "click ТОҶ" will not match the link.
   - **Possible fix:** drop the `aria-label` and add a visually hidden full name next to the short label, or make the accessible name start with the visible text.
   - axe reported no moderate or minor violations.

3. **T-12: some Tajik letters are missing on single pages. There is no encoding or translation defect.**
   - **What failed:** I read "contains the Tajik letters ҳ ҷ ӣ ӯ қ ғ" strictly, as all six on every Tajik page. Three pages fail: Projects lacks ӯ and ғ, Contact lacks ӯ, 404 lacks ғ.
   - **Why:** the Tajik text of those short pages simply contains no word with these letters. `tg.json` uses all six letters (ӯ in 17 strings, ғ in 7, қ in 16), and they render correctly elsewhere.
   - **What passed:** status, `<html lang>`, `utf-8` charset and the translated `<title>` were correct on all 18 page/language combinations.
   - **Decision for you:** if the criterion is meant across all Tajik pages together, the check in `t12_pages_all_languages` should be relaxed to the union of the pages' text, and T-12 would then pass.

**Other points**
- T-09 could only test Chrome: desktop, and Chrome with the Pixel 7 descriptor. No Firefox or WebKit is installed here, and the output says so.
- T-10 locally requests `/404.php?lang=ru` instead of `/abc?lang=ru`, because php -S ignores `.htaccess`; the output says so. The real `/abc` 404 path and T-11 still need to be run against the deployed host.

Nothing in this report came from memory.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Used: tests/site_test.py as written (committed 402cf36); I re-ran it myself and got the same 11 PASS / 3 FAIL / 1 SKIP. The diagnoses were right and specific: T-06 found a real bug (the error line appearing on blur moves the Send button 28.6 px, so the first click is lost), T-08 a real WCAG 2.5.3 violation in the language switch. Not accepted as a site defect: T-12 read "contains the Tajik letters" too strictly (every page must hold all six); short pages simply have no word with ғ or ӯ, so the check is relaxed to all Tajik pages together. Limits it stated honestly: only Chrome is available, T-10 and T-11 need the deployed host.

---


## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Claude (claude.ai agent session) — sub-agent, model Claude Opus 5.5 (claude-opus-5-5), with a shell, Playwright and Chrome |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | The failing T-06 output and steps to reproduce, the test author's suspected cause, the W3C validator error with its line, the files involved, the commands to re-run |

### Prompt

```text
Debug and fix two defects in a small PHP website. Site source: /home/claude/se-practice/tsis-01/site/ (served locally by `php -S 127.0.0.1:8000` from that folder). Tests: /home/claude/se-practice/tsis-01/tests/site_test.py. Change only the files needed, keep every text in lang/*.json, do not use git.

DEFECT 1 — test T-06 fails (contact form, JavaScript on):
Observed output: `T-06 | FAIL | JS on: name: aria-invalid=false error='' (expected 'Номатонро ворид кунед (аз 2 то 80 аломат).')`
Reproduce: open /contact.php?lang=tg, leave the name empty, type "abc" in the e-mail field, then click the Send button with the mouse. Expected: no submission, both fields aria-invalid="true" with their Tajik errors. Observed: only the e-mail error appears and the click does nothing. The test author's diagnosis: the e-mail field's blur handler in assets/js/main.js writes its error into the empty <p class="field-error">, which was `display:none` while empty (assets/css/style.css, `.field-error:empty`), so the button moves down 28.6 px between mouse-down and mouse-up and the click is lost. Confirm or refute this diagnosis yourself with Playwright (Chrome at /usr/bin/google-chrome), find the root cause, and fix it so that the first click always submits/validates, without a layout jump that could move the button. Keep the errors accessible (aria-describedby, aria-invalid, and an aria-live region or equivalent so screen readers hear them).

DEFECT 2 — the W3C Nu HTML validator (html5validator 0.4, vnu) reports on all 18 rendered pages:
`Error: Bad value  for attribute "href" on element "link": Illegal character in scheme data: space is not allowed.` at line 14 (the favicon <link rel="icon" href="data:image/svg+xml,..."> in includes/header.php). Fix it so the validator reports 0 errors; the favicon must still show.

After fixing: run `python3 /home/claude/se-practice/tsis-01/tests/site_test.py --base http://127.0.0.1:8000 --only T-06,T-07,T-09 --axe /home/claude/work/tools/node_modules/axe-core/axe.min.js` and paste its output; render the 18 pages (6 pages × ?lang=tg/ru/en) with curl into a new empty temporary folder and run `html5validator --root <that folder> --format text` and paste its result. Reply with: the root cause of each defect, the exact diff of every file you changed, and the two outputs.
```

### Response

```text
[Pasted unedited, except that the response's own inner code fences are shown as ~~~ so that they do not close this block.]

I fixed both defects. Your three tests pass, and html5validator finds 0 errors on all 18 pages. One catch: in this sandbox it only reports that with `--ignore "Picked up"`. Without that flag it exits 1 because of a Java startup line, not a page error (details below). I changed four files under /home/claude/se-practice/tsis-01/site/, added no new text, didn't touch lang/*.json (all three still parse), and used no git.

## Defect 1 (T-06): root cause
The test author's diagnosis is right. I logged the mouse events with Playwright on the original code:
~~~
mousedown target=BUTTON       btnTop=480.1
focusout  target=email        btnTop=508.8   <- blur handler shows the e-mail error
mouseup   target=contact-form btnTop=508.8
click     target=contact-form                 (no submit)
~~~
- **Why the click is lost:** the e-mail field's blur happens between mouse-down and mouse-up. Its handler writes the error into a `<p class="field-error">` that had been `display:none` (`.field-error:empty`). That pushes the Send button down 28.7 px. Mouse-up then lands on the form, not the button. Chrome sends the `click` to the element containing both (the form), so the button never submits and the submit check that marks the name field never runs.
- **The real cause:** the form's layout changes while the button is held down. Two things cause it: an empty error line takes no space, and the blur check runs in the middle of the press.

**Fix, in two parts:**
- **CSS:** an error line now always takes one line of space, even when empty, so showing a message doesn't move anything.
- **JS:** a blur check that happens while a mouse or finger is held down waits until the press ends (after its click has run). This covers long messages that wrap to two lines on narrow screens. Blur checks from the keyboard (Tab) still run straight away.
- **Accessibility:** `aria-describedby` and `aria-invalid` are unchanged. The submit failure still uses the `role="alert"` summary and moves focus to the first bad field. Each error line now also has `aria-live="polite"`, so screen readers announce errors shown on blur.

After the fix the button stays at 480.0 from mouse-down to mouse-up, and both mouse-up and click land on the BUTTON. At 320 px and 1280 px wide there is no POST, both fields get `aria-invalid="true"`, and focus moves to #name.

## Defect 2 (validator): root cause
The favicon's `data:` URL had literal spaces inside the SVG (`<svg xmlns=…`, `viewBox='0 0 32 32'`, the path data). Spaces aren't allowed in a URL. I replaced every space with `%20` and nothing else, so the image is the same. I checked it in Chrome: the new href loads as an image (150×150).

As a check, I put the old href back into one rendered page in a separate temp folder. The validator still reports `Error: Bad value … space is not allowed … line 14`, so it really detects this problem.

## Diffs
~~~diff
--- a/site/assets/js/main.js
+++ b/site/assets/js/main.js
@@ -66,9 +66,34 @@
         var fields = Array.prototype.slice.call(form.querySelectorAll('[data-msg]'));
         var status = document.getElementById('form-status');

+        // A blur caused by pressing the mouse/finger on another control (e.g. Send)
+        // happens between pointerdown and pointerup. Changing the layout then would
+        // move that control away from the pointer, and the click would be lost.
+        // So blur checks wait until the press is over (after its click has run).
+        var pointerHeld = false;
+        var pendingBlur = [];
+        function flushBlurChecks() {
+            var queue = pendingBlur;
+            pendingBlur = [];
+            queue.forEach(function (field) {
+                if (field.value.trim() !== '') { showFieldState(field, isValid(field)); }
+            });
+        }
+        document.addEventListener('pointerdown', function () { pointerHeld = true; }, true);
+        ['pointerup', 'pointercancel'].forEach(function (type) {
+            document.addEventListener(type, function () {
+                pointerHeld = false;
+                setTimeout(flushBlurChecks, 0); // runs after this press's click/submit
+            }, true);
+        });
+
         fields.forEach(function (field) {
             // Re-check on blur, and live once a field has been marked invalid.
             field.addEventListener('blur', function () {
+                if (pointerHeld) {
+                    if (pendingBlur.indexOf(field) === -1) { pendingBlur.push(field); }
+                    return;
+                }
                 if (field.value.trim() !== '') { showFieldState(field, isValid(field)); }
             });
             field.addEventListener('input', function () {
--- a/site/assets/css/style.css
+++ b/site/assets/css/style.css
@@ -374,8 +374,9 @@
 .field input:focus-visible,
 .field textarea:focus-visible { border-color: var(--accent); }
 .field [aria-invalid="true"] { border-color: var(--error); }
-.field-error { margin: 0; min-height: 0; font-size: .9rem; color: var(--error) !important; }
-.field-error:empty { display: none; }
+/* FR-09: the error line always keeps its space (one line, even when empty), so
+   showing a message never moves the fields or the Send button below it. */
+.field-error { margin: 0; min-height: 1.6em; font-size: .9rem; color: var(--error) !important; }
 .contact-form .btn { justify-self: start; }

 .notice {
--- a/site/contact.php
+++ b/site/contact.php
@@ -73,7 +73,7 @@
                                     aria-describedby="<?= e($errId) ?>" aria-invalid="<?= $hasError ? 'true' : 'false' ?>"
                                     data-msg="<?= te('err.' . $name) ?>">
                         <?php endif; ?>
-                        <p class="field-error" id="<?= e($errId) ?>"><?= $hasError ? te($errors[$name]) : '' ?></p>
+                        <p class="field-error" id="<?= e($errId) ?>" aria-live="polite"><?= $hasError ? te($errors[$name]) : '' ?></p>
                     </div>
                 <?php endforeach; ?>

--- a/site/includes/header.php
+++ b/site/includes/header.php
@@ -38,7 +38,7 @@
     <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
     <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;family=Onest:wght@400;500;600&amp;family=Unbounded:wght@500;700&amp;display=swap">
     <link rel="stylesheet" href="/assets/css/style.css">
-    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23F4A259'/%3E%3Cpath d='M8 23V9h3l5 7 5-7h3v14h-3v-9l-5 7-5-7v9z' fill='%231A1206'/%3E%3C/svg%3E">
+    <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3E%3Crect%20width='32'%20height='32'%20rx='8'%20fill='%23F4A259'/%3E%3Cpath%20d='M8%2023V9h3l5%207%205-7h3v14h-3v-9l-5%207-5-7v9z'%20fill='%231A1206'/%3E%3C/svg%3E">
     <script>document.documentElement.classList.add('js');</script>
     <script src="/assets/js/main.js" defer></script>
 </head>
~~~

## Output 1: site_test.py --only T-06,T-07,T-09
~~~
T-06 | PASS | JS on: no navigation; JS off: server answered; both show aria-invalid=true and tg err.name/err.email; messages.log unchanged
T-07 | PASS | redirected to /contact.php?sent=1, en confirmation shown, fields empty, 1 line added to messages.log (removed again)
T-09 | PASS | Home loads and ТОҶ switch works, no console errors [tested: desktop Chrome 158.0.8127.107 + Chrome 158.0.8127.107 with Pixel 7 descriptor; Firefox/WebKit not available here]
SUMMARY | 3 tests: 3 PASS, 0 FAIL, 0 SKIP | base http://127.0.0.1:8000
~~~

## Output 2: html5validator 0.4.2 on the 18 pages
I rendered 6 pages × tg/ru/en with curl into a new empty folder, `/tmp/vnu-pages.9ccX` (18 .html files).

Run exactly as you wrote it, `html5validator --root /tmp/vnu-pages.9ccX --format text` prints one line and exits 1:
~~~
Picked up JAVA_TOOL_OPTIONS: -Djavax.net.ssl.trustStore=/etc/ssl/certs/java/cacerts ... (this sandbox's proxy settings)
exit=1
~~~
That line is not a page error. Java prints it on stderr because this sandbox sets `JAVA_TOOL_OPTIONS` for its proxy, and html5validator counts every stderr line as an error. Ignoring only that line with the tool's own option gives:
~~~
$ html5validator --root /tmp/vnu-pages.9ccX --format text --ignore "Picked up" --log INFO
INFO:html5validator.cli:Number of files: 18
INFO:html5validator.validator:All good.
exit=0
~~~
Running vnu.jar directly on the 18 files also gives exit 0 with no errors. It does print warnings, which html5validator hides by default: "Possible misuse of aria-label" at two spots per page (lines 42 and 66/124/132). I didn't change those, since they are warnings and outside this task.

## Notes
- I started the PHP server (`php -S 127.0.0.1:8000` from site/) for this work and left it running.
- The originals of the four changed files are in /tmp/orig/, and my debug scripts are in /tmp/dbg/.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Accepted after checking: the event log (mousedown on BUTTON, mouseup on the form after a 28.7 px jump) proves the root cause, and I re-ran T-06, T-07 and T-09 myself: PASS. Accepted the favicon fix (spaces encoded as %20); I re-ran the validator and got 0 errors. Corrected: the JavaScript part (holding blur checks while a pointer is down) adds code that is harder to explain, but the CSS reserve of one line already removes the jump for one-line messages; I kept both because the Tajik messages wrap to two lines at 320 px, and I tested that width. The note about html5validator counting the Java "Picked up" line as an error is true for this sandbox only and is recorded in report §7.3.

---


## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude (claude.ai agent session) — sub-agent, model Claude Opus 5.5 (claude-opus-5-5), with a shell, Playwright and Chrome |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | The axe finding (label-content-name-mismatch) with the exact markup, the vnu warnings, the duplicated header/footer switch code, the over-strict T-12 check, the rule that sighted users must see no change |

### Prompt

```text
Refactor two small parts of a PHP website and its test script without changing what the site shows to sighted users. Site: /home/claude/se-practice/tsis-01/site/ (served by `php -S 127.0.0.1:8000`). Tests: /home/claude/se-practice/tsis-01/tests/site_test.py. No git, no new dependencies, every text stays in lang/*.json (same keys in tg, ru, en).

1. Language switch markup (includes/header.php, and the footer language links in includes/footer.php if they share the problem). axe-core reports `label-content-name-mismatch` (serious, WCAG 2.5.3 Label in Name) on every page because the header links look like `<a ... aria-label="Тоҷикӣ">ТОҶ</a>`: the accessible name does not contain the visible text. Refactor the switch so that the visible short label (ТОҶ / РУС / ENG) is part of the accessible name and the full language name is still available to screen readers (for example a visually-hidden span with the full name, no aria-label). Extract the markup that header and footer duplicate (if any) into one small PHP helper function in includes/i18n.php or a new include, so the switch is defined once. Also look at the vnu warnings "Possible misuse of aria-label" (lines ~42 and ~66/124/132 of the rendered pages) and remove the aria-label where it is not appropriate.

2. Test T-12 in tests/site_test.py currently demands that every single Tajik page contains all six letters ҳ ҷ ӣ ӯ қ ғ, which fails on short pages that have no such word (Projects, Contact, 404). Refactor the check so the six letters must appear across the Tajik pages taken together, and each Tajik page must contain at least one Tajik-specific letter; keep the rest of T-12 unchanged.

Then run the whole suite: `python3 tests/site_test.py --base http://127.0.0.1:8000 --axe /home/claude/work/tools/node_modules/axe-core/axe.min.js` and run vnu (`java -jar` the vnu.jar that html5validator ships, with --errors-only and then without) on the 18 rendered pages in a new temporary folder. Reply with the diff of each file, the full test output and the vnu results.
```

### Response

```text
[Pasted unedited, except that the response's own inner code fences are shown as ~~~ so that they do not close this block.]

## Summary

Both changes are in, and the language-switch axe findings are gone. **The suite still has 1 FAIL (T-08)**, and it comes from a different link: the logo. I checked the untouched copy of the site with axe, and the logo already caused this failure before my change. It was hidden behind the switch findings. It is outside the scope you gave me, so I left it alone (proposed fix below). Both vnu runs are clean: no errors and no warnings.

Sighted users see no change. I took 54 full-page screenshots before and after: index, contact and 404, in tg, ru and en, at 320, 768 and 1440 px, with JS on and off. They are pixel-identical.

## What changed

1. **One helper builds the switch.** The header and footer had the same loop, so I added `lang_switch_items(bool $short)` to `includes/i18n.php`. Both files now call it.
   - **Header:** the link reads `ТОҶ<span class="visually-hidden"> Тоҷикӣ</span>`, with no aria-label. Screen readers get "ТОҶ Тоҷикӣ", which starts with the visible text.
   - **Footer:** the links show the full language name, as before.
2. **aria-label removed from both lists (the vnu warnings).** The warnings at line 42 and lines 66/87/94/120/124/132 were `aria-label` on the header and footer language lists.
   - **Header:** to keep the "Choose language" name (`lang.label`) for screen readers, the list is now wrapped in `<nav class="lang-nav" aria-label="…">`. This adds a second, labelled nav landmark next to the main menu.
   - **CSS:** the nav is now the flex item in the header, so the two `order` rules in `assets/css/style.css` moved from `.lang-switch` to `.lang-nav`. That is the only CSS change.
   - **Footer:** the list just lost its aria-label. The key `footer.lang_label` was then unused, so I removed it from all three JSON files. They still have identical keys (158 each) and are valid JSON. `php -l` is clean.
3. **T-12** now requires at least one Tajik-specific letter on each tg page, and all six letters across the tg pages together. The rest of T-12 is unchanged.

## Diffs

~~~diff
--- a/site/includes/header.php
+++ b/site/includes/header.php
@@ -64,11 +64,11 @@
             </ul>
         </nav>

-        <ul class="lang-switch" aria-label="<?= te('lang.label') ?>">
-            <?php foreach (SUPPORTED_LANGS as $code): ?>
-                <li><a href="<?= e(lang_url($code)) ?>" lang="<?= e($code) ?>" hreflang="<?= e($code) ?>" aria-label="<?= te('lang.' . $code . '.name') ?>"<?= $code === $lang ? ' aria-current="true" class="is-active"' : '' ?>><?= te('lang.' . $code . '.short') ?></a></li>
-            <?php endforeach; ?>
-        </ul>
+        <nav class="lang-nav" aria-label="<?= te('lang.label') ?>">
+            <ul class="lang-switch">
+                <?= lang_switch_items(true) ?>
+            </ul>
+        </nav>
     </div>
 </header>
~~~
~~~diff
--- a/site/includes/footer.php
+++ b/site/includes/footer.php
@@ -14,10 +14,8 @@
             <li><a href="/privacy.php"><?= te('footer.privacy') ?></a></li>
             <li><a href="<?= e(SITE_SOURCE_URL) ?>" target="_blank" rel="noopener noreferrer"><?= te('footer.source') ?><span class="visually-hidden"> <?= te('common.new_tab') ?></span></a></li>
         </ul>
-        <ul class="footer-langs" aria-label="<?= te('footer.lang_label') ?>">
-            <?php foreach (SUPPORTED_LANGS as $code): ?>
-                <li><a href="<?= e(lang_url($code)) ?>" lang="<?= e($code) ?>" hreflang="<?= e($code) ?>"<?= $code === current_lang() ? ' aria-current="true"' : '' ?>><?= te('lang.' . $code . '.name') ?></a></li>
-            <?php endforeach; ?>
+        <ul class="footer-langs">
+            <?= lang_switch_items(false) ?>
         </ul>
     </div>
 </footer>
~~~
~~~diff
--- a/site/includes/i18n.php
+++ b/site/includes/i18n.php
@@ -97,6 +97,30 @@
     return '/' . $script . '?lang=' . rawurlencode($lang);
 }

+/**
+ * List items of the language switch (FR-02, NFR-03), used by the header and the footer.
+ *
+ * $short = true  – header: visible short label (ТОҶ) plus the full name in a visually-hidden
+ *                  span, so the accessible name "ТОҶ Тоҷикӣ" starts with the visible text
+ *                  (WCAG 2.5.3 Label in Name).
+ * $short = false – footer: the full language name only.
+ * The current language gets aria-current="true" (and class="is-active" in the header).
+ */
+function lang_switch_items(bool $short): string
+{
+    $html = '';
+    foreach (SUPPORTED_LANGS as $code) {
+        $current = $code === current_lang();
+        $label = $short
+            ? te('lang.' . $code . '.short') . '<span class="visually-hidden"> ' . te('lang.' . $code . '.name') . '</span>'
+            : te('lang.' . $code . '.name');
+        $html .= '<li><a href="' . e(lang_url($code)) . '" lang="' . e($code) . '" hreflang="' . e($code) . '"'
+            . ($current ? ' aria-current="true"' . ($short ? ' class="is-active"' : '') : '')
+            . '>' . $label . "</a></li>\n";
+    }
+    return $html;
+}
+
 /** HTML-escape a value (NFR-05). */
 function e($value): string
 {
~~~
~~~diff
--- a/site/assets/css/style.css
+++ b/site/assets/css/style.css
@@ -160,8 +160,8 @@
     box-shadow: inset 0 0 0 1px var(--border-strong);
 }

+.lang-nav { order: 3; }
 .lang-switch {
-    order: 3;
     display: flex;
     padding: 3px;
     border: 1px solid var(--border-strong);
@@ -202,7 +202,7 @@
     .nav-list a { border-radius: var(--radius-sm); padding: .65rem .8rem; }
     .js .site-nav .nav-list { display: none; }
     .js .site-nav.is-open .nav-list { display: flex; }
-    .lang-switch { order: 2; }
+    .lang-nav { order: 2; }
 }
~~~
~~~diff
--- a/site/lang/tg.json
+++ b/site/lang/tg.json
@@ -21,7 +21,6 @@
   "footer.source": "Коди манбаъ",
-  "footer.lang_label": "Забон",
--- a/site/lang/ru.json
+++ b/site/lang/ru.json
@@ -21,7 +21,6 @@
   "footer.source": "Исходный код",
-  "footer.lang_label": "Язык",
--- a/site/lang/en.json
+++ b/site/lang/en.json
@@ -21,7 +21,6 @@
   "footer.source": "Source",
-  "footer.lang_label": "Language",
~~~
~~~diff
--- a/tests/site_test.py
+++ b/tests/site_test.py
@@ -478,9 +478,15 @@
 def t12_pages_all_languages(ctx):
-    """T-12: status, lang, charset, title and Tajik letters for 6 pages x 3 languages."""
+    """T-12: status, lang, charset, title for 6 pages x 3 languages; Tajik letters on the tg pages.
+
+    Each tg page must contain at least one Tajik-specific letter, and all six letters
+    (TAJIK_LETTERS) must appear across the tg pages taken together - a short page such as
+    Contact or 404 need not use every letter.
+    """
     page = ctx.new_page()
     problems, checked = [], 0
+    tg_letters_seen = set()
     for key, path in ALL_PAGES.items():
@@ -505,13 +511,18 @@
             if lang == "tg":
                 text = page.locator("body").text_content().lower()
-                missing = [c for c in TAJIK_LETTERS if c not in text]
-                if missing:
-                    problems.append("%s: Tajik letters missing %s" % (where, " ".join(missing)))
+                found = {c for c in TAJIK_LETTERS if c in text}
+                tg_letters_seen |= found
+                if not found:
+                    problems.append("%s: no Tajik-specific letter (%s)" % (where, " ".join(TAJIK_LETTERS)))
     page.context.close()
+    missing = [c for c in TAJIK_LETTERS if c not in tg_letters_seen]
+    if missing:
+        problems.append("tg pages together: Tajik letters missing %s" % " ".join(missing))
     if problems:
         return False, "; ".join(problems)
-    return True, "%d page/language combinations: status, lang, utf-8, translated title OK; tg pages contain %s" % (
+    return True, ("%d page/language combinations: status, lang, utf-8, translated title OK; "
+                  "every tg page has a Tajik letter, tg pages together contain %s") % (
         checked, " ".join(TAJIK_LETTERS))
~~~

## Full test output (exit code 1)

~~~
T-01 | PASS | 25 nav links followed from 5 pages, every h1 as expected
T-02 | PASS | path=/projects.php, html lang=tg, h1='Лоиҳаҳо' (expected 'Лоиҳаҳо')
T-03 | PASS | html lang=ru, nav=['Главная', 'Обо мне', 'Проекты', 'Контакты', 'Конфиденциальность'], cookie lang=ru HttpOnly=True SameSite=Lax lifetime=365.0 days
T-04 | PASS | 25 page/width combinations without horizontal scroll; 360px menu: button visible=True, aria-expanded false->true, links hidden before=5, visible after=5
T-05 | PASS | 30 distinct anchors; 21 internal URLs all HTTP 200; 3 target=_blank links with noopener noreferrer; se-practice -> https://github.com/asoevmuhammadjon8-cpu/se-practice
T-06 | PASS | JS on: no navigation; JS off: server answered; both show aria-invalid=true and tg err.name/err.email; messages.log unchanged
T-07 | PASS | redirected to /contact.php?sent=1, en confirmation shown, fields empty, 1 line added to messages.log (removed again)
T-08 | FAIL | serious/critical: label-content-name-mismatch(serious) on /index.php?lang=tg /about.php?lang=tg /projects.php?lang=tg /contact.php?lang=tg /privacy.php?lang=tg /404.php?lang=tg
T-09 | PASS | Home loads and ТОҶ switch works, no console errors [tested: desktop Chrome 158.0.8127.107 + Chrome 158.0.8127.107 with Pixel 7 descriptor; Firefox/WebKit not available here]
T-10 | PASS | /404.php?lang=ru: HTTP 404, html lang=ru, home links in main=1 (php -S ignores .htaccess, so /404.php?lang=ru was requested instead of /abc?lang=ru)
T-11 | SKIP | needs the deployed host with HTTPS; local base http://127.0.0.1:8000
T-12 | PASS | 18 page/language combinations: status, lang, utf-8, translated title OK; every tg page has a Tajik letter, tg pages together contain ҳ ҷ ӣ ӯ қ ғ
T-13 | PASS | 18 pages: none of the 10 forbidden strings; privacy.omitted present in tg, ru, en
T-14 | PASS | h1 after edit='Обо мне (тест T-14)' (expected 'Обо мне (тест T-14)', was 'Обо мне'); ru.json restored byte-for-byte=True
T-15 | PASS | About has all 22 required items; Projects has 3 cards, card 3 = 'The next project will appear here.'
SUMMARY | 15 tests: 13 PASS, 1 FAIL, 1 SKIP | base http://127.0.0.1:8000
~~~

## Why T-08 still fails: the logo link

axe now flags only this element:
`<a class="logo" href="/index.php" aria-label="Муҳаммад — саҳифаи асосӣ">muhammad<span class="logo-dot" aria-hidden="true">.</span></a>`

The visible text is Latin "muhammad", but the tg and ru `logo.home_label` values are in Cyrillic ("Муҳаммад …" / "Мухаммад …"). So the accessible name does not contain the visible text. In en it matches ("Muhammad — home page"), so en passes. T-08 only checks en and tg, which is why only tg pages are listed, but ru pages break the same rule too. The switch links no longer appear in any axe result.

**Proposed fix (not applied: it changes owner text and keys):** use the same pattern as the switch. Remove the logo's aria-label and render `muhammad<span class="visually-hidden"> — {home label}</span>`. This needs the tg and ru labels to include the visible word, for example a new key with only the suffix ("саҳифаи асосӣ" / "главная страница" / "home page") in all three files. Changing the logo text itself would change what sighted users see.

## vnu results

I rendered the 18 pages with curl into a new folder, `/tmp/vnu-after.qvYs`. The jar is `/usr/local/lib/python3.13/dist-packages/vnujar/vnu.jar`; html5validator's own `vnu/` path does not exist here.
- `java -jar vnu.jar --errors-only --skip-non-html /tmp/vnu-after.qvYs`: no output, exit 0.
- `java -jar vnu.jar --skip-non-html /tmp/vnu-after.qvYs`: no output, exit 0. All 36 "Possible misuse of aria-label" warnings from before (2 per page) are gone.

## Notes
- **Files changed** (under `/home/claude/se-practice/tsis-01/`): `site/includes/header.php`, `site/includes/footer.php`, `site/includes/i18n.php`, `site/assets/css/style.css`, `site/lang/tg.json`, `site/lang/ru.json`, `site/lang/en.json`, `tests/site_test.py`.
- **Originals:** a copy of the original site and test script is in `/tmp/orig/` if you want to roll back.
- **Server:** I started `php -S 127.0.0.1:8000` from `site/`, and it is still running.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Accepted: one helper lang_switch_items() now builds both switches, the visible short label starts the accessible name, the aria-label warnings are gone (vnu: 0 errors, 0 warnings) and 54 before/after screenshots are pixel-identical. Accepted the relaxed T-12 (one Tajik letter per page, all six across the tg pages). It correctly found a second, hidden cause of T-08 (the logo's aria-label in Cyrillic while the visible text is Latin) but left it unfixed; I applied its proposed pattern myself: a visually-hidden "— home page" suffix in a new key logo.home_suffix instead of the aria-label. Full suite after that: 14 PASS, 0 FAIL, 1 SKIP (T-11 needs the live site).

---


## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude (claude.ai agent session) — separate sub-agent with no part in writing the code, model Claude Opus 5.5 (claude-opus-5-5), read-only, with a shell, Playwright and Chrome |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | The whole site/ folder, report.md §2.2–2.3 (FR, NFR, AC), the test script and its last result, the target host's limits (InfinityFree, PHP mail() disabled); asked for verified findings only, with evidence |

### Prompt

```text
You are a senior code reviewer. Review the code of a small trilingual personal website before it is deployed. Do NOT change any file; this is a read-only review.

Code: /home/claude/se-practice/tsis-01/site/ (PHP 8 templates, lang/tg.json, ru.json, en.json, assets/css/style.css, assets/js/main.js, .htaccess, data/.htaccess, README.md, AGENTS.md). Requirements and acceptance criteria: /home/claude/se-practice/tsis-01/report.md sections 2.2 (FR-01..FR-12, NFR-01..NFR-07) and 2.3 (AC-01..AC-13). Tests: /home/claude/se-practice/tsis-01/tests/site_test.py (last local run: 14 PASS, 0 FAIL, 1 SKIP). A local copy runs at http://127.0.0.1:8000 (php -S; it ignores .htaccess). Target host: InfinityFree free hosting (Apache, PHP 8, HTTPS via its free certificate, PHP mail() disabled).

Review against four areas and be concrete:
1. Requirements: does the code meet each FR and NFR and each AC? Name any that are not met or only partly met.
2. Security: input validation, output escaping (XSS), CSRF, session and cookie flags, the honeypot, file storage of messages (path, locking, size limits, log injection, denial of service by filling the disk), .htaccess (HTTPS redirect behind InfinityFree's proxy, protection of data/ and includes/, security headers), information leaks in errors.
3. Accessibility: WCAG 2.1 AA — landmarks, headings order, labels, error announcement, focus management, keyboard use of the mobile menu, contrast of the colours in style.css, lang attributes, reduced motion.
4. Maintainability: structure, duplication, naming, comments, how easy it is to add a fourth language or change a text, dead code, README/AGENTS accuracy.

Output format: a numbered list of findings. For each: an ID (R-01, R-02, ...), severity (high / medium / low), the file and line(s), what is wrong, the evidence (quote the code or a command you ran and its output), and a concrete suggested fix. Then a short list of things you checked and found fine. Do not pad: only report findings you have verified in the code; say "not verified" if you are guessing.
```

### Response

```text
## Code review: tsis-01/site (read-only)

**Verdict:** the site can be deployed. I found no high-severity issues. The functional requirements (FR) are met in the code. Four medium findings are worth fixing first: R-01, R-02, R-03 and R-04.

**What I ran:**
- curl probes against http://127.0.0.1:8000
- PHP CLI calls of `validate_contact()`
- Playwright with Chrome at widths 320, 360, 768, 1024 and 1440, for all 6 pages × 3 languages: no horizontal overflow.
- axe-core with the WCAG 2.0/2.1 A+AA and best-practice rules on all 18 page/language pairs: 0 violations.
- WCAG contrast maths for every colour pair in style.css.
- JSON key parity: 158 keys in each file, 0 missing.

**Side effect, now undone:** one curl test with a valid form post created `site/data/messages.log`. I deleted it, so `data/` again holds only `.htaccess` (its folder timestamp changed).

### Findings

**R-01 — medium — Security / DoS: no limit on how many messages can be stored**
- **Where:** `includes/contact_store.php` lines 95–120 (`store_message`) and 133–167.
- **Problem:** nothing limits how often messages arrive or how big `messages.log` grows. The CSRF token stops nothing here, because a script can GET the form for a new session and token, then POST, in a loop.
- **Evidence:** `file_put_contents(CONTACT_LOG_FILE, $line . "\n", FILE_APPEND | LOCK_EX);` has no size check. There is no throttling anywhere. With curl, a GET then a POST gave `303` and a stored line, with nothing in between.
- **Effect:** a bot can fill the InfinityFree disk or inode quota and bury real messages.
- **Fix:**
  - Before writing, refuse when `filesize(CONTACT_LOG_FILE) > 1 MB` (return `err.store`).
  - Add a per-IP throttle, e.g. `data/throttle.json` keyed by `hash('sha256', $_SERVER['REMOTE_ADDR'])`, allowing at most 1 message per 60 s and 20 per day.
  - Optionally add a minimum fill time: put a timestamp in the session at GET and reject POSTs that come within 3 s.

**R-02 — medium — Accessibility / NFR-01, NFR-03: the mobile menu is dead if main.js fails to load**
- **Where:** `includes/header.php` line 42 and `assets/css/style.css` lines 187 and 203.
- **Problem:** the `js` class is added by an inline script that always runs. The CSS then hides the nav list below 768 px. If the deferred `main.js` fails (bad network, blocked, an error), the menu button shows but does nothing, and no navigation links can be reached.
- **Evidence:** in Playwright at 360 px with `main.js` blocked, the result was `main.js failed -> nav visible: False  toggle visible: True`.
- **Fix:** delete the inline script. Add `document.documentElement.classList.add('js')` as the first line of `initMenu()` in main.js. As a no-JS fallback you can also make the button an anchor to `#site-nav-list`.

**R-03 — medium — Accessibility, WCAG 1.4.11 (non-text contrast): form field borders are too faint**
- **Where:** `assets/css/style.css` lines 9, 363–372 and 223.
- **Problem:** the input and textarea edges are only 1.97:1 against `--bg` and 1.79:1 against `--surface`. WCAG requires 3:1 for the visible boundary of a form control. The input fill (`--bg` on a `--surface` card) adds almost no contrast.
- **Evidence:** computed ratios:
  - `border-strong/bg 1.97`
  - `border-strong/surface 1.79`
  - `border/surface 1.28`
  - All text pairs pass (lowest: `error/notice-bg 6.81`, `muted/surface 6.85`).
- **Fix:** add a separate field border colour of about `#6B7A95` (roughly 3.9:1 on `#161D2A`; re-check with a contrast tool) and use it in `.field input, .field textarea`. You can leave `--border-strong` for decorative borders.

**R-04 — medium — Requirements FR-09 / NFR-07: the browser and the server count line breaks differently**
- **Where:** `assets/js/main.js` lines 38–50, `contact.php` line 65 (`maxlength`) and `includes/contact_store.php` lines 52–57 and 86–88.
- **Problem:** in the browser, `textarea.value` and `maxlength` count a line break as 1 character. The form sends it as CRLF, which `mb_strlen` counts as 2. So a message with line breaks that the browser accepts can be rejected by the server.
- **Evidence:** `php /tmp/v2.php` (10 lines of 99 characters) printed `LF length (JS / maxlength): 999  CRLF length (PHP): 1008` and `[message] => err.message`.
- **Fix:** in `post_field()` or before validation, normalise with `$value = str_replace(["\r\n", "\r"], "\n", $value);`.

**R-05 — low — Security: missing HSTS and Content-Security-Policy headers**
- **Where:** `.htaccess` lines 24–28.
- **Problem:** only `nosniff`, `Referrer-Policy` and `X-Frame-Options` are set. There is no `Strict-Transport-Security`, so after the first HTTPS visit an attacker can still strip later HTTP requests (NFR-05). There is no CSP either.
- **Fix:**
  - Add `Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on' || %{HTTP:X-Forwarded-Proto} == 'https'"`.
  - Add `Content-Security-Policy: default-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; form-action 'self'; frame-ancestors 'self'; base-uri 'none'`.
  - The inline script at header.php line 42 needs a hash in the CSP, or move it as R-02 suggests.
  - Not verified: whether InfinityFree has `mod_headers` enabled. The `<IfModule>` guard means the headers may silently not be sent, so check them with `curl -I` after deployment.

**R-06 — low — Security: the HTTPS check trusts a header any client can send**
- **Where:** `includes/i18n.php` lines 29–30 and `.htaccess` line 17.
- **Problem:** `X-Forwarded-Proto` is trusted from any client. A plain HTTP request that sends `X-Forwarded-Proto: https` skips the redirect and gets `Secure` cookies over HTTP. The only real impact is on the attacker's own request.
- **Context:** the redirect rule matches InfinityFree's own published snippet ([forum.infinityfree.com](https://forum.infinityfree.com/t/how-to-force-all-traffic-to-https/49322)). That snippet also has `RewriteCond %{HTTP:CF-Visitor} !{"scheme":"https"}`, which only matters if Cloudflare is used.
- **Fix:** keep it, since it is needed behind the proxy, but add a comment explaining why. The HSTS header from R-05 removes most of the residual risk.

**R-07 — low — Security: session settings could be stricter**
- **Where:** `includes/contact_store.php` lines 18–31.
- **Problem:** `session.use_strict_mode` is not enabled, so the server accepts session IDs it never issued (session fixation). The impact is small, since the session holds only the CSRF token.
- **Evidence:** `php -r 'echo ini_get("session.use_strict_mode");'` printed `0`.
- **Fix:** call `ini_set('session.use_strict_mode', '1');` and optionally `session_name('mid_sess')` before `session_start()`.

**R-08 — low — Information leak: version header and public docs**
- **Problem 1:** the response headers show the PHP version.
  - **Evidence:** `curl -D -` showed `X-Powered-By: PHP/8.3.6` (on the local server; not verified on InfinityFree).
  - **Fix:** add `Header unset X-Powered-By` and `Header always unset X-Powered-By` in `.htaccess`.
- **Problem 2:** README.md step 2 says to upload "the **contents** of `site/`", so `README.md` and `AGENTS.md` would be public. They reveal the `data/messages.log` path and the internal structure.
  - **Evidence:** `curl .../README.md` returned `200` (Apache would serve it too).
  - **Fix:** add `<FilesMatch "\.(md|json)$"> Require all denied </FilesMatch>`, but leave out `lang/` only if the JSON is never fetched by the browser (it is not). Or tell people not to upload the .md files.

**R-09 — low — Accessibility, WCAG 2.4.3: focus order differs from the visual order on mobile**
- **Where:** `assets/css/style.css` lines 191, 200 and 205.
- **Problem:** the CSS `order` puts the language switch (`order:2`) above the opened nav (`order:4`), but the DOM order is the reverse. Keyboard focus therefore jumps down through the menu and then back up.
- **Evidence:** at 360 px with the menu open, tabbing gave `Home y=112 … Privacy y=313, 'ТОҶ Тоҷикӣ y=66'`.
- **Fix:** in header.php, put `<nav class="lang-nav">` before `<nav class="site-nav">` in the DOM, and remove the `order` rules that are then not needed.

**R-10 — low — Accessibility: no focus management or announcement after a server round-trip**
- **Where:** `contact.php` lines 45–49.
- **Problem:** after the no-JS error post, and after the redirect to `?sent=1`, focus starts at the top of the page. Two issues follow:
  - `role="status"` content that exists when the page loads is usually not announced.
  - `role="alert"` at load is announced inconsistently (not verified with a real screen reader).
- **Fix:** give the success and error notices `tabindex="-1"` and an `id`, then focus them from main.js on load when they are present. Or, with no JS, point the form `action` to `/contact.php#form-title` so the page scrolls to the form. Also set `status.textContent` after `status.hidden = false` in main.js lines 113–116, so the live region is visible when it changes.

**R-11 — low — Accessibility: the decorative arrow is read aloud**
- **Where:** `assets/css/style.css` line 228.
- **Problem:** `.text-link::after { content: " \2192"; }` adds the arrow to the link's accessible name, so screen readers read "right arrow".
- **Evidence:** in Playwright, `get_by_role('link', name='More about me →')` found 1 link and the exact name `'More about me'` found 0.
- **Fix:** `content: " \2192" / "";` (the alt-text syntax), or an `aria-hidden` span.

**R-12 — low — Privacy / FR-11: no retention period, and fonts come from a third party**
- **Where:** `lang/*.json` keys `privacy.messages.text` and `privacy.fonts`, and `includes/header.php` lines 37–39.
- **Problem 1:** the privacy text says messages are saved, but not how long they are kept or how to ask for deletion.
- **Problem 2:** Google Fonts sends every visitor's IP address to Google. It is disclosed on the Privacy page, so it is not a tracker under NFR-04, but it is a third-party transfer. It also costs NFR-06 performance with 3 font families; not measured.
- **Fix:** add one sentence on retention (e.g. "deleted after I reply, at the latest after 6 months") and a way to ask for deletion (via GitHub). Self-host the fonts (WOFF2 subsets in `assets/fonts/`), which removes the third party and the preconnects.

**R-13 — low — Maintainability: adding a 4th language means touching every file**
- **Where:** `includes/i18n.php` line 13 and the keys `lang.*.short` / `lang.*.name` in all three JSON files.
- **Problem:** the language names are identical in every file, because they are each language's own name (endonym).
- **Evidence:** the parity script printed `lang.tg.name ['Тоҷикӣ', 'Тоҷикӣ', 'Тоҷикӣ']`, and the same for ru and en.
- **Effect:** adding a language such as `kk` means adding `kk.json`, changing `SUPPORTED_LANGS`, and adding 2 keys to every existing JSON file. No document explains these steps.
- **Fix:** replace `SUPPORTED_LANGS` with one map, e.g. `const LANGS = ['tg' => ['short'=>'ТОҶ','name'=>'Тоҷикӣ'], …]`, and remove the 6 keys from the JSON files. Add a short "Adding a language" section to README/AGENTS.

**R-14 — low — Maintainability / NFR-07: adding an item needs a code change; duplicated markup and constants**
- **Fixed item counts:** `about.php` lines 54 and 64 hard-code `$i <= 7` and `$i <= 6`. Adding a hobby therefore needs a PHP edit plus 3 JSON edits.
  - **Fix:** loop while `t('about.hobby.'.$i) !== 'about.hobby.'.$i`, or store the items as JSON arrays.
- **Copy-pasted cards:** `projects.php` lines 19–43 repeats the same `<article>` block three times.
  - **Fix:** use a `$projects` array and a loop, as index.php already does for the teasers.
- **Duplicated limits:** `main.js` line 34 repeats `NAME_MIN/NAME_MAX/MESSAGE_MIN/MESSAGE_MAX` from contact_store.php lines 12–15.
  - **Fix:** read the `minlength`/`maxlength` attributes that PHP already renders.
- **Mixed responsibilities:** `i18n.php` also holds `is_https()` and the GitHub URL constants.
  - **Fix:** move them to `includes/config.php`.

**R-15 — low — Maintainability: local testing differs from the target host; docs can drift**
- **Local 404:** under `php -S`, `/abc` returns Home with `200`, and `/index.php/foo` also returns `200`. Tested with curl: `abc 200`, `pathinfo 200`. That is why the 404 test (AC-13) can only be skipped locally.
  - **Fix:** add a small `router.php` for local runs that serves 404.php for unknown paths and denies `/data` and `/includes`. Document `php -S localhost:8000 router.php`.
- **Duplicate AC table:** AGENTS.md lines 42–58 copy the AC table from report.md. It currently matches, but it can drift.
  - **Fix:** link to report.md §2.3 instead.

### Requirements status

**Met in code (verified):**
- **FR-01 to FR-11:**
  - Nav has 5 items; 404.php exists.
  - The language switch keeps the current page.
  - The cookie is 1 year, HttpOnly, SameSite=Lax; the default language is en.
  - No hard-coded interface text, apart from the "—" separator at header.php line 50.
  - `<html lang>` and the charset are set.
  - The About content is complete.
  - There are 3 project cards and the se-practice link opens in a new tab.
  - The form has no phone or address.
  - The form validates in the browser and on the server, with translated inline errors.
  - A valid post redirects (303) and clears the form; the file is stored.
  - The Privacy page has the required content.
- **AC-02 to AC-09, AC-11, AC-12.**
- **AC-10:** no horizontal overflow at any width or in any language. The menu opens and closes with Enter and Escape, and focus returns to the button.

**Partly met / not verified locally:**
- **FR-12 and AC-13:** they depend on Apache `ErrorDocument`. Under ErrorDocument the language switch points to `/404.php?lang=xx`, not to `/abc?lang=xx`, which is acceptable for AC-13 but not verified on InfinityFree.
- **AC-01 / NFR-05 (HTTPS):** depends on the deployment.
- **NFR-01:** met only when JS loads (R-02).
- **NFR-03:** partly met (R-02, R-03).
- **Lighthouse scores (NFR-03 / NFR-06) and the W3C validator (NFR-07):** not run.

### Checked and found fine
- Every output goes through `e()` / `te()` (`htmlspecialchars`, `ENT_QUOTES | ENT_SUBSTITUTE`). An XSS test in the name field came back as `value="&quot;&gt;&lt;script&gt;…"`.
- `lang` is checked against an allow-list; `lang_url()` cleans `SCRIPT_NAME`. PATH_INFO injection (`/index.php/"><x`) is not reflected.
- CSRF: 64-character hex token, `hash_equals`, renewed after success. A POST without a token gets `err.csrf` and nothing is stored. The `lang` and session cookies are HttpOnly, SameSite=Lax, and Secure when on HTTPS. Session responses send `Cache-Control: no-store`.
- POST fields that are arrays or invalid UTF-8 are rejected.
- Log-line injection is not possible (`json_encode` escapes newlines). Writes use `LOCK_EX`. A write failure is caught and shows `err.store`; no paths or errors are shown.
- Honeypot: checked after CSRF, gives a fake success, and is hidden from tab order and screen readers. axe reports no `aria-hidden-focus`.
- The `data/` and `includes/` folders are blocked in two ways: the root rewrite `[F]` and `data/.htaccess` (both Apache 2.2 and 2.4 syntax). `Options -Indexes` is set.
- Landmarks (labelled header, 2 labelled navs, main, footer), skip link to `main tabindex=-1`, one h1 per page and h2 below it, labels for every field, `aria-invalid` and `aria-describedby`, error text that does not shift the layout, `aria-current` on nav and language links, `lang` on each language link, visible `:focus-visible` outlines, and `prefers-reduced-motion`.
- All text colour pairs are at least 6.8:1.
- JSON: 158 identical keys in tg, ru and en. No excluded personal data: grep found no Vahdat, Asoev, phone or e-mail.
- The external links have `rel="noopener noreferrer"` and hidden "(opens in a new tab)" text. The footer "Source" link target exists on GitHub (HTTP 200 for `tsis-01/tsis-01/site/index.php` on branch `tsis-01`).
- No unused CSS classes; the only dead CSS rules are the `h3` and `.card-accent a` selectors. The README run and deploy steps and its notes on what `.htaccess` does match the code.

No memory facts were used beyond the requirements in report.md.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

A strong review: 15 findings, each with file, lines and evidence, and an honest "not verified" where it guessed. I re-checked the important ones before acting: R-02 (menu dead without main.js) reproduced by blocking main.js; R-04 (CRLF counted twice) follows from the PHP code; R-01 reproduced by two posts. Decisions are in report §8.3: R-01, R-02, R-03, R-04, R-05, R-07, R-08, R-11 accepted; R-09 corrected (moving the language nav in the DOM, as suggested, would have broken the desktop focus order, so the mobile CSS order was changed instead); R-12 corrected (retention sentence added, fonts not self-hosted); R-13, R-14 and R-15 rejected with reasons. Verified after the fixes: 14 PASS / 0 FAIL / 1 SKIP, vnu 0 errors and 0 warnings.

---
