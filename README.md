# Shakuntlam Global School ("Smart Kids Smart Planet")

Static HTML, CSS, and vanilla ES Module website for **Shakuntlam Global School** (Play Group to Class 6, Jagatpura, Jaipur), ready for GitHub Pages with zero build step.

## Folder Structure
- `*.html` — Static pages (`index.html`, `about.html`, `admission.html`, `course.html`, 6 class pages, `gallery.html`, `team.html`, `team-details.html`, `faq.html`, `blogs.html`, `contact.html`, `error.html`)
- `gallery.php` — Legacy URL redirect to static `gallery.html`
- `assets/css/tokens.css` — Colors, typography (`Fredoka` + `Nunito`), spacing, radii, shadows, program color worlds
- `assets/css/components.css` — Header, hero, age slider, timelines, cards, gallery polaroids, multi-step wizard, footer, mobile bottom bar
- `assets/js/motion.js` — Progressive reveals, age finder, gallery filters/lightbox, Virtual Tour modal, wizard/forms, desktop-only Lenis + GSAP
- `gallery-images/` & `assets/images/gallery-webp/` — Original photos and responsive WebP siblings
- `sitemap.xml` & `robots.txt` — Search indexing configuration

## Preview Locally
Run any static server from the project root:

```powershell
python -m http.server 8000
```
Then open `http://localhost:8000`.

## How to Edit Content
1. **Colors & Fonts:** Edit CSS variables at the top of `assets/css/tokens.css`.
2. **Sample Daily Schedule:** Search for `data-editable="sample-schedule"` on `index.html` and the 6 program pages, update the time slots/copy, and remove the `"Editable Placeholder"` badge when finalized.
3. **Testimonials Draft:** On `index.html`, replace the placeholder block inside `<section ... data-draft="true">` with verified parent reviews and remove `data-draft="true"` to publish them live.
4. **Enquiry Form Endpoint:** Edit `FORM_CONFIG` at the top of `assets/js/motion.js` (currently `https://formsubmit.co/ajax/info@shakuntlamglobalschool.com`; documented inline for Formspree or Web3Forms keys).
5. **Add Gallery Photos:** Place original + WebP images in `gallery-images/` and `assets/images/gallery-webp/`, then copy a `<button class="sgs-polaroid">` block in `gallery.html`.
