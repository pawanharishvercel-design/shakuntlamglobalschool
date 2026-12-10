# Changelog (`ui-redesign`)

Summary of UI/UX, design system, animation, performance, and accessibility updates across all 17 pages of **Shakuntlam Global School**.

---

## Design System & Shared Assets
- **`assets/css/theme.css`**: Sampled exact brand colors from `assets/images/logo/shakuntlamlogo.png` (`--brand-blue: #15A1E0`, `--brand-green: #A4C256`) alongside Deep Navy (`#0B3A6B`), Sky Tint (`#E8F6FD`), Leaf Tint (`#F1F7E2`), Neutral Text (`#33475B`), Cream (`#FFFBF2`), and per-class `--page-accent` overrides. Defined `Fredoka` (display) and `Nunito` (body) font tokens, 8pt spacing scale, rounded corners, and soft shadows.
- **`assets/css/styles.css` & `styles.min.css`**: Built reusable buttons, cards, section headings with wavy SVG dividers, badges, accessible FAQ accordion, form fields, sticky header, mobile drawer, floating mobile Call/WhatsApp buttons, navy footer, and `prefers-reduced-motion`-safe animations using strictly `var(...)` tokens.
- **`assets/js/app.js` & `app.min.js`**: Added sticky header scroll state, accessible mobile drawer, campus photo switcher, FAQ accordion, FormSubmit AJAX handling with inline field validation, gallery lightbox with `Escape`/`ArrowLeft`/`ArrowRight` keyboard navigation and touch swipe, `IntersectionObserver` scroll reveals, and count-up counters.

---

## Per-Page Updates

- **`index.html`**: Reordered sections to Hero (inline SVG logo motifs: water drop, bird, open book, globe, cloud, star) → Why Choose Us (with 5-slide campus gallery & counters) → Programs by Age Group (6 accented cards) → Facilities/Activities → Gallery Preview & Instagram Highlights → Team Preview → Parent FAQ → Final Admission CTA → Navy Footer. Added WebP `<picture>` + `srcset` and `School` JSON-LD.
- **`little-nest.html`**: Applied `.page-little-nest` (`--kid-pink` accent), unified header/footer, Quick-Facts Bar, Program Info, Overview & Goals, Key Activities, Daily Routine Flow, Day Care In-charge card, video modal trigger, sticky sidebar, and Campus Photo Strip.
- **`sunshine-play-group.html`**: Applied `.page-sunshine` (`--kid-yellow` accent) with unified class template, Daily Routine Flow, and WebP `<picture>` assets.
- **`blossom-nursery.html`**: Applied `.page-blossom` (`--kid-aqua` accent) with unified class template, Daily Routine Flow, and WebP `srcset` assets.
- **`rainbow-junior-kg.html`**: Applied `.page-rainbow` (`--kid-orange` accent) with unified class template, Daily Routine Flow, and WebP `<picture>` assets.
- **`shining-star-senior-kg.html`**: Applied `.page-shining-star` (`--kid-purple` accent) with unified class template, Daily Routine Flow, and WebP `<picture>` assets.
- **`class-1st-2nd-3rd.html`**: Applied `.page-foundation` (`--brand-green` accent) with unified class template, Daily Routine Flow, and WebP `<picture>` assets.
- **`about.html`**: Updated to unified header/navy footer, split Vision/Mission/Teachers & Ideology sections with wavy dividers, WebP `<picture>` photos, and zero inline styles.
- **`admission.html`**: Added 3-step admission process cards, larger accessible inputs, inline blur/submit validation, inline FormSubmit success/error banner, and preserved all existing fields and `https://formsubmit.co/ajax/info@shakuntlamglobalschool.com` endpoint.
- **`contact.html`**: Added larger accessible inputs, inline validation, inline FormSubmit banner, contact info cards, and responsive Google Map embed.
- **`course.html`**: Standardized all 6 age-wise program cards with per-class accent borders, unified header/navy footer, and CTA.
- **`faq.html`**: Standardized all 12 parent FAQs into the accessible `.sgs-accordion` component with unified header/navy footer.
- **`blogs.html`**: Updated blog cards with WebP `<picture>` campus photos and accessible article reader modal.
- **`team.html` & `team-details.html`**: Updated management profile cards and full leadership message cards with unified layout, WebP `<picture>` portraits, and zero inline styles.
- **`gallery.php`**: Preserved PHP `scandir('gallery-images/')` logic; added `getimagesize()` width/height attributes, `loading="lazy"`, WebP `<picture>` mirror rendering via `assets/images/gallery-webp/`, and keyboard/swipe lightbox.
- **`error.html`**: Built friendly 404 page with playful inline SVG illustration (open book, water drop, flying birds) and clear links home, to programs, and to admissions.
