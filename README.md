# NoCo 2600 Website (`noco2600-org`)

The official public website and community blog for **NoCo 2600** (Northern Colorado Security Community).

* **Live Site**: [https://noco2600.org](https://noco2600.org)
* **Archive**: [https://noco2600.org/cold-storage/](https://noco2600.org/cold-storage/)
* **Discord**: [Join our Discord](https://discord.com/invite/ApgRfP2DHe)

---

## Domains & Redirection

* **Primary Domain**: `noco2600.org` is the canonical domain set in the repository's `CNAME` file and served by GitHub Pages.
* **`noco2600.com` Forwarding**: GitHub Pages only binds a single custom domain per repository. Incoming traffic to `noco2600.com` and `www.noco2600.com` is redirected to `https://noco2600.org/` via an **HTTP 301 redirect configured at the DNS / domain registrar level**.

---

## Architecture & Tech Stack

* **Static Site Generator**: [Eleventy 3 (11ty)](https://www.11ty.dev/) with Liquid template engine.
* **Styles**: Dart Sass (`sass`) compiled to `/assets/css/main.css` using modern `@use`/`@forward` modules.
* **Hosting**: GitHub Pages, built automatically via GitHub Actions.
* **Feeds & SEO**: Atom feed at `/feed.xml`, OpenGraph tags, and [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116) compliant `/.well-known/security.txt`.

---

## Content Organization

1. **Current Content (`_posts/`)**:
   * Holds current announcements, meeting notes, spotlights, and security news.
   * Paginated on the home page (`/`) and published to the Atom feed (`/feed.xml`).
2. **Cold Storage (`_cold-storage/`)**:
   * Frozen archive of 76 historical posts (2012–2022) imported from the legacy WordPress site.
   * Rendered with a late-90s personal homepage / hacker aesthetic, isolated under `body.cold-storage`.
   * Preserves backward compatibility: `cold-storage-redirects.html` writes client redirect stubs at old WordPress URLs (e.g. `/YYYY/MM/slug/`).

---

## Basic Operations & Workflows

### 1. Adding a Post
1. Copy `_posts/_template.md` to `_posts/YYYY-MM-DD-your-slug.md`.
2. Fill in the front matter (`title`, `date`, optional `author`, `category`: `announcement`, `news`, `meeting`, `blog`, or `spotlight`).
3. Commit and push to `main`:
   ```bash
   git add _posts/YYYY-MM-DD-your-slug.md
   git commit -m "Add meeting announcement"
   git push origin main
   ```
4. GitHub Actions builds and publishes the update in ~1–2 minutes. *(For more details, see [`usage.md`](usage.md)).*


### 2. Seasonal Effects
Optional full-page animations that switch on by date. Each one is a pair of files in `assets/effects/` (`<name>.js` + `<name>.css`). The effects are loaded by `assets/effects/effects.js` only while active, and are skipped for visitors who have "reduce motion" turned on. They don't appear on Cold Storage pages.

| Effect | Name | Active (visitor's local date) | Test URL |
|---|---|---|---|
| Snowfall | `snow` | Dec 1 – Dec 26 | `/?effect=snow` |
| Christmas lights on divider lines | `lights` | Dec 1 – Dec 26 | `/?effect=lights` |
| New Year fireworks | `newyear` | Dec 31 – Jan 1 | `/?effect=newyear` |

**Visitor switch**: while any effect is running, an "Effects" on/off rocker switch appears in the top-right corner. Turning it off hides and pauses all effects; the choice is remembered in the visitor's browser (`localStorage`). With no active effects, the switch isn't shown.

**Turning effects on/off site-wide**: edit `effects` in `_data/site.js`. Set each effect's `enabled` to:
* `"auto"` (default): on between `from` and `to` (`MM-DD`, inclusive; ranges like `12-31` → `01-01` wrap across the new year)
* `true`: always on
* `false`: always off

**Testing outside the date range**: add a query string to any page URL, e.g. `http://localhost:4000/?effect=newyear` with Docker (or `http://localhost:8080/?effect=newyear` with `npm start`):
* `?effect=<name>` shows that effect whatever the date or `enabled` setting; combine several with commas, e.g. `?effect=snow,lights`
* `?effect=none` shows the page with no effects

**Adding an effect**: create `assets/effects/<name>.js` and `<name>.css`, then add `<name>: { enabled: "auto", from: "MM-DD", to: "MM-DD" }` to `effects` in `_data/site.js`. So the visitor switch works with it, the script should:
* give the elements it adds the class `site-effect` (they're hidden while effects are off)
* animate with `window.siteEffects.loop(fn)` instead of `requestAnimationFrame` (the loop pauses while effects are off)

## Repository Map

| Path | Purpose |
|---|---|
| `_posts/` | Active community articles and meeting notes |
| `_cold-storage/` | Frozen 2012–2022 archive |
| `_layouts/` | Page shells (`default`, `home`, `post`, `page`, `cold-*`) |
| `_includes/` | Header, navigation bar, footer, SEO partials |
| `_sass/` | SCSS stylesheets (cyberpunk main theme + retro cold-storage) |
| `_data/site.js` | Site-wide metadata, social links, and seasonal effect toggles |
| `assets/effects/` | Seasonal page effects (snow, Christmas lights, New Year fireworks) |
| `assets/images/` | Site imagery and Cold Storage media/badges |
| `.well-known/` | Security disclosure file (`security.txt`) |
| `robots.txt` | Crawler policy |
| `CNAME` | GitHub Pages custom domain configuration |
| `eleventy.config.js` | 11ty pipeline, Sass compile hooks, and Atom feed config |
