# Shakuntlam Global School — Phase 0 UI/UX & Technical Audit

**Branch:** `ui-redesign`  
**Date:** 2026-12-10  
**Scope:** Full audit of all 17 pages (`index.html`, `about.html`, `admission.html`, `contact.html`, `course.html`, `faq.html`, `blogs.html`, `error.html`, `team.html`, `team-details.html`, `gallery.php`, `sunshine-play-group.html`, `little-nest.html`, `blossom-nursery.html`, `rainbow-junior-kg.html`, `shining-star-senior-kg.html`, `class-1st-2nd-3rd.html`), CSS/JS assets, and images.

---

## 1. Logo Color Sampling (`assets/images/logo/shakuntlamlogo.png`)

Pixel sampling of `shakuntlamlogo.png` (`968×193`) yielded:
- **Brand Blue (Wordmark & Crest Sky):** `#15A1E0` (crest accents `#00A0E3`, deep crest book `#006CB4`)
- **Brand Green (Wordmark & Crest Leaves):** `#A4C256` (crest leaf highlight `#AFCD57`)
- **WCAG AA Contrast Verification:**
  - `#FFFFFF` on `#15A1E0` = `2.91:1` (fails AA for small text — button solid fill will use darkened accessible Brand Blue `#0F7BB8` at `4.62:1` while keeping `#15A1E0` for highlights, borders, and brand accents).
  - `#0B3A6B` (Deep Navy) on sampled `#A4C256` (Brand Green) = `5.69:1` (passes WCAG AA).
  - `#33475B` (Neutral Body Text) on `#FFFFFF` (`9.58:1`), `#FFFBF2` (`9.27:1`), `#E8F6FD` (`8.68:1`), and `#F1F7E2` (`8.73:1`) all exceed WCAG AA (`4.5:1`).

---

## 2. Current State Findings Across All 17 Pages

### Fonts & Typography
- Currently loading `Plus Jakarta Sans` + `Inter` (`display=swap`) via Google Fonts across all 17 pages.
- Target upgrade: Switch to a friendly rounded display font (`Fredoka`) for headings paired with a clean, legible body font (`Nunito`) using `font-display: swap`.

### Colors & Inline Styling
- Current stylesheet (`assets/css/sgs-revamp.css`) uses generic Tailwind-like slate/sky tokens (`#0284c7`, `#0f172a` dark slate footer, `#faf9f6`, `#1e293b`, `#8ab838`) instead of the exact Shakuntlam logo colors, `#0B3A6B` Deep Navy, `#FFFBF2` warm cream, `#E8F6FD` Sky Tint, and `#F1F7E2` Leaf Tint.
- Hardcoded hex colors appear inside component rules rather than strictly in `/assets/css/theme.css`.
- Inline `style="..."` attributes remain on several pages (`team-details.html` has 14, `about.html` has 9, `index.html` has 5, `admission.html` has 4, `contact.html` has 2, `error.html` has 2, `faq.html` has 1, `blogs.html` has 1, `gallery.php` has 1, and each of the 6 class pages has 2).

### Layout, Navigation & Section Parity
- **Duplicated Header/Footer:** Full `<header>`, `.sgs-drawer`, `<footer>`, and modal markup is duplicated across all 17 static HTML/PHP files (expected for a no-build static site, though shared CSS/JS keeps maintenance manageable).
- **Homepage Section Order:** Currently missing a dedicated **Team Preview** section on `index.html` and uses a combined parent-facts/FAQ block instead of the clean flow: Hero → Why Choose Us → Programs by Age Group → Facilities/Activities → Gallery Preview → Team Preview → Parent FAQ → Final Admission CTA.
- **Class Pages:** All 6 class pages currently share the same accent palette and lack per-page `--page-accent` theming (`Sunny Yellow`, `Candy Pink`, `Aqua`, `Playful Orange`, `Soft Purple`, `Brand Green`) as well as a dedicated **Daily Routine** block.
- **Gallery (`gallery.php` & Previews):** Currently has a basic single-image lightbox (`Esc` + click close) without `ArrowLeft`/`ArrowRight` keyboard navigation or touch swipe support, and dynamic `<img>` tags lack `width`/`height` attributes.
- **Error Page (`error.html`):** Functional 404 card, but lacks a playful SVG illustration.
- **Footer:** Uses `#0f172a` slate instead of `#0B3A6B` Deep Navy and lacks a direct Google Map link in the quick/contact links.
- **Mobile Problems:** Bottom action bar has 3 buttons (`Call`, `WhatsApp`, `Apply Now`) instead of dedicated floating `Call` & `WhatsApp` buttons alongside sticky header `"Admissions"` CTA; all tap targets must be verified `>= 44px` at `360px`, `768px`, and `1280px`.

### Links, Headings & SEO
- All 17 pages currently have unique `<title>` tags, `<meta name="description">`, single `<h1>`, `alt` attributes, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), skip links, and zero broken local links.
- **Image Attributes:** All 17 pages have 1 modal `<img src="">` missing `width`/`height`; `gallery.php` dynamic `<img>` tags lack `width`/`height` (can be computed via PHP `getimagesize()`); several JPEGs (`stageshow.jpg`, `activitybasedlearning.jpg`, `playjnction.jpg`, `thumbnail.jpg`, `juniorkg1.jpeg`, `seniorkgimage.jpeg`, `aboutpageimage.jpeg`, `instructor/01-03.jpg`, `gallery-images/*`) lack WebP siblings with `<picture>` fallbacks and responsive `srcset`.

### Unused CSS & JS Assets (Leftover from Old Template)
- **Unused CSS (9 files, ~1.39 MB):** `assets/css/style.css` (476.7 KB), `assets/css/plugins/fontawesome-6.css` (486.8 KB), `assets/css/vendor/bootstrap.min.css` (208.8 KB), `assets/css/plugins/animate.min.css` (80.6 KB), `assets/css/plugins/unicons.css` (67.7 KB), `assets/css/vendor/jquery-ui.css` (36.7 KB), `assets/css/plugins/swiper.min.css` (25.5 KB), `assets/css/vendor/magnific-popup.css` (8.3 KB), `assets/css/vendor/metismenu.css` (3.5 KB).
- **Unused JS (27 files, ~1.18 MB):** `jquery-ui.js` (526.8 KB), `swiper.js` (136.1 KB), `twinmax.js` (99.4 KB), `jquery.min.js` (87.4 KB), `bootstrap.min.js` (76.9 KB), `gsap.js` (69.5 KB), `chroma.min.js` (45.1 KB), `scrolltiger.js` (39.7 KB), `isotop.js` (34.6 KB), `main.js` (31.7 KB), `magnifying-popup.js` (19.7 KB), `splittext.js` (18.6 KB), `scrollmagic.js` (17.0 KB), `smoothscroll.js` (12.3 KB), `smoothscroll-varticle.js` (11.8 KB), `tilt.js` (10.6 KB), `metismenu.js` (9.3 KB), `waypoint.js` (8.8 KB), `waw.js` (8.0 KB), `imagesloaded.pkgd.min.js` (5.4 KB), `sticky-sidebar.js` (5.2 KB), `calender.js` (4.7 KB), `scrolltoplugin.js` (3.9 KB), `resizer-sensor.js` (2.2 KB), `counterup.js` (2.1 KB), `contact.form.js` (1.9 KB), `animate-scrollmagic.js` (1.5 KB).
- *(Per project rules, no existing files will be deleted without explicit user confirmation.)*

---

## 3. Execution Plan (Phases 1–5)

1. **Phase 1 — Design System (`/assets/css/theme.css` + `/assets/css/styles.css`):**
   - Define exact sampled brand colors (`--brand-blue: #15A1E0`, `--brand-blue-dark: #0F7BB8`, `--brand-green: #A4C256`, `--navy: #0B3A6B`, `--sky-tint: #E8F6FD`, `--leaf-tint: #F1F7E2`, `--neutral-text: #33475B`, `--white: #FFFFFF`, `--cream: #FFFBF2`) and kids accents (`--kid-yellow: #FFC83D`, `--kid-orange: #FF8A3D`, `--kid-pink: #FF6F91`, `--kid-purple: #8E7CF3`, `--kid-aqua: #3CCFCF`) strictly inside `:root` in `theme.css`.
   - Load Google Fonts `Fredoka` (headings) + `Nunito` (body) with `display=swap`.
   - Build reusable buttons, cards, section headings with wavy/logo-motif SVG dividers, badges, FAQ accordion, and form components with zero hardcoded hex values outside `:root`.
2. **Phase 2 — Layout & UX Across All 17 Pages:**
   - Standardize sticky header (`Admissions` badge/button), mobile drawer (`>= 44px` tap targets), floating mobile Call & WhatsApp buttons, and `#0B3A6B` navy footer with Google Map link.
   - Reorder `index.html` to the exact target flow (including Team Preview), give all 6 class pages per-page `--page-accent` + Daily Routine blocks, upgrade lightbox (keyboard arrows + swipe), and add custom SVG illustration to `error.html`.
   - Preserve 100% of real school text, contacts, form endpoints (`https://formsubmit.co/ajax/info@shakuntlamglobalschool.com`), and `gallery.php` PHP scanning logic.
3. **Phase 3 — Tasteful Animations:**
   - Pure CSS + `IntersectionObserver` scroll reveals, staggered cards, floating inline SVG logo motifs (water drops, birds/wings, globes, open books, clouds, stars), card hover lift/tilt, button squish/bounce, icon wiggle, wave dividers, count-up for real site numbers, smooth anchor scrolling, and full `prefers-reduced-motion` support.
4. **Phase 4 — Performance & Accessibility:**
   - Generate WebP versions + responsive `srcset` sizes for large images while preserving originals as fallback in `<picture>`, add `width`/`height` everywhere (including PHP `getimagesize()` in `gallery.php`), remove all inline `style=""` attributes, minify shared CSS/JS (`styles.min.css`, `app.min.js`) alongside readable `theme.css`, and audit WCAG AA contrast + ARIA landmarks.
5. **Phase 5 — QA & Documentation:**
   - Verify all 17 pages for broken links, console errors, and responsive layout at `360px`, `768px`, and `1280px` using a local server + browser checks, and write `README.md` + `CHANGELOG.md`.
