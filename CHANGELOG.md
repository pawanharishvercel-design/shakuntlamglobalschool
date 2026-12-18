# Changelog — Shakuntlam Global School ("Premium Storybook" Redesign)

**Branch:** `design/premium-kids-ui`

## 1. Visual & Design System Upgrades
- **Unified Design Tokens (`assets/css/components.css`):** Consolidated all palette tokens (`#FFF8EE` warm cream base, `#1B2A4A` deep plum-navy anchor for headings & buttons, accessible `#2C3E57` body indigo, and 4 soft pastels: Sunshine Yellow `#FFF1C2`, Sky Blue `#DFF2FC`, Mint `#DCF6EB`, Blush Coral `#FFE3E9`), fluid `clamp()` typography (`Fraunces` optical serif headings + `Nunito` body, preloaded with `display=swap`), spacing scale, big radii (`24px–32px` + `--r-arch`), and soft layered shadows inside one `:root` block.
- **Organic Boutique Shape Language:** Switched heavy `2px` card borders to borderless/hairline paper surfaces with soft shadows, added arch masks (`--r-arch`) to hero and program photography with subtle warm daylight color grading, slightly rotated sticker badges, and SVG wave transitions.
- **Single-Line-Weight Doodles:** Added hand-drawn uniform-stroke inline SVG doodles across sections (cloud, clickable smiling sun, shakeable stars, paper plane, building blocks, crayon squiggle, leaf) with sparkle scroll reveals and strict `prefers-reduced-motion` safety.

## 2. UX, Conversion & Page Parity
- **`index.html`:** Updated primary hero CTA to **"Book a School Visit"** + quiet *"Take a Virtual Tour"* trigger, 3-point factual proof strip, arch-framed classroom portrait (`nursryimage.webp`), pastel Why-Us tiles, interactive `1.8–12` age slider, mobile swipe dots, connected Day-in-the-Life timeline (`Morning / Mid-Morning / Midday / Afternoon` — live `"Editable Placeholder"` label removed, `TODO` preserved in code), rounded Polaroid masonry gallery with filters, lazy Instagram reels with branded fallback cards, hidden draft testimonials slot (`data-draft="true"`), 3-step Admission Wizard with progress-dot pop + smiling check confirmation, Day-to-Night footer, and sticky `48px` mobile bar (`Call`, `WhatsApp`, `Book Visit`).
- **`gallery.html` & `gallery.php`:** Converted gallery to static `gallery.html` showing all 24 real photos from `gallery-images/` (`WebP` + lazy loading + explicit dimensions), category filters (`Events`, `Classroom`, `Play`, `Stage`), and swipe lightbox; `gallery.php` retains a clean 301 / meta / JS redirect.
- **All 6 Program Pages & Inner Pages:** Rolled out unified header, footer (`Play Group to Class 6`), mobile bottom bar, preloaded `Fraunces` + `Nunito`, single `components.css`, per-program `data-world` palettes, arch media frames, and program FAQ accordions across all 17 pages.
- **SEO & Repo Hygiene:** Added `sitemap.xml`, `robots.txt`, `.gitignore` (excluding `.agents/`), and `Organization` + `School` JSON-LD schema.

## 2b. Animated Kids World Layer (Single-Line Inline SVG + GPU Compositor)
- **Viewport-Gated Scene Engine (`assets/css/components.css` & `assets/js/motion.js`):** Added `.kw-scene` / `.kw-anim` classes controlled by a single `IntersectionObserver` (`animation-play-state: paused` off-screen, sticky `.has-played` for one-shot scenes, zero CLS, strict `transform`/`opacity`/`stroke-dashoffset` only, `prefers-reduced-motion` static fallbacks, and SVG `<symbol>` reuse via `#kw-cloud`, `#kw-sparkle`, `#kw-flower`).
- **Homepage Scenes (`index.html`):**
  - *Hero Sky:* Deferred post-first-paint clouds (`4` desktop / `2` slower mobile), pastel rainbow halo drawing once behind classroom arch (`1.2s`), rotating sun rays (`36s`, click speeds rays + sparkles), paper plane gliding on a `12s` curved arc (desktop), `3` flapping birds (desktop), twinkling sparkles, and first-visit `<1s` cloud+sun loader toast.
  - *Why-Us (`#trust`):* Diverse kids stacking ABC blocks (`kwBlkDrop` once on reveal).
  - *Programs (`#programs`) + Divider:* Kids-at-Play vignette (jumping, swinging, balloon; condensed on mobile), hover mascot wiggle (`kwWiggle`), and "Rainbow After Rain" section divider into `#timeline`.
  - *Timeline (`#timeline`), Gallery, Wizard & Road Strip:* Scroll-synced bouncing ball traveler along dashed track above timeline cards, gallery filter confetti-lite (`10` dots), wizard ticking clock & smiling check badge on submit, 3-layer parallax Running School Bus road strip (`Beep! Beep!` visual honk on entry, houses/trees + scrolling lane dashes + spinning wheels + exhaust smoke), top caterpillar scroll progress bar (desktop), and Footer Meadow with swaying flowers and 4 kids holding hands.
- **Inner Pages Parity (`16` pages):** Added scroll caterpillar + clouds/sparkle + Footer Meadow across all 16 inner HTML pages, Kids-at-Play band on `course.html` and all 6 program pages, ticking clock on `admission.html` & `contact.html` (plus cleaned duplicate visit-slot markup in `admission.html`), and Running School Bus road strip on `about.html`, `course.html`, `admission.html`, `contact.html`, and `gallery.html`.

## 3. Needs School Confirmation
Please review and confirm these details before final publication:
- [ ] **Care ratio (`1:15–1:20`)** — Verify exact child-to-teacher ratio per age group across hero proof strip, trust card, and FAQ.
- [ ] **Curriculum phrasing (`Montessori + Play-Way`)** — Confirm exact wording preferred by school leadership.
- [ ] **Safe Transport routes & monitoring** — Confirm active Jagatpura van/bus route coverage and safety details.
- [ ] **Campus Hours (`Jagatpura Campus • Mon–Sat`, `8:00 AM – 2:30 PM`, Little Nest `8:00 AM – 6:00 PM`)** — Confirm official timings and visiting hours.
- [ ] **Daily Schedule (`#timeline` & Program Routine Flows)** — Confirm exact daily bell/activity schedule to replace the sample routine copy (`TODO` comment left in `index.html` and program pages).
- [ ] **Parent Testimonials (`data-draft="true"` hidden)** — Supply verified parent quotes & names when ready to publish the speech-bubble testimonial section.
