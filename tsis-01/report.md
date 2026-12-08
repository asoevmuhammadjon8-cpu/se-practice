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
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Tajik (`tg`, my mother tongue / native language, in place of Kazakh, which I do not speak), Russian (`ru`), English (`en`) |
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
| Target audience | The course teacher who grades the work, classmates at KBTU, and future employers or collaborators in IT. They may read Tajik, Russian or English. |
| User goals | Learn quickly who Muhammad is, what he studies, what he is interested in and what he has built; contact him safely. |
| Scope | A three-language site (tg, ru, en): Home, About, Projects, Contact, Privacy and 404 pages, a language switch and a validated contact form, hosted free on an InfinityFree subdomain over HTTPS. |
| Constraints | HTML/CSS, vanilla JavaScript and small PHP templates only (InfinityFree runs PHP); texts in lang/tg.json, ru.json and en.json. No paid services, no authentication, no framework, no database. Only true facts that I approved. |
| Risks | Tajik translations may be wrong because tools support Tajik poorly; the free host may add limits or downtime; PHP mail() is disabled on InfinityFree, so messages are stored on the server instead of e-mailed. |
| Exclusions | No photo, hometown, previous school, personal e-mail, phone, home address, student ID, grades or documents. No LinkedIn, no Kazakh version, no login, no CMS, no analytics or tracking cookies. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site has six pages: Home, About, Projects, Contact, Privacy and 404. All but 404 are reachable from the main navigation. |
| FR-02 | Every page has a tg / ru / en language switch. Choosing a language reloads the same page in that language. |
| FR-03 | The chosen language is remembered in a cookie and used on the next visit; the default is en. |
| FR-04 | All interface text (navigation, buttons, headings, form labels, validation messages, title and meta description) comes from the matching lang/*.json file; no interface string is hard-coded in the templates. |
| FR-05 | Every page sets `<html lang>` to tg, ru or en for the language shown, and declares `<meta charset="utf-8">`. |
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
| US-02 | As a Tajik-speaking visitor, I want to switch the site to Tajik on any page and stay on that page, so that I can read it in my mother tongue. |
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
| AC-03 | US-02 | A visitor is on the Projects page in English | They choose ТОҶ in the language switch | The Projects page is shown in Tajik and `<html lang>` is "tg" |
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
| Page skeleton and navigation for all six pages | US-01, US-09; FR-01, FR-12 | must | 1 | to do |
| i18n with tg/ru/en JSON files, language switch and lang attribute | US-02, US-08; FR-02, FR-04, FR-05; NFR-07 | must | 1 | to do |
| About page content (education, interests, hobbies, plans) | US-01, US-03; FR-06 | must | 1 | to do |
| Projects page with three cards and the GitHub link | US-04; FR-07 | must | 1 | to do |
| Responsive layout and mobile menu | US-06; NFR-01, NFR-02 | must | 1 | to do |
| Contact form with translated validation, confirmation and storage | US-05; FR-08, FR-09, FR-10; NFR-05 | must | 2 | to do |
| Privacy page and privacy audit of all languages | US-07; FR-11; NFR-04 | must | 2 | to do |
| Deploy to InfinityFree with HTTPS and HTTP redirect | US-01; NFR-05 | must | 2 | to do |
| Accessibility and performance pass (Lighthouse, contrast, keyboard) | US-01, US-06; NFR-03, NFR-06 | should | 2 | to do |
| Remember the chosen language in a cookie | US-02; FR-03 | could | 2 | to do |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | CP1_DATE | CP1_HASH | none | Branch tsis-01 created from the starter kit; §1 setup, §2 requirements, stories, backlog and §3 content and privacy written; PR opened |
| CP2 Design | CP2_DATE | CP2_HASH | none | CP2_WHAT |
| CP3 Prototype | CP3_DATE | CP3_HASH | none | CP3_WHAT |
| CP4 Quality | CP4_DATE | CP4_HASH | none | CP4_WHAT |
| CP5 Launch | CP5_DATE | CP5_HASH | none | CP5_WHAT |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **tg / ru / en:** `yes` when that
language version exists (`n/a` for an image without text). (Tajik replaces Kazakh: see §1.)

| Item | tg | ru | en | Source and owner | Licence or permission |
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
| Bias in generated text | Generated text could exaggerate ("expert", "passionate leader") or translate stiffly | Neutral, factual wording; I reviewed the Tajik and Russian texts myself (§6.2) |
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

Every page exists in three languages through ?lang=tg | ru | en (and the "lang" cookie);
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
| Language switching | includes/i18n.php picks the language from ?lang, then the "lang" cookie, then en; the switch links point to the same page with ?lang=tg/ru/en, so the visitor stays on that page; the server writes `<html lang>`, the title and the meta description in that language; a missing key falls back to English. |
| Storage | No database. Texts live in lang/tg.json, ru.json and en.json; the chosen language in a first-party cookie; contact messages are appended as JSON lines to data/messages.log, which .htaccess denies to the web; I read them in the InfinityFree File Manager. |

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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
