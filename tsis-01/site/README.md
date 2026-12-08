# muhammad. — personal website (v1)

A small trilingual (Kazakh / Russian / English) personal website for Muhammad,
a 2nd-year Information Systems student at KBTU, Almaty. It is built in plain
PHP, HTML, CSS and JavaScript — no frameworks, no database, no build step —
through a documented AI-assisted engineering process for the KBTU course
*AI-Driven Software Engineering*.

## What is inside

```
site/
├── index.php          Home
├── about.php          About
├── projects.php       Projects
├── contact.php        Contact form + GitHub link
├── privacy.php        Privacy
├── 404.php            Not found (sends HTTP 404)
├── .htaccess          HTTPS redirect, 404 page, no listings, security headers
├── includes/
│   ├── i18n.php           current_lang(), t(), lang_url(), e()
│   ├── header.php         <head>, skip link, header, nav, language switch
│   ├── footer.php         footer, closes the page
│   └── contact_store.php  session, CSRF, validation, saving messages
├── lang/
│   ├── kk.json  ru.json  en.json   every interface string (same keys)
├── assets/
│   ├── css/style.css   theme ("night ink"), colours as CSS custom properties
│   └── js/main.js      mobile menu + client-side form validation
└── data/
    └── .htaccess       denies web access; messages.log is created here
```

Language: chosen with `?lang=kk|ru|en`, remembered in the cookie `lang`
(1 year, path `/`, SameSite=Lax, HttpOnly). Default: English.

Contact messages are appended as one JSON line each to `data/messages.log`:
`{"time": ..., "lang": ..., "name": ..., "email": ..., "message": ...}`.

## Run locally

Requires PHP 8.0 or newer (the `mbstring` extension is used when present).

```bash
cd site
php -S localhost:8000
```

Open <http://localhost:8000/>. The built-in server ignores `.htaccess`, so the
HTTPS redirect, the custom 404 for unknown URLs and the security headers only
apply on Apache.

Checks:

```bash
for f in $(find . -name '*.php'); do php -l "$f"; done
for f in lang/*.json; do python3 -m json.tool "$f" > /dev/null && echo "$f OK"; done
```

## Deploy to InfinityFree

1. In the InfinityFree control panel, create the hosting account and enable the
   free SSL certificate for the domain **first** — `.htaccess` forces HTTPS, so
   without a certificate visitors would get a browser warning.
2. Upload the **contents** of `site/` (not the folder itself) into `htdocs/`:
   - **FTP** (e.g. FileZilla): use the FTP host, username and password from the
     control panel; turn on *Server → Force showing hidden files* so the two
     `.htaccess` files are uploaded too.
   - **File Manager** (online): open `htdocs/`, upload the files and folders,
     keeping the same structure.
3. Make sure `htdocs/data/` is writable by PHP (permission `755` normally
   works on InfinityFree). Check that `https://your-domain/data/messages.log`
   returns *403 Forbidden*.
4. Open the site, switch languages, send a test message, and check that
   `data/messages.log` appeared (read it through FTP / File Manager only).

The site expects to live at the domain root (`/`), because links and
`ErrorDocument 404 /404.php` use root-relative paths.

## Licences

- **Fonts** (loaded from Google Fonts): Unbounded, Onest and JetBrains Mono —
  all under the SIL Open Font License 1.1.
- **Icons / ornament**: hand-written inline SVG, part of this project.
- **Code and content**: © 2026 Muhammad. No open-source licence has been chosen
  yet; add a `LICENSE` file if others should be allowed to reuse the code.
