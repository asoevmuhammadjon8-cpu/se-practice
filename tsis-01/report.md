# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Asoev Muhammadjon
**Group:** Monday 16:00-19:00
**Date:** 2026-12-08 (started) – 2026-12-11 (launch)

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude on a paid Pro/Max plan — not a free plan (reported honestly; see §9.3, check L1). No other platform, host or domain was used. |
| Assistant (tool) | Claude (claude.ai app, agent session with file tools, shell, GitHub and browser access) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, hand-written CSS (no framework), vanilla JavaScript, small PHP 8 templates; texts in JSON files |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`), as the brief asks. (Until 8 Dec I used Tajik, my mother tongue, in place of Kazakh; I changed it back to Kazakh, see §2.) I do not speak Kazakh, so the Kazakh texts were checked by a Kazakh-speaking classmate (§6.2) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain SUBDOMAIN_TBD |

---

## 2. Task 1 — requirements baseline and Agile plan

> **How this section was written (disclosure).** I asked the assistant to draft the baseline,
> requirements, stories and backlog from my facts and privacy decisions (ai-evidence.md, Exchange 1,
> planning). I reviewed the draft and kept it, with the changes listed under Exchange 1 (language
> preference in a cookie, server-side validation and message storage in PHP). Written before any code.

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | The course teacher who grades the work, classmates at KBTU, and future employers or collaborators in IT. They may read Kazakh, Russian or English. |
| User goals | Learn quickly who Muhammad is, what he studies, what he is interested in and what he has built; contact him safely. |
| Scope | A three-language site (kk, ru, en): Home, About, Projects, Contact, Privacy and 404 pages, a language switch and a validated contact form, hosted free on an InfinityFree subdomain over HTTPS. |
| Constraints | HTML/CSS, vanilla JavaScript and small PHP templates only (InfinityFree runs PHP); texts in lang/kk.json, ru.json and en.json. No paid services, no authentication, no framework, no database. Only true facts that I approved. |
| Risks | I do not speak Kazakh, so the Kazakh texts must be checked by a Kazakh speaker; the free host may add limits or downtime; PHP mail() is disabled on InfinityFree, so messages are stored on the server instead of e-mailed. |
| Exclusions | No photo, hometown, previous school, personal e-mail, phone, home address, student ID, grades or documents. No LinkedIn, no Kazakh version, no login, no CMS, no analytics or tracking cookies. |

### 2.2 Requirements

> **Change, 8 Dec 2026 (after CP4):** the site language Tajik (`tg`) was replaced by Kazakh (`kk`),
> because the brief asks for Kazakh, Russian and English. FR-02, FR-05, US-02, AC-03 and the tests were
> updated in the same commit; every other requirement is unchanged.

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has six pages: Home, About, Projects, Contact, Privacy and 404. All but 404 are reachable from the main navigation. |
| FR-02 | Every page has a kk / ru / en language switch. Choosing a language reloads the same page in that language. |
| FR-03 | The chosen language is remembered in a cookie and used on the next visit; the default is en. |
| FR-04 | All interface text (navigation, buttons, headings, form labels, validation messages, title and meta description) comes from the matching lang/*.json file; no interface string is hard-coded in the templates. |
| FR-05 | Every page sets `<html lang>` to kk, ru or en for the language shown, and declares `<meta charset="utf-8">`. |
| FR-06 | The About page shows education (KBTU, Information Systems, 2nd year), city (Almaty), languages, academic interests, hobbies and future plans. |
| FR-07 | The Projects page shows three cards: the portfolio website, the se-practice repository (linked to GitHub) and an empty "coming soon" card. |
| FR-08 | The Contact page has a form with name, e-mail and message fields and a link to github.com/asoevmuhammadjon8-cpu; no phone number or address. |
| FR-09 | The form checks required fields, a valid e-mail format and a message length of 10–1000 characters in the browser and again on the server, showing translated inline errors and blocking invalid submission. |
| FR-10 | A valid submission shows a translated confirmation, clears the form, and is stored on the server in a file that cannot be opened from the web. |
| FR-11 | The Privacy page says what the site shows, what it does not collect, and how form input is handled. |
| FR-12 | Any unknown URL shows the custom 404 page with links back to Home and the language switch. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | No horizontal scrolling at 320, 768, 1024 and 1440 px wide; the navigation collapses into a menu below 768 px. |
| NFR-02 | Usability | Every page is at most 2 clicks from any other; a first-time tester finds the contact form and the language switch within 10 seconds each. |
| NFR-03 | Accessibility | Lighthouse Accessibility ≥ 90 on every page; text contrast ≥ 4.5:1 (WCAG 2.1 AA); every form field has a label; everything works by keyboard. |
| NFR-04 | Privacy | A check of all three languages finds 0 occurrences of the excluded data (photo, hometown, school, e-mail, phone, address, student ID, grades); no tracking cookies or third-party trackers. |
| NFR-05 | Security | All pages over HTTPS with HTTP redirected to HTTPS; user input is escaped with htmlspecialchars before output; external links use rel="noopener noreferrer"; the message file is denied by .htaccess. |
| NFR-06 | Performance | Each page weighs at most 500 KB; Lighthouse Performance ≥ 85 on mobile; Largest Contentful Paint ≤ 2.5 s. |
| NFR-07 | Maintainability | Changing a text is an edit to exactly one JSON file; the three JSON files have the same keys (0 missing); HTML passes the W3C validator with 0 errors; the code is versioned in Git. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a course teacher, I want to open the HTTPS site and check every required section in all three languages, so that I can grade TSIS 01 against the brief. |
| US-02 | As a Kazakh-speaking visitor, I want to switch the site to Kazakh on any page and stay on that page, so that I can read it in my language. |
| US-03 | As a potential employer, I want to read Muhammad's education, interests and career goal, so that I can judge whether he fits an IT role. |
| US-04 | As a classmate, I want to see his projects with a link to the se-practice repository, so that I can look at his lab work. |
| US-05 | As a visitor, I want to send a message through a form that tells me what I filled in wrong, so that I can contact Muhammad without his phone or e-mail being public. |
| US-06 | As a mobile visitor, I want the site to be readable and easy to navigate on my phone, so that I do not have to zoom or scroll sideways. |
| US-07 | As a privacy-aware visitor, I want to read a short privacy statement, so that I know what data the site shows and handles. |
| US-08 | As Muhammad (the site owner), I want all texts kept in three JSON files, so that I can update content without editing HTML. |
| US-09 | As a visitor who types a wrong URL, I want a clear 404 page, so that I can get back to the site. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The teacher has the site URL | They open it over HTTP | They are redirected to HTTPS and the Home page loads without certificate warnings |
| AC-02 | US-01 | The teacher is on the site in any language | They visit About, Projects, Contact and Privacy | They find education and major, interests, academic interests, hobbies, projects, future plans, a contact method and a privacy statement |
| AC-03 | US-02 | A visitor is on the Projects page in English | They choose ҚАЗ in the language switch | The Projects page is shown in Kazakh and `<html lang>` is "kk" |
| AC-04 | US-02 | A visitor chose Russian earlier | They come back to the site later without ?lang | The site opens in Russian |
| AC-05 | US-03 | An employer opens the About page | They read the page | They see KBTU, Information Systems, 2nd year, Almaty, languages and the goal of becoming a software engineer and founding a tech company |
| AC-06 | US-04 | A classmate opens the Projects page | They click the se-practice card link | The GitHub repository of asoevmuhammadjon8-cpu opens in a new tab |
| AC-07 | US-04 | No third project exists yet | The Projects page loads | The third card shows a translated "coming soon" text and no invented content |
| AC-08 | US-05 | A visitor is on the Contact page | They submit with an empty name or an e-mail without "@" | Submission is blocked and a translated error appears next to each invalid field |
| AC-09 | US-05 | All fields are valid | The visitor clicks Send | A translated confirmation appears, the form is cleared and the message is stored on the server |
| AC-10 | US-06 | A visitor uses a 360 px wide phone | They open any page and tap the menu | There is no horizontal scroll and the menu opens with links to all pages |
| AC-11 | US-07 | A visitor opens the Privacy page in any language | They read it | It says that only the city is published and that no tracking cookies are used |
| AC-12 | US-08 | Muhammad changes one key in ru.json | He reloads the Russian site | The new text shows without any HTML change |
| AC-13 | US-09 | A visitor enters /abc on the site | The page loads | The custom 404 page appears in the current language with a link to Home |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page skeleton and navigation for all six pages | US-01, US-09; FR-01, FR-12 | must | 1 | done |
| i18n with kk/ru/en JSON files, language switch and lang attribute | US-02, US-08; FR-02, FR-04, FR-05; NFR-07 | must | 1 | done |
| About page content (education, interests, hobbies, plans) | US-01, US-03; FR-06 | must | 1 | done |
| Projects page with three cards and the GitHub link | US-04; FR-07 | must | 1 | done |
| Responsive layout and mobile menu | US-06; NFR-01, NFR-02 | must | 1 | done |
| Contact form with translated validation, confirmation and storage | US-05; FR-08, FR-09, FR-10; NFR-05 | must | 2 | done |
| Privacy page and privacy audit of all languages | US-07; FR-11; NFR-04 | must | 2 | done |
| Deploy to InfinityFree with HTTPS and HTTP redirect | US-01; NFR-05 | must | 2 | done |
| Accessibility and performance pass (Lighthouse, contrast, keyboard) | US-01, US-06; NFR-03, NFR-06 | should | 2 | done |
| Remember the chosen language in a cookie | US-02; FR-03 | could | 2 | done |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-08 | 7cbbe63 | none | Branch tsis-01 created from the starter kit; §1 setup, §2 requirements, stories, backlog and §3 content and privacy written; PR opened |
| CP2 Design | 2026-12-08 | 775f442 | none | Sitemap, desktop and mobile wireframes (SVG), use-case and component diagrams (PlantUML) and the language-switch sequence diagram (Mermaid); §4 architecture and design decisions |
| CP3 Prototype | 2026-12-08 | 25d0fe9, 926ede4 | none | First AI output committed unchanged (25d0fe9); §5.1 with the exact prompt and the risks I saw |
| CP4 Quality | 2026-12-08 | 00d5497 … e311c0b | none | Clean-up; 15 automated tests (first run 11 PASS / 3 FAIL); fixes for the lost click, the favicon and WCAG 2.5.3; agentic review and its fixes; the site language changed from Tajik to Kazakh; §6–§8 |
| CP5 Launch | 2026-12-08 | e604b69 (tsis-01-release) | none | Deployed to https://muhammad-portfolio.infinityfreeapp.com; live checks T-11, T-12 and §9.2; the 404 page now keeps ?lang under Apache; screenshots in evidence/ |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home: greeting, short introduction, profile card | yes | yes | yes | My own facts; text drafted with the assistant and checked by me; owner: me | Own content |
| About: education, city, languages, academic interests, hobbies, future plans | yes | yes | yes | My own facts (KBTU, Information Systems, 2nd year, Almaty); owner: me | Own content |
| Projects: portfolio website, se-practice, "coming soon" card | yes | yes | yes | My own work in github.com/asoevmuhammadjon8-cpu; owner: me | Own content |
| Contact form labels, buttons, validation and confirmation messages | yes | yes | yes | Written for this site; owner: me | Own content |
| Privacy statement | yes | yes | yes | Written for this site; owner: me | Own content |
| 404 page text | yes | yes | yes | Written for this site; owner: me | Own content |
| Page titles and meta descriptions | yes | yes | yes | Written for this site; owner: me | Own content |
| "M" monogram (typographic, no photo) | n/a | n/a | n/a | Made in CSS from the letter M; owner: me | Own content |
| Diamond ornament band and menu / GitHub icons | n/a | n/a | n/a | Inline SVG drawn for this site; owner: me | Own content |
| Fonts Unbounded, Onest, JetBrains Mono | n/a | n/a | n/a | Google Fonts (designers: NaN, Onest Inc., JetBrains) | SIL Open Font License 1.1 |
| Link to GitHub profile and se-practice repository | n/a | n/a | n/a | github.com, my own account | My own account; link only |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| First name (Muhammad) | public | Needed so visitors know whose site it is; no surname is needed |
| University, major and year (KBTU, Information Systems, 2nd year) | public | Main subject of the site; required by the brief |
| City (Almaty) | public | My choice: helpful for employers, not precise enough to locate me |
| Languages and levels (Tajik native, English B2, Russian B1) | public | Relevant for study and work, not sensitive |
| Academic interests, hobbies, career goal | public | The purpose of a personal site; all true |
| GitHub username | public | Professional contact and proof of work |
| Hometown (Vahdat, Tajikistan) | omitted | My choice: not needed by visitors, narrows down my identity |
| Previous school (Abulfazl Balami Gymnasium) | omitted | My choice: not needed by visitors, narrows down my identity |
| Personal e-mail address | omitted | Spam and exposure; the form replaces it |
| Photograph of me | omitted | My choice; the monogram replaces it |
| Phone, home address, student ID, grades, documents | omitted | Forbidden by the brief and never needed |
| People other than me | omitted | No one else appears on the site, so no permission is needed |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Hometown, school, e-mail or a photo could make me easy to find or spam | Only first name, city, university and interests are published; everything else is omitted (§3.2) and checked by test T-13 |
| Copyright | Copied photos, icons, fonts or a template without a licence | No stock photos or templates; icons are my own inline SVG; fonts are SIL OFL 1.1 (§4.5) |
| False claims | The assistant could invent awards, jobs or projects | Every sentence is checked against my facts; the third project card says "coming soon" instead of an invented project; no grades or awards |
| Bias in generated text | Generated text could exaggerate ("expert", "passionate leader") or translate stiffly | Neutral, factual wording; the Russian texts were reviewed by me and the Kazakh texts by a Kazakh-speaking classmate (§6.2) |
| Account security | Someone could take over my GitHub or hosting account and change the site | Unique password and two-factor authentication on my GitHub account; no credentials anywhere in the repository; the hosting password is typed only by me, never given to the assistant |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

A contact form (name, e-mail, message) and a link to my GitHub profile. The form is stored on the
server in a file that `.htaccess` blocks from the web, so my own e-mail address and phone are never
published, and the visitor's e-mail is used only to reply. The privacy page says this in all three languages.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/                      index.php      Home: greeting, profile card, study, projects, hobbies, plans
├── about.php          About: education, city, languages, academic interests, hobbies, future plans
├── projects.php       Projects: portfolio website, se-practice (GitHub), "coming soon" card
├── contact.php        Contact: form (name, e-mail, message) + GitHub link; POST to itself
├── privacy.php        Privacy: what is shown, what is not collected, how messages are kept
└── 404.php            Not found (served by .htaccess ErrorDocument for any unknown URL)

Every page exists in three languages through ?lang=kk | ru | en (and the "lang" cookie);
the header holds the navigation and the language switch, the footer repeats Privacy and the switch.
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.svg` (1280 px, Home page); high-fidelity mockup: the Design canvas "TSIS 01 — Personal Website Design" |
| Mobile | `design/wireframe-mobile.svg` (390 px, Home page and the open menu) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case and sequence | `design/use-case.puml` (PlantUML use-case diagram of US-01..US-09); `design/sequence-language-switch.mmd` (Mermaid sequence of the language switch) |
| Structure | component | `design/components.puml` (PlantUML component diagram of pages, includes, dictionaries, assets) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Six thin PHP pages (index, about, projects, contact, privacy, 404) that include a shared header (navigation and language switch) and footer from includes/; one stylesheet and one small script in assets/. |
| Navigation | A header bar on every page with Home, About, Projects, Contact (Privacy in the footer); below 768 px it collapses into a menu button that opens a list of all pages; the current page is marked with aria-current. |
| Language switching | includes/i18n.php picks the language from ?lang, then the "lang" cookie, then en; the switch links point to the same page with ?lang=kk/ru/en, so the visitor stays on that page; the server writes `<html lang>`, the title and the meta description in that language; a missing key falls back to English. |
| Storage | No database. Texts live in lang/kk.json, ru.json and en.json; the chosen language in a first-party cookie; contact messages are appended as JSON lines to data/messages.log, which .htaccess denies to the web; I read them in the InfinityFree File Manager. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Server-side translation with PHP and three JSON dictionaries | One static HTML copy per language, or client-side JavaScript that swaps texts | Each text lives in one place and the correct lang, title and meta arrive without JavaScript; but the site needs PHP and cannot be opened as plain files (php -S is needed locally) |
| 2 | A typographic "M" monogram instead of a photo | A portrait photograph | Nothing about my appearance is published and the page stays light; but the page is less personal at first sight |
| 3 | Store contact messages in a protected file | E-mail through PHP mail() or a third-party form service | Works on the free host (mail() is disabled there) and sends no data to a third party; but I must open the File Manager to read messages and get no notification |
| 4 | Hand-written CSS, no framework | Bootstrap or Tailwind | No unused CSS and full control of the look, so the site is not template-like; but I write the responsive rules myself |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Unbounded (font, Google Fonts) | Headings | SIL Open Font License 1.1 |
| Onest (font, Google Fonts) | Body text | SIL Open Font License 1.1 |
| JetBrains Mono (font, Google Fonts) | Labels and small technical text | SIL Open Font License 1.1 |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `25d0fe9` ("tsis-01: first AI output, unchanged")

Generated by a Claude Opus 5.5 sub-agent started from my Claude agent session; the prompt gave it the
requirements of §2, the approved design (Design canvas "TSIS 01 — Personal Website Design") and the
constraints. Its full reply is Exchange 2 in ai-evidence.md.

The exact initial prompt:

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

**Risks I saw in the first output (CP3):** the `.htaccess` rules (HTTPS redirect, 404, headers) were
never run on Apache, only on `php -S`, so they must be checked on InfinityFree; the Tajik texts are
machine-written and must be proofread by me; Google Fonts may not contain every Tajik letter; the
contact page says "sent" although the message is only stored; long words were broken by CSS hyphenation
("stu-dent") in the English H1.

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Searched every PHP function, CSS rule group and JS handler for a caller (`grep -rhow`): all functions are used; removed the CSS `hyphens: auto` rule, which split "stu-dent" in the English H1 |
| Placeholder text | `grep -rniE "lorem|todo|john doe|placeholder"` found none; the third project card is a deliberate, translated "coming soon" card (AC-07) |
| Fabricated claims | Read all 159 keys of en.json against my facts: no invented awards, jobs or projects. Fixed: "Your message has been sent" (it is stored, not sent) → "received" in tg/ru/en; restored "(native)" after Tajik in the profile card; added the list of omitted details to the Privacy page (AC-11) |
| Exposed secrets | `grep -rnE "sk-|ghp_|AKIA|password|api[_-]?key|secret" site` found only one README line telling me to use the FTP password from the hosting panel (an instruction, no value); no credentials, .env or keys; the checker's W2 passes |
| Unnecessary packages | none found: no package.json, composer.json or vendor folder; no CSS or JS framework; only Google Fonts are loaded |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Main navigation: Home (`nav.home`) | navigation | Басты бет | Главная | Home |
| Main navigation: About (`nav.about`) | navigation | Мен туралы | Обо мне | About |
| Main navigation: Projects (`nav.projects`) | navigation | Жобалар | Проекты | Projects |
| Main navigation: Contact (`nav.contact`) | navigation | Байланыс | Контакты | Contact |
| Mobile menu button (`nav.menu`) | navigation | Мәзір | Меню | Menu |
| Home button to projects (`home.cta_projects`) | button | Жобаларымды көру | Мои проекты | See my projects |
| Contact form submit button (`form.submit`) | button | Хабарламаны жіберу | Отправить | Send message |
| Validation: name (`err.name`) | validation | Атыңызды енгізіңіз (2–80 таңба). | Введите имя (от 2 до 80 символов). | Please enter your name (2–80 characters). |
| Validation: e-mail (`err.email`) | validation | Дұрыс электрондық пошта мекенжайын енгізіңіз. | Введите корректный адрес электронной почты. | Please enter a valid e-mail address. |
| Validation: message length (`err.message`) | validation | 10–1000 таңбадан тұратын хабарлама жазыңыз. | Напишите сообщение длиной от 10 до 1000 символов. | Please write a message of 10–1000 characters. |
| Confirmation after sending (`contact.sent`) | validation | Рақмет! Хабарламаңыз қабылданды. Сізге электрондық пошта арқылы жауап беремін. | Спасибо! Ваше сообщение получено. Я отвечу вам по электронной почте. | Thank you! Your message has been received. I will reply by e-mail. |
| Home page title (`home.title`) | metadata | Мұхаммад — KBTU-дың ақпараттық жүйелер студенті | Мухаммад — студент направления «Информационные системы» в КБТУ | Muhammad — Information Systems student at KBTU |
| Home meta description (`home.description`) | metadata | Алматыдағы KBTU-дың ақпараттық жүйелер мамандығының екінші курс студенті Мұхаммадтың жеке сайты. | Личный сайт Мухаммада, студента второго курса направления «Информационные системы» в КБТУ, Алматы. | Personal website of Muhammad, a second-year Information Systems student at KBTU in Almaty. |
| About lead sentence (`about.lead`) | content | Мен — Мұхаммад, Алматыдағы KBTU-дың (Қазақстан-Британ техникалық университеті) ақпараттық жүйелер мамандығының екінші курс студентімін. | Меня зовут Мухаммад, я студент второго курса направления «Информационные системы» в КБТУ (Казахстанско-Британский технический университет) в Алматы. | I'm Muhammad, a second-year Information Systems student at KBTU (Kazakh-British Technical University) in Almaty. |
| 404 heading (`notfound.h1`) | content | Бет табылмады | Страница не найдена | Page not found |
| Privacy: omitted details (`privacy.omitted`) | content | Мен өз суретімді, туған қаламды, мектебімді, электрондық пошта мекенжайымды, телефон нөмірімді, үй мекенжайымды, студенттік ID нөмірімді және бағаларымды жарияламаймын. | Я не публикую своё фото, родной город, школу, адрес электронной почты, номер телефона, домашний адрес, номер студенческого билета и оценки. | I do not publish my photo, hometown, school, e-mail address, phone number, home address, student ID or grades. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | The switch in the header of every page links to the same script with only ?lang=kk/ru/en (`lang_url()` in includes/i18n.php uses the current script name), the server renders that page in the chosen language and stores it in the cookie "lang"; tests T-02 and T-03 |
| `lang` attribute per language | `<html lang="kk">`, `<html lang="ru">`, `<html lang="en">`, written by the server from current_lang(); the switch links also carry hreflang and lang; test T-12 |
| UTF-8 and Kazakh letters checked on the deployed site | Yes, on https://muhammad-portfolio.infinityfreeapp.com: every page declares utf-8 and the Kazakh pages show ә ғ қ ң ө ұ ү і correctly in Unbounded and Onest (T-12; evidence/live-mobile-home-kk.jpg) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | NFR-05 | T-11 | PASS |
| AC-02 | FR-01, FR-06, FR-07, FR-08, FR-11 | T-01, T-15 | PASS |
| AC-03 | FR-02, FR-05 | T-02 | PASS |
| AC-04 | FR-03 | T-03 | PASS |
| AC-05 | FR-06 | T-15 | PASS |
| AC-06 | FR-07 | T-05 | PASS |
| AC-07 | FR-07 | T-15 | PASS |
| AC-08 | FR-09 | T-06 | PASS |
| AC-09 | FR-10 | T-07 | PASS |
| AC-10 | NFR-01, NFR-02 | T-04 | PASS |
| AC-11 | FR-11, NFR-04 | T-13 | PASS |
| AC-12 | FR-04, NFR-07 | T-14 | PASS |
| AC-13 | FR-12 | T-10 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed. Automated in `tests/site_test.py`
(`python3 tests/site_test.py --base <url> --axe <axe.min.js>`). First run: 11 PASS, 3 FAIL (T-06, T-08,
T-12), fixed in commits 9bd05a0 and 75ed8a1 (ai-evidence.md, Exchanges 3–5); the results below are the
run after the review fixes (824d2f5).

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | From each of the 5 main pages follow every main-menu link | Each target shows its own h1 | 25 links followed from 5 pages, every h1 as expected | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-02 | language switching | Open /projects.php?lang=en, click ҚАЗ | Still /projects.php, html lang="kk", h1 from kk.json | path=/projects.php, lang=kk, h1 "Жобалар" | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-03 | language switching | Open /about.php?lang=ru, then /index.php without ?lang | Russian page; cookie lang HttpOnly, SameSite=Lax, 1 year | lang=ru, Russian nav labels, cookie lang=ru HttpOnly, Lax, 365 days | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-04 | responsive layout | 5 pages at 320, 360, 768, 1024, 1440 px; at 360 px open the menu | No horizontal scroll; menu button toggles aria-expanded and shows 5 links | 25 combinations without horizontal scroll; aria-expanded false→true, 5 links visible | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-05 | links | Collect every link on all pages in 3 languages and request internal ones | Internal links 200; new-tab links have noopener noreferrer | 30 anchors, 21 internal URLs all 200, 3 new-tab links with noopener noreferrer | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-06 | forms | /contact.php?lang=kk: empty name, e-mail "abc", click Send; again with JavaScript off | Blocked; both fields aria-invalid and Kazakh errors; nothing stored | Blocked with JS and by the server without JS; Kazakh err.name and err.email; log unchanged (first run FAIL: lost click, fixed) | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-07 | forms | Valid name, e-mail and 20-character message, Send | Redirect to ?sent=1, confirmation, empty fields, one stored line | Redirect to /contact.php?sent=1, en confirmation, fields empty, 1 line stored (then removed) | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-08 | accessibility | Run axe-core 4.14 on 6 pages in en and kk | No serious or critical violation | 12 runs, no serious or critical violations (first run FAIL: label-content-name-mismatch, fixed) | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-09 | browser compatibility | Home page and the ҚАЗ language switch in desktop Chrome and Chrome with the Pixel 7 profile | Loads, switch works, no console errors | Works in both, no console errors; Firefox and Safari not available in this environment | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-10 | error handling | Request /404.php?lang=ru (locally; /abc on the live site, see §9.2) | Status 404, html lang="ru", link to Home | HTTP 404, lang=ru, 1 Home link | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-11 | deployed-site | Request http://<host>/ without following redirects, then https://<host>/ | 301 to https, then 200 | http://…/about.php?lang=ru ended on https://…/about.php?lang=ru (lang=ru), no certificate warning; HSTS max-age=31536000 sent. httpstatus.io saw 200 with 0 redirects because InfinityFree answers non-browser clients with its JavaScript bot check, so the server's own 301 could only be seen through a browser | PASS | Live: https://muhammad-portfolio.infinityfreeapp.com, Claude browser pane (Chromium) at 1280×800 and 375×812, 2026-12-08 |
| T-12 | deployed-site | 6 pages × 3 languages on the live site | 200 (404 page: 404), right lang, utf-8, translated title, Kazakh letters (ә ғ қ ң ө ұ ү і) | 18/18 combinations: 200 (404 page: 404), html lang = kk/ru/en, meta charset utf-8, translated title; kk pages together contain ә ғ қ ң ө ұ ү і (7–8 per page); /abc?lang=ru → 404 in Russian after the fix in e604b69 (first live run: English, FAIL) | PASS | Live: https://muhammad-portfolio.infinityfreeapp.com, Claude browser pane (Chromium) at 1280×800 and 375×812, 2026-12-08 |
| T-13 | privacy | Search the visible text of 18 pages for excluded data | None of Vahdat/Ваҳдат, Balami, gmail, +7, +992, 25B; privacy.omitted present | 18 pages, none found; omitted-details sentence present in kk, ru, en | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-14 | maintainability | Change "about.h1" in ru.json, reload /about.php?lang=ru, restore | New text shows without any HTML change | h1 "Обо мне (тест T-14)", ru.json restored byte-for-byte | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |
| T-15 | content | Read About and Projects in en | All facts, interests, hobbies, plans; 3 cards, 3rd "coming soon" | 22 required items present; 3 cards, card 3 = "The next project will appear here." | PASS | Local: php -S (PHP 8.3), Chrome 158 headless via Playwright, Linux, 2026-12-08 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Lighthouse 12.8.2 (local, Chrome headless) | Performance, accessibility, best practices, SEO of 5 pages (404 not scored: Lighthouse refuses a 404 status) | 100 / 100 / 100 / 100 on every page; LCP 1.4 s; 23–26 KiB per page (Google Fonts were blocked in the test sandbox, so font bytes are not included) |
| W3C Nu HTML Checker (vnu.jar, via html5validator) | 18 rendered pages (6 × kk/ru/en) | First run: 18 errors (spaces in the favicon data: URL) and 36 aria-label warnings; after fixes: 0 errors, 0 warnings |
| axe-core 4.14.1 (in T-08) | WCAG A/AA rules on 6 pages in en and kk | First run: label-content-name-mismatch (serious) on every page; after fixes: no serious or critical violations |
| Link check (T-05) | Every link on 18 pages | 21 internal URLs, all HTTP 200; external links rel="noopener noreferrer" |
| php -l and JSON key parity | Syntax of every PHP file; same keys in kk/ru/en | No syntax errors; 159 identical keys |

```text
$ lighthouse http://127.0.0.1:8000/index.php?lang=tg --only-categories=performance,accessibility,best-practices,seo
index    {'performance': 100, 'accessibility': 100, 'best-practices': 100, 'seo': 100}  LCP 1.4 s  Total size was 26 KiB
about    {'performance': 100, 'accessibility': 100, 'best-practices': 100, 'seo': 100}  LCP 1.4 s  Total size was 25 KiB
projects {'performance': 100, 'accessibility': 100, 'best-practices': 100, 'seo': 100}  LCP 1.4 s  Total size was 24 KiB
contact  {'performance': 100, 'accessibility': 100, 'best-practices': 100, 'seo': 100}  LCP 1.4 s  Total size was 26 KiB
privacy  {'performance': 100, 'accessibility': 100, 'best-practices': 100, 'seo': 100}  LCP 1.4 s  Total size was 23 KiB

$ html5validator --root rendered/ --format text     (first run, before the fix)
Error: Bad value  for attribute "href" on element "link": Illegal character in scheme data: space is not allowed.   (x18, line 14)
$ java -jar vnu.jar --skip-non-html rendered/       (after commit 824d2f5)
(no output) exit 0

$ python3 tests/site_test.py --base http://127.0.0.1:8000 --axe axe.min.js     (after commit 824d2f5)
T-08 | PASS | 12 page/language runs, no serious or critical violations
SUMMARY | 15 tests: 14 PASS, 0 FAIL, 1 SKIP | base http://127.0.0.1:8000
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | done | .htaccess 301 redirect to https (honours InfinityFree's X-Forwarded-Proto) and HSTS; test T-11 on the live site |
| Input validation | done | Browser and server checks (name 2–80, valid e-mail via filter_var, message 10–1000, CRLF counted as one character); non-string or invalid UTF-8 rejected; CSRF token; honeypot; 1 message per visitor per minute and a 1 MB log cap; T-06, T-07, review R-01/R-04 |
| Secret handling | done | No credentials, keys or .env anywhere in the repository (checker W2; grep in §5.2); the hosting password is typed only by me in the browser and never committed |
| Authentication (`none`, or the threat model) | none | The site has no login; there is no private content to protect. The only stored data (messages) is outside the web: data/.htaccess and a root rewrite deny it |
| Graceful failure | done | A failed write shows a translated error (err.store) instead of a crash; missing translation keys fall back to English; unknown URLs get the translated 404 page; the menu works even if main.js fails (R-02); no images that can break |
| Backup of source files | done | Every change is committed to GitHub (branch tsis-01, PR #16); the deployed files are a copy of tsis-01/site at the release tag |

---

## 8. Task 7 — AI workflow and agentic review

> **Disclosure.** The decisions in §8.3 were proposed by the assistant with its reasons and the
> evidence. I asked the assistant to make these decisions itself (my message of 8 Dec 2026),
> so they are the assistant's decisions, not mine; I must still be able to explain each one at the defence. They are listed in AI_USAGE.md.

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Every prompt after planning quoted the IDs and text of FR-01..FR-12 and NFR-01..NFR-07 (Exchange 2) or pointed to report.md §2.2–2.3 with the acceptance criteria AC-01..AC-13 (Exchanges 3, 6) |
| Repository map | The paths of the site files (pages, includes/, lang/, assets/, .htaccess, data/) and of tests/site_test.py, the working folder and the files allowed to change (Exchanges 2–6) |
| Constraints | Free InfinityFree hosting (PHP, Apache, mail() disabled), no frameworks or new dependencies, every text in lang/*.json, facts only from my list, private details never published, no git in the sub-agents |
| Relevant files | The failing test output, the validator line and the exact markup in question (Exchanges 4, 5); the design tokens and layout of the approved design canvas (Exchange 2); the last test result for the reviewer (Exchange 6) |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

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

The reviewer was a separate sub-agent that had not written the code; its complete answer is Exchange 6
in ai-evidence.md. Every finding acted on was re-checked first (commands and results in the Evidence column).

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | R-01: limit how many messages can be stored (disk could be filled by a bot) | accepted | Free hosting has a small quota; a 1 MB cap and one message per visitor per minute (hashed IP) stop a flood | 824d2f5 includes/contact_store.php; two posts in a row: 1st → ?sent=1, 2nd → "Please wait a minute…" |
| 2 | R-02: the mobile menu is dead if main.js fails to load | accepted | NFR-01 says links must stay reachable without JS; the js class is now set by main.js itself | 824d2f5; main.js blocked in Chrome at 360 px → nav links visible: True |
| 3 | R-03: form field borders 1.97:1, WCAG 1.4.11 needs 3:1 | accepted | NFR-03 (WCAG AA); new --field-border #6B7A95 | 824d2f5 style.css; T-08 PASS |
| 4 | R-04: browser and server count line breaks differently | accepted | A valid 999-character message could be refused by the server (FR-09) | 824d2f5 post_field() normalises CRLF to LF |
| 5 | R-05, R-07, R-08, R-11: HSTS and CSP headers, strict session mode, hide X-Powered-By and deny .md/.log, hide the decorative arrow from screen readers | accepted | Cheap hardening matching NFR-05 and NFR-03; CSP needs no inline script after R-02 | 824d2f5 .htaccess, contact_store.php, style.css; vnu 0 errors |
| 6 | R-09: focus order on mobile; the reviewer said to move the language nav before the main nav in the DOM | corrected | Moving it in the DOM would break the focus order on desktop, where the language switch is on the right; instead the mobile CSS puts the switch after the opened menu, so DOM, focus and visual order match on both | 824d2f5 style.css; Tab order at 360 px: Home, About, Projects, Contact, Privacy, ТОҶ, РУС, ENG |
| 7 | R-12: add a retention period and self-host the fonts | corrected | Retention sentence added in all three languages; self-hosting three font families was not done now (disclosed on the Privacy page; listed as a known limitation) | 824d2f5 lang/*.json privacy.messages.text |
| 8 | R-13: move language names out of the JSON files into a PHP map | rejected | FR-04 requires all interface text in lang/*.json; a fourth language is not planned, so the duplication of 6 endonyms is acceptable | report §2.2 FR-04 |
| 9 | R-14, R-15: generate cards and lists from arrays, add a router.php for local runs, drop the AC table from AGENTS.md | rejected | Working, tested code close to the deadline; a router.php would be a file that is never used in production; the 404 path is tested on the live site instead (§9.2) | 14 PASS / 0 FAIL locally; §9.2 |
| 10 | Exchange 3 (testing): T-12 should demand all six Tajik letters on every page | rejected | Short pages have no word with ғ or ӯ; the check now requires the six letters across all Tajik pages | 75ed8a1 tests/site_test.py; T-12 PASS |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://muhammad-portfolio.infinityfreeapp.com |
| Final commit | e604b69 |
| Release tag | tsis-01-release |
| Launch date | 2026-12-08 |
| Hosting limitations | InfinityFree free plan: a shared, system-wide certificate for free subdomains (no own certificate); a JavaScript bot check in front of the site (non-browser tools and some link checkers get a 200 challenge page, and the first visit may add `&i=1` to the URL); 403 pages come from errors.infinityfree.net; possible downtime and daily limits; files uploaded through the web File Manager |
| Known limitations | Only Chrome/Chromium tested (no Firefox or Safari); Google Fonts are loaded from Google (disclosed on the Privacy page); messages are only stored, with no e-mail notification; Kazakh texts are machine-written and depend on a Kazakh speaker's review (§6.2); the third project card is empty until a real project exists |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | 6 pages × kk/ru/en: status, lang, charset and translated title correct (T-12); the switch keeps the page (ҚАЗ/РУС/ENG on Home, About, Projects, Contact); /abc?lang=ru first showed the 404 page in English — fixed in e604b69, then Russian |
| Every navigation path | PASS | All five menu links and the footer links from each page; the 404 page links back to Home; the mobile menu opens and lists all five pages (evidence/live-mobile-menu-open-kk.jpg) |
| Every asset (images, fonts, styles) | PASS | style.css and main.js 200; fonts Unbounded, Onest and JetBrains Mono loaded (document.fonts); inline SVG favicon and ornament shown; /data/ and /includes/ answer 403 |
| Every form | PASS | Kazakh: empty name and "abc" → both fields aria-invalid with Kazakh errors, no submission; English: valid test message → contact.php?sent=1, confirmation, empty fields (evidence/live-mobile-contact-*.jpg) |
| Mobile layout | PASS | 375 px: no horizontal scroll on Home, About, Projects, Privacy and 404 (scrollWidth 375 = innerWidth); desktop 1280 px screenshots in evidence/ |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 (passes in the checker) | Not a checker FAIL, but stated here: I used a paid Claude plan, not a free one; L1 passes only because §1 contains the word "free" in "not a free plan" |
| L8 | §6.2 "how I reviewed the translations" is filled only after a Kazakh-speaking classmate has checked the Kazakh texts and I have checked the Russian ones |
| L11 | §7.4 needs a real test with another person on the live site; it is filled after that test |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

At the beginning, I wanted to create a personal website where people could learn about me, my education, my interests and my future plans. I wanted the design to look modern, simple and professional. I chose a dark theme with orange details because I liked this style. Before starting the implementation, the assistant prepared a sitemap, desktop and mobile wireframes, a use-case diagram, a component diagram and a sequence diagram, and I reviewed and approved them. During the project, I also changed one important requirement. At first, the website was planned in Tajik, Russian and English, but I changed Tajik to Kazakh because I needed to include Kazakh on my final website. I learned that changing requirements during development takes extra time and requires checking different parts of the project again.

I used Claude AI to help me build the website with PHP, HTML, CSS and JavaScript. The first generated version was not perfect. For example, the contact form showed that a message was sent, but actually it was only stored on the server. There were also small text mistakes, such as missing the word “(native)” after Tajik and breaking the word “student” with a hyphen. I understood that AI can make mistakes even when the code looks correct. These problems were found and fixed with the assistant, and I checked the result. During the first testing run, 11 tests passed and 3 failed. One problem was that the Send button did not work correctly on the first click because an error message moved the button. There was also an accessibility problem, and one test was too strict about special letters, so the test itself was changed. After fixing them, the final local test result was 14 PASS, 0 FAIL and 1 SKIP, and after the launch all 15 tests passed.

I used GitHub to save my work and follow the development process. I created a separate branch called tsis-01 and opened Pull Request #16. I also used different commits for the requirements, design, implementation, testing and final changes. Claude helped me write code, check files and review the project. I also used a separate AI reviewer to check security, accessibility and code quality without changing the files. The review suggested several improvements, including better contact form protection, mobile navigation and accessibility. Some suggestions were accepted, some were corrected and others were rejected. I learned that AI tools can help with different parts of software development, but their suggestions still need evidence and checking. I have not completed the manual test with a classmate yet, so this part is still unfinished.

Finally, I deployed my website on InfinityFree using a free subdomain. All six pages were tested in three languages on the real hosting. One problem appeared with the 404 page because it ignored the selected language and showed English. This problem was corrected and tested again. There are still some limitations. For example, I tested only Chrome and Chromium, Google Fonts are loaded from an external service, and contact messages are stored without e-mail notifications. Also, the Kazakh translations still need to be checked by a Kazakh-speaking person, and the third project card is still empty. If I had one more week, I would first test the website in Firefox and Safari and check the Kazakh translations. The most important thing I learned is that AI makes development faster, but it cannot replace testing, checking and understanding the code. This experience will help me in my future goal of becoming a software engineer and starting my own company.
