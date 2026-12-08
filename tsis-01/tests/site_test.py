#!/usr/bin/env python3
"""
site_test.py - end-to-end tests for the trilingual personal website (TSIS #01).

    python3 tests/site_test.py --base http://127.0.0.1:8000
    python3 tests/site_test.py --base http://127.0.0.1:8000 --only T-01,T-05
    python3 tests/site_test.py --base http://127.0.0.1:8000 \
        --axe /home/claude/work/tools/node_modules/axe-core/axe.min.js

Requirements: Python 3 standard library + Playwright for Python, Chrome at /usr/bin/google-chrome.
Output: one line per test "T-NN | PASS|FAIL|SKIP | observed result", then a summary line.
Exit code 1 if any test FAILs, otherwise 0.

The tests never change the website, except T-14 (temporarily edits lang/ru.json and restores it
byte-for-byte) and T-07 (removes the one line it adds to data/messages.log). Both need the site
folder next to this script and therefore run only against a local base URL.
"""

import argparse
import http.client
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = "/usr/bin/google-chrome"
SITE_DIR = Path(__file__).resolve().parent.parent / "site"
LANG_DIR = SITE_DIR / "lang"
MESSAGES_LOG = SITE_DIR / "data" / "messages.log"

LANGS = ["kk", "ru", "en"]
# page key -> path; the five main pages appear in the main navigation in this order
MAIN_PAGES = {
    "home": "/index.php",
    "about": "/about.php",
    "projects": "/projects.php",
    "contact": "/contact.php",
    "privacy": "/privacy.php",
}
ALL_PAGES = dict(MAIN_PAGES, notfound="/404.php")
TITLE_KEYS = {
    "home": "home.title", "about": "about.title", "projects": "projects.title",
    "contact": "contact.title", "privacy": "privacy.title", "notfound": "notfound.title",
}
KAZAKH_LETTERS = ["ә", "ғ", "қ", "ң", "ө", "ұ", "ү", "і"]
FORBIDDEN = ["Vahdat", "Ваҳдат", "Вахдат", "Balami", "Баламӣ", "gmail", "@gmail",
             "+7", "+992", "25B"]
SE_PRACTICE_URL = "https://github.com/asoevmuhammadjon8-cpu/se-practice"


class Skip(Exception):
    """Raised by a test that cannot run against this base URL."""


# ---------------------------------------------------------------- helpers

def load_dict(lang):
    """Return the translation dictionary lang/<lang>.json as a dict."""
    with open(LANG_DIR / (lang + ".json"), encoding="utf-8") as f:
        return json.load(f)


def expected_h1(d, page):
    """The <h1> text a page should show, built from a dictionary."""
    if page == "home":
        return d["home.h1.before"] + d["home.h1.highlight"] + d["home.h1.after"]
    if page == "notfound":
        return d["notfound.h1"]
    return d[page + ".h1"]


def norm(text):
    """Collapse whitespace so that DOM text can be compared with dictionary text."""
    return re.sub(r"\s+", " ", text or "").strip()


def is_local(base):
    host = urllib.parse.urlsplit(base).hostname or ""
    return host in ("127.0.0.1", "localhost", "::1")


def http_status(url):
    """Status code of a GET request (redirects followed)."""
    try:
        with urllib.request.urlopen(url, timeout=15) as resp:
            return resp.status
    except urllib.error.HTTPError as err:
        return err.code


def goto(page, url):
    """Open a URL and return the HTTP response (DOMContentLoaded is enough: main.js is deferred)."""
    return page.goto(url, wait_until="domcontentloaded", timeout=30000)


def h1_text(page):
    return norm(page.locator("h1").first.text_content())


def html_lang(page):
    return page.evaluate("document.documentElement.lang")


def main_text(page):
    return norm(page.locator("main").text_content())


# ---------------------------------------------------------------- tests

def t01_navigation(ctx):
    """T-01: every main-navigation link on every main page leads to the expected page (en)."""
    en = ctx.dicts["en"]
    page = ctx.new_page()
    problems, checked = [], 0
    for src_key, src_path in MAIN_PAGES.items():
        goto(page, ctx.base + src_path + "?lang=en")
        links = page.locator("nav.site-nav a")
        hrefs = [links.nth(i).get_attribute("href") for i in range(links.count())]
        if len(hrefs) != 5:
            problems.append("%s: %d nav links" % (src_path, len(hrefs)))
        for i, href in enumerate(hrefs):
            goto(page, ctx.base + src_path)  # cookie keeps en
            page.locator("nav.site-nav a").nth(i).click()
            page.wait_for_load_state("domcontentloaded")
            target_key = [k for k, p in MAIN_PAGES.items() if p == href]
            want = expected_h1(en, target_key[0]) if target_key else "(unknown target %s)" % href
            got = h1_text(page)
            checked += 1
            if got != want:
                problems.append("%s -> %s: h1=%r, expected %r" % (src_path, href, got, want))
    page.context.close()
    if problems:
        return False, "; ".join(problems)
    return True, "%d nav links followed from 5 pages, every h1 as expected" % checked


def t02_switch_to_tajik(ctx):
    """T-02 [AC-03]: the ҚАЗ link keeps the page and switches to Kazakh."""
    kk = ctx.dicts["kk"]
    page = ctx.new_page()
    goto(page, ctx.base + "/projects.php?lang=en")
    page.locator(".lang-switch a[hreflang='kk']").click()
    page.wait_for_load_state("domcontentloaded")
    path = urllib.parse.urlsplit(page.url).path
    lang, h1 = html_lang(page), h1_text(page)
    page.context.close()
    ok = path == "/projects.php" and lang == "kk" and h1 == kk["projects.h1"]
    msg = "path=%s, html lang=%s, h1=%r (expected %r)" % (path, lang, h1, kk["projects.h1"])
    return ok, msg


def t03_language_remembered(ctx):
    """T-03 [AC-04]: the chosen language is remembered by the 'lang' cookie."""
    ru = ctx.dicts["ru"]
    page = ctx.new_page()
    goto(page, ctx.base + "/about.php?lang=ru")
    goto(page, ctx.base + "/index.php")
    lang = html_lang(page)
    labels = [norm(t) for t in page.locator("nav.site-nav a").all_text_contents()]
    want_labels = [ru["nav." + k] for k in MAIN_PAGES]
    cookies = [c for c in page.context.cookies() if c["name"] == "lang"]
    page.context.close()

    problems = []
    if lang != "ru":
        problems.append("html lang=%s" % lang)
    if labels != want_labels:
        problems.append("nav labels %s, expected %s" % (labels, want_labels))
    if not cookies:
        problems.append("no 'lang' cookie")
        cookie_msg = "no cookie"
    else:
        c = cookies[0]
        lifetime_days = (c["expires"] - time.time()) / 86400 if c["expires"] > 0 else 0
        cookie_msg = "cookie lang=%s HttpOnly=%s SameSite=%s lifetime=%.1f days" % (
            c["value"], c["httpOnly"], c["sameSite"], lifetime_days)
        if c["value"] != "ru":
            problems.append("cookie value %s" % c["value"])
        if not c["httpOnly"]:
            problems.append("cookie not HttpOnly")
        if c["sameSite"] != "Lax":
            problems.append("cookie SameSite=%s" % c["sameSite"])
        if not 364 <= lifetime_days <= 366:
            problems.append("cookie lifetime %.1f days" % lifetime_days)
    if problems:
        return False, "; ".join(problems) + " (" + cookie_msg + ")"
    return True, "html lang=ru, nav=%s, %s" % (labels, cookie_msg)


def t04_responsive(ctx):
    """T-04 [AC-10]: no horizontal scrolling at five widths; mobile menu works at 360 px."""
    problems, checked = [], 0
    for width in (320, 360, 768, 1024, 1440):
        page = ctx.new_page(viewport={"width": width, "height": 800})
        for path in MAIN_PAGES.values():
            goto(page, ctx.base + path + "?lang=kk")  # Kazakh has long words
            sw, iw = page.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
            checked += 1
            if sw > iw:
                problems.append("%dpx %s: scrollWidth %d > innerWidth %d" % (width, path, sw, iw))
        page.context.close()

    page = ctx.new_page(viewport={"width": 360, "height": 800})
    goto(page, ctx.base + "/index.php?lang=en")
    button = page.locator("button.menu-toggle")
    links = page.locator("nav.site-nav a")
    btn_visible = button.is_visible()
    before = button.get_attribute("aria-expanded")
    hidden_before = sum(1 for i in range(links.count()) if not links.nth(i).is_visible())
    if btn_visible:
        button.click()
    after = button.get_attribute("aria-expanded")
    visible_after = sum(1 for i in range(links.count()) if links.nth(i).is_visible())
    page.context.close()
    menu_msg = "360px menu: button visible=%s, aria-expanded %s->%s, links hidden before=%d, visible after=%d" % (
        btn_visible, before, after, hidden_before, visible_after)
    if not (btn_visible and before == "false" and after == "true" and visible_after == 5):
        problems.append(menu_msg)
    if problems:
        return False, "; ".join(problems)
    return True, "%d page/width combinations without horizontal scroll; %s" % (checked, menu_msg)


def t05_links(ctx):
    """T-05 [AC-06]: internal links answer 200, new-tab links are safe, se-practice URL is right."""
    page = ctx.new_page()
    anchors = {}  # (href, target, rel) -> first page where it was seen
    for path in ALL_PAGES.values():
        for lang in LANGS:
            goto(page, ctx.base + path + "?lang=" + lang)
            for a in page.evaluate(
                    "Array.from(document.querySelectorAll('a[href]')).map(a => "
                    "[a.getAttribute('href'), a.getAttribute('target') || '', a.getAttribute('rel') || ''])"):
                anchors.setdefault(tuple(a), "%s?lang=%s" % (path, lang))
    page.context.close()

    problems = []
    internal = set()
    base_host = urllib.parse.urlsplit(ctx.base).netloc
    for (href, target, rel), where in anchors.items():
        url = urllib.parse.urljoin(ctx.base + "/", href)
        parts = urllib.parse.urlsplit(url)
        if parts.netloc == base_host and parts.scheme in ("http", "https"):
            internal.add(urllib.parse.urlunsplit(parts._replace(fragment="")))
        if target == "_blank":
            rels = rel.split()
            if "noopener" not in rels or "noreferrer" not in rels:
                problems.append("%s on %s: target=_blank rel=%r" % (href, where, rel))

    statuses = {}
    for url in sorted(internal):
        if urllib.parse.urlsplit(url).path == "/404.php":
            continue
        statuses[url] = http_status(url)
    bad = {u: s for u, s in statuses.items() if s != 200}
    for u, s in bad.items():
        problems.append("%s -> HTTP %s" % (u, s))

    se_links = [h for (h, _, _) in anchors if "se-practice" in h and "/tree/" not in h]
    if not se_links or any(h != SE_PRACTICE_URL for h in se_links):
        problems.append("se-practice link(s): %s" % sorted(set(se_links)))

    if problems:
        return False, "; ".join(problems)
    n_blank = len({a for a in anchors if a[1] == "_blank"})
    return True, "%d distinct anchors; %d internal URLs all HTTP 200; %d target=_blank links with noopener noreferrer; se-practice -> %s" % (
        len(anchors), len(statuses), n_blank, se_links[0])


def _log_snapshot():
    return MESSAGES_LOG.read_bytes() if MESSAGES_LOG.exists() else None


def _invalid_form_state(page, kk):
    """Return a list of problems with the invalid name/e-mail fields on a Kazakh contact page."""
    problems = []
    for field, key in (("name", "err.name"), ("email", "err.email")):
        inv = page.locator("#" + field).get_attribute("aria-invalid")
        err = norm(page.locator("#%s-error" % field).text_content())
        if inv != "true" or err != kk[key]:
            problems.append("%s: aria-invalid=%s error=%r (expected %r)" % (field, inv, err, kk[key]))
    return problems


def t06_form_errors(ctx):
    """T-06 [AC-08]: invalid input is rejected with Kazakh errors, with and without JavaScript."""
    kk = ctx.dicts["kk"]
    problems = []

    # 1. With JavaScript: client-side validation, no request is sent.
    page = ctx.new_page()
    goto(page, ctx.base + "/contact.php?lang=kk")
    posts = []
    page.on("request", lambda r: posts.append(r.url) if r.method == "POST" else None)
    url_before = page.url
    page.fill("#name", "")
    page.fill("#email", "abc")
    page.click("#contact-form button[type=submit]")
    page.wait_for_timeout(500)
    if page.url != url_before or posts:
        problems.append("JS on: navigated (url=%s, POSTs=%s)" % (page.url, posts))
    problems += ["JS on: " + p for p in _invalid_form_state(page, kk)]
    page.context.close()

    # 2. Without JavaScript: the server validates and stores nothing.
    local = is_local(ctx.base)
    log_before = _log_snapshot() if local else None
    page = ctx.new_page(java_script_enabled=False)
    goto(page, ctx.base + "/contact.php?lang=kk")
    page.fill("#name", "")
    page.fill("#email", "abc")
    with page.expect_navigation():
        page.click("#contact-form button[type=submit]")
    status_ok = urllib.parse.urlsplit(page.url).path == "/contact.php" and "sent=1" not in page.url
    if not status_ok:
        problems.append("JS off: ended at %s" % page.url)
    problems += ["JS off: " + p for p in _invalid_form_state(page, kk)]
    page.context.close()
    if local:
        log_after = _log_snapshot()
        if log_after != log_before:
            problems.append("JS off: data/messages.log changed")
        store_msg = "messages.log unchanged"
    else:
        store_msg = "storage not checked (remote base)"

    if problems:
        return False, "; ".join(problems)
    return True, "JS on: no navigation; JS off: server answered; both show aria-invalid=true and kk err.name/err.email; " + store_msg


def t07_form_success(ctx):
    """T-07 [AC-09]: a valid message is stored once and confirmed after a redirect."""
    if not is_local(ctx.base):
        raise Skip("needs the local data/messages.log; would send a real message to %s" % ctx.base)
    en = ctx.dicts["en"]
    message = "Hello from the tests"  # 20 characters
    log_before = _log_snapshot()
    problems = []
    page = ctx.new_page()
    try:
        goto(page, ctx.base + "/contact.php?lang=en")
        page.fill("#name", "Test Reviewer")
        page.fill("#email", "test@example.com")
        page.fill("#message", message)
        with page.expect_navigation():
            page.click("#contact-form button[type=submit]")
        page.wait_for_load_state("domcontentloaded")
        parts = urllib.parse.urlsplit(page.url)
        if parts.path != "/contact.php" or parts.query != "sent=1":
            problems.append("ended at %s" % page.url)
        notice = page.locator(".notice-success")
        notice_text = norm(notice.text_content()) if notice.count() else ""
        if notice_text != en["contact.sent"]:
            problems.append("notice=%r" % notice_text)
        values = {f: page.locator("#" + f).input_value() for f in ("name", "email", "message")}
        if any(values.values()):
            problems.append("fields not empty: %s" % values)

        log_after = _log_snapshot()
        old_lines = (log_before or b"").decode("utf-8").splitlines()
        new_lines = (log_after or b"").decode("utf-8").splitlines()
        added = new_lines[len(old_lines):]
        if new_lines[:len(old_lines)] != old_lines or len(added) != 1:
            problems.append("messages.log: %d new line(s)" % len(added))
        else:
            rec = json.loads(added[0])
            if (rec.get("name"), rec.get("email"), rec.get("message")) != ("Test Reviewer", "test@example.com", message):
                problems.append("stored record %s" % rec)
    finally:
        page.context.close()
        # Put messages.log back exactly as it was.
        if log_before is None:
            if MESSAGES_LOG.exists():
                MESSAGES_LOG.unlink()
        else:
            MESSAGES_LOG.write_bytes(log_before)

    if problems:
        return False, "; ".join(problems)
    return True, "redirected to /contact.php?sent=1, en confirmation shown, fields empty, 1 line added to messages.log (removed again)"


def t08_axe(ctx):
    """T-08: no serious/critical axe-core violations on six pages in en and kk."""
    if not ctx.axe:
        raise Skip("no --axe path given")
    if not Path(ctx.axe).is_file():
        return False, "axe file not found: %s" % ctx.axe
    page = ctx.new_page()
    found = {}  # rule id -> list of pages
    minor = set()
    for path in ALL_PAGES.values():
        for lang in ("en", "kk"):
            goto(page, ctx.base + path + "?lang=" + lang)
            page.wait_for_load_state("load")
            page.add_script_tag(path=ctx.axe)
            violations = page.evaluate("async () => (await axe.run()).violations.map(v => [v.id, v.impact])")
            for rule, impact in violations:
                if impact in ("serious", "critical"):
                    found.setdefault("%s(%s)" % (rule, impact), []).append("%s?lang=%s" % (path, lang))
                else:
                    minor.add("%s(%s)" % (rule, impact))
    page.context.close()
    minor_msg = "; minor/moderate: %s" % ", ".join(sorted(minor)) if minor else ""
    if found:
        details = ", ".join("%s on %s" % (r, " ".join(p)) for r, p in sorted(found.items()))
        return False, "serious/critical: " + details + minor_msg
    return True, "12 page/language runs, no serious or critical violations" + minor_msg


def t09_browsers(ctx):
    """T-09: Home page and language switch in desktop Chrome and Chrome emulating a Pixel 7."""
    kk = ctx.dicts["kk"]
    profiles = [
        ("desktop Chrome %s" % ctx.browser.version, {"viewport": {"width": 1280, "height": 800}}),
        ("Chrome %s with Pixel 7 descriptor" % ctx.browser.version, dict(ctx.pw.devices["Pixel 7"])),
    ]
    problems, tested = [], []
    for name, options in profiles:
        page = ctx.new_page(**options)
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append("pageerror: %s" % e))
        goto(page, ctx.base + "/index.php?lang=en")
        page.wait_for_load_state("load")
        page.locator(".lang-switch a[hreflang='kk']").click()
        page.wait_for_load_state("load")
        lang, h1 = html_lang(page), h1_text(page)
        page.context.close()
        tested.append(name)
        if lang != "kk" or h1 != expected_h1(kk, "home"):
            problems.append("%s: after switch html lang=%s h1=%r" % (name, lang, h1))
        if errors:
            problems.append("%s: console errors %s" % (name, errors))
    note = " [tested: %s; Firefox/WebKit not available here]" % " + ".join(tested)
    if problems:
        return False, "; ".join(problems) + note
    return True, "Home loads and ҚАЗ switch works, no console errors" + note


def t10_not_found(ctx):
    """T-10 [AC-13]: an unknown URL gives a Russian 404 page with a link home."""
    if is_local(ctx.base):
        path = "/404.php?lang=ru"
        note = " (php -S ignores .htaccess, so /404.php?lang=ru was requested instead of /abc?lang=ru)"
    else:
        path = "/abc?lang=ru"
        note = ""
    page = ctx.new_page()
    resp = goto(page, ctx.base + path)
    status, lang = resp.status, html_lang(page)
    home_links = page.locator("main a[href='/index.php']").count()
    page.context.close()
    ok = status == 404 and lang == "ru" and home_links >= 1
    return ok, "%s: HTTP %s, html lang=%s, home links in main=%d%s" % (path, status, lang, home_links, note)


def t11_https_redirect(ctx):
    """T-11 [AC-01]: plain HTTP is redirected to HTTPS, which answers 200."""
    if is_local(ctx.base):
        raise Skip("needs the deployed host with HTTPS; local base %s" % ctx.base)
    host = urllib.parse.urlsplit(ctx.base).netloc
    conn = http.client.HTTPConnection(host, timeout=15)
    conn.request("GET", "/")
    resp = conn.getresponse()
    status, location = resp.status, resp.getheader("Location", "")
    conn.close()
    https_status = http_status("https://%s/" % host)
    ok = status in (301, 302) and location.rstrip("/") == "https://%s" % host and https_status == 200
    return ok, "http://%s/ -> %s Location=%s; https://%s/ -> %s" % (host, status, location, host, https_status)


def t12_pages_all_languages(ctx):
    """T-12: status, lang, charset, title for 6 pages x 3 languages; Kazakh letters on the kk pages.

    Each kk page must contain at least one Kazakh-specific letter, and all six letters
    (KAZAKH_LETTERS) must appear across the kk pages taken together - a short page such as
    Contact or 404 need not use every letter.
    """
    page = ctx.new_page()
    problems, checked = [], 0
    tg_letters_seen = set()
    for key, path in ALL_PAGES.items():
        for lang in LANGS:
            d = ctx.dicts[lang]
            url = ctx.base + path + "?lang=" + lang
            resp = goto(page, url)
            want_status = 404 if key == "notfound" else 200
            got = {
                "status": resp.status,
                "lang": html_lang(page),
                "charset": page.locator("meta[charset]").first.get_attribute("charset") if page.locator("meta[charset]").count() else None,
                "title": page.title(),
            }
            where = "%s?lang=%s" % (path, lang)
            checked += 1
            if got["status"] != want_status:
                problems.append("%s: HTTP %s" % (where, got["status"]))
            if got["lang"] != lang:
                problems.append("%s: html lang=%s" % (where, got["lang"]))
            if (got["charset"] or "").lower() != "utf-8":
                problems.append("%s: charset=%s" % (where, got["charset"]))
            if not got["title"].strip() or got["title"] != d[TITLE_KEYS[key]]:
                problems.append("%s: title=%r" % (where, got["title"]))
            if lang == "kk":
                text = page.locator("body").text_content().lower()
                found = {c for c in KAZAKH_LETTERS if c in text}
                tg_letters_seen |= found
                if not found:
                    problems.append("%s: no Kazakh-specific letter (%s)" % (where, " ".join(KAZAKH_LETTERS)))
    page.context.close()
    missing = [c for c in KAZAKH_LETTERS if c not in tg_letters_seen]
    if missing:
        problems.append("kk pages together: Kazakh letters missing %s" % " ".join(missing))
    if problems:
        return False, "; ".join(problems)
    return True, ("%d page/language combinations: status, lang, utf-8, translated title OK; "
                  "every kk page has a Kazakh letter, kk pages together contain %s") % (
        checked, " ".join(KAZAKH_LETTERS))


def t13_privacy(ctx):
    """T-13 [NFR-04, AC-11]: no private data in visible text; privacy page names what is omitted."""
    page = ctx.new_page()
    problems, checked = [], 0
    for key, path in ALL_PAGES.items():
        for lang in LANGS:
            goto(page, ctx.base + path + "?lang=" + lang)
            text = page.locator("body").inner_text()
            checked += 1
            hits = [w for w in FORBIDDEN if w.lower() in text.lower()]
            if hits:
                problems.append("%s?lang=%s contains %s" % (path, lang, hits))
            if key == "privacy":
                sentence = ctx.dicts[lang]["privacy.omitted"]
                if sentence not in norm(page.locator("main").text_content()):
                    problems.append("%s?lang=%s lacks privacy.omitted" % (path, lang))
    page.context.close()
    if problems:
        return False, "; ".join(problems)
    return True, "%d pages: none of the %d forbidden strings; privacy.omitted present in kk, ru, en" % (
        checked, len(FORBIDDEN))


def t14_maintainability(ctx):
    """T-14 [AC-12]: a text change in lang/ru.json appears on the page without code changes."""
    if not is_local(ctx.base):
        raise Skip("edits the local lang/ru.json; base %s is not local" % ctx.base)
    ru_file = LANG_DIR / "ru.json"
    original = ru_file.read_bytes()
    new_text = "Обо мне (тест T-14)"
    try:
        data = json.loads(original.decode("utf-8"))
        old_text = data["about.h1"]
        data["about.h1"] = new_text
        ru_file.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        page = ctx.new_page()
        goto(page, ctx.base + "/about.php?lang=ru")
        page.reload(wait_until="domcontentloaded")
        got = h1_text(page)
        page.context.close()
    finally:
        ru_file.write_bytes(original)
    restored = ru_file.read_bytes() == original
    ok = got == new_text and restored
    return ok, "h1 after edit=%r (expected %r, was %r); ru.json restored byte-for-byte=%s" % (
        got, new_text, old_text, restored)


def t15_content(ctx):
    """T-15 [AC-02, AC-05, AC-07]: About and Projects show the required content in English."""
    en = ctx.dicts["en"]
    page = ctx.new_page()
    goto(page, ctx.base + "/about.php?lang=en")
    about = main_text(page)
    required = ["KBTU", "Information Systems", "2nd year", "Almaty", "Kazakh", "B2", "B1"]
    required += [en["about.interest.%d" % i] for i in range(1, 8)]
    required += [en["about.hobby.%d" % i] for i in range(1, 7)]
    required += [en["about.plans.p1"], en["about.plans.p2"]]
    missing = [s for s in required if s not in about]

    goto(page, ctx.base + "/projects.php?lang=en")
    cards = page.locator(".project-grid article")
    n_cards = cards.count()
    third = norm(cards.nth(2).locator("p:not(.mono-label)").first.text_content()) if n_cards >= 3 else ""
    page.context.close()

    problems = []
    if missing:
        problems.append("About lacks %s" % missing)
    if n_cards != 3:
        problems.append("Projects shows %d cards" % n_cards)
    if third != en["projects.p3.text"]:
        problems.append("third card text=%r (expected %r)" % (third, en["projects.p3.text"]))
    if problems:
        return False, "; ".join(problems)
    return True, "About has all %d required items; Projects has 3 cards, card 3 = %r" % (len(required), third)


TESTS = [
    ("T-01", t01_navigation),
    ("T-02", t02_switch_to_tajik),
    ("T-03", t03_language_remembered),
    ("T-04", t04_responsive),
    ("T-05", t05_links),
    ("T-06", t06_form_errors),
    ("T-07", t07_form_success),
    ("T-08", t08_axe),
    ("T-09", t09_browsers),
    ("T-10", t10_not_found),
    ("T-11", t11_https_redirect),
    ("T-12", t12_pages_all_languages),
    ("T-13", t13_privacy),
    ("T-14", t14_maintainability),
    ("T-15", t15_content),
]


# ---------------------------------------------------------------- runner

class Context:
    """What every test receives: base URL, dictionaries, the browser and a page factory."""

    def __init__(self, base, axe, pw, browser):
        self.base = base.rstrip("/")
        self.axe = axe
        self.pw = pw
        self.browser = browser
        self.dicts = {lang: load_dict(lang) for lang in LANGS}

    def new_page(self, **context_options):
        """A page in a fresh browser context (fresh cookies)."""
        return self.browser.new_context(**context_options).new_page()


def main():
    parser = argparse.ArgumentParser(description="End-to-end tests for the TSIS #01 website.")
    parser.add_argument("--base", required=True, help="base URL, e.g. http://127.0.0.1:8000")
    parser.add_argument("--only", default="", help="comma-separated test IDs, e.g. T-01,T-05")
    parser.add_argument("--axe", default="", help="path to axe.min.js (needed for T-08)")
    args = parser.parse_args()

    wanted = {t.strip() for t in args.only.split(",") if t.strip()}
    selected = [(tid, fn) for tid, fn in TESTS if not wanted or tid in wanted]
    unknown = wanted - {tid for tid, _ in TESTS}
    if unknown:
        print("unknown test id(s): %s" % ", ".join(sorted(unknown)))
        return 2

    counts = {"PASS": 0, "FAIL": 0, "SKIP": 0}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        ctx = Context(args.base, args.axe, pw, browser)
        for tid, fn in selected:
            try:
                ok, msg = fn(ctx)
                verdict = "PASS" if ok else "FAIL"
            except Skip as reason:
                verdict, msg = "SKIP", str(reason)
            except Exception as err:  # a crashed test is a failed test
                verdict = "FAIL"
                msg = "error: %s: %s" % (type(err).__name__, norm(str(err))[:300])
            counts[verdict] += 1
            print("%s | %s | %s" % (tid, verdict, msg), flush=True)
        browser.close()

    print("SUMMARY | %d tests: %d PASS, %d FAIL, %d SKIP | base %s" % (
        len(selected), counts["PASS"], counts["FAIL"], counts["SKIP"], args.base))
    return 1 if counts["FAIL"] else 0


if __name__ == "__main__":
    sys.exit(main())
