# Shakuntlam Global School (`shakuntlamglobalschool`)

Static HTML/PHP website for **Shakuntlam Global School** (*Smart Kids Smart Planet*), a preschool, day care, and primary school located at C-122 Chandra Gupt Nagar, Jagatpura, Jaipur.

---

## Folder Structure

```text
shakuntlamglobalschool.com/
├── index.html                      # Homepage
├── about.html                      # School vision, mission, teachers & ideology
├── admission.html                  # Admission process & enquiry form (FormSubmit AJAX)
├── contact.html                    # Contact details, form & Google Map embed
├── course.html                     # All programs overview
├── faq.html                        # Parent FAQ accordion
├── blogs.html                      # Parenting & early education blog cards + reader modal
├── team.html                       # Management team overview
├── team-details.html               # Full leadership messages
├── gallery.php                     # Dynamic PHP photo gallery reading /gallery-images
├── error.html                      # Friendly 404 page
├── little-nest.html                # Little Nest (Day Care, Age 1.8–8)
├── sunshine-play-group.html        # Sunshine (Play Group, Age 1.8+)
├── blossom-nursery.html            # Blossom (Nursery, Age 3+)
├── rainbow-junior-kg.html          # Rainbow (Junior KG, Age 4+)
├── shining-star-senior-kg.html     # Shining Star (Senior KG, Age 5+)
├── class-1st-2nd-3rd.html          # Foundation (Class 1st to 6th, Age 6+)
├── gallery-images/                 # Original gallery photos scanned by gallery.php
├── assets/
│   ├── css/
│   │   ├── theme.css               # Design tokens (colors, fonts, spacing, radii, class accents)
│   │   ├── styles.css              # Unminified component & layout stylesheet
│   │   └── styles.min.css          # Minified stylesheet loaded by pages
│   ├── js/
│   │   ├── app.js                  # Unminified vanilla JS (nav, forms, lightbox, reveals)
│   │   └── app.min.js              # Minified JS loaded by pages
│   └── images/                     # Brand logo, campus photos, WebP & 600w srcset assets
├── AUDIT.md                        # Phase 0 UI/UX & technical audit
└── CHANGELOG.md                    # Summary of changes per page
```

---

## Running Locally

### With PHP (recommended — supports `gallery.php`)
```bash
php -S localhost:8000
```
Then open `http://localhost:8000` in your browser.

### Static HTML Preview Only (without PHP)
```bash
python -m http.server 8000
```
Note: `gallery.php` requires PHP to dynamically list `gallery-images/`.

---

## Customizing Brand Colors & Fonts

All colors, fonts, spacing, border radii, and per-class accents live in **`assets/css/theme.css`** inside `:root`.

1. **Change colors:** Update `--brand-blue`, `--brand-blue-dark`, `--navy`, `--brand-green`, `--sky-tint`, `--leaf-tint`, or kid accent tokens (`--kid-yellow`, `--kid-orange`, `--kid-pink`, `--kid-purple`, `--kid-aqua`) in `assets/css/theme.css`.
2. **Change per-class accents:** Edit `.page-sunshine`, `.page-little-nest`, `.page-blossom`, `.page-rainbow`, `.page-shining-star`, or `.page-foundation` at the bottom of `assets/css/theme.css`.
3. **Change fonts:** Update the Google Fonts `<link>` in the HTML `<head>` and update `--font-display` and `--font-body` in `assets/css/theme.css`.
4. **Update layout CSS/JS:** Edit `assets/css/styles.css` or `assets/js/app.js` and re-minify into `assets/css/styles.min.css` / `assets/js/app.min.js` (or temporarily point `<link>`/`<script>` to the unminified files while testing).
