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
