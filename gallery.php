<?php
// Define the path where your gallery images are stored on the server
// Ensure you keep the trailing slash '/' so the image URLs generate correctly
$imageDirectory = 'gallery-images/';

$images = [];

// Check if the directory exists and scan for images
if (is_dir($imageDirectory)) {
    $files = scandir($imageDirectory);
    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

    foreach ($files as $file) {
        if ($file === '.' || $file === '..') {
            continue;
        }

        $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));

        if (in_array($ext, $allowedExtensions)) {
            $images[] = $imageDirectory . $file;
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Photo Gallery | Life at Shakuntlam Global School, Jaipur</title>
    <meta name="description" content="Take a look at the vibrant life at Shakuntlam Global School. Explore our gallery featuring school events, classroom activities, sports, and creative projects.">
    <link rel="canonical" href="https://shakuntlamglobalschool.com/gallery.php">

    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Shakuntlam Global School">
    <meta property="og:title" content="Photo Gallery | Life at Shakuntlam Global School, Jaipur">
    <meta property="og:description" content="Take a look at the vibrant life at Shakuntlam Global School. Explore our gallery featuring school events, classroom activities, sports, and creative projects.">
    <meta property="og:url" content="https://shakuntlamglobalschool.com/gallery.php">
    <meta property="og:image" content="https://shakuntlamglobalschool.com/assets/images/banner/homehero1.png">

    <link rel="shortcut icon" type="image/x-icon" href="assets/images/fav.png">

    <!-- Typography: Plus Jakarta Sans + Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">

    <!-- Icons & Scoped Design System -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/sgs-revamp.css">
</head>
<body class="sgs-body">
    <a class="sgs-skip-link" href="#main-content">Skip to main content</a>

    <!-- Top Utility Bar -->
    <div class="sgs-topbar">
        <div class="sgs-container sgs-topbar-inner">
            <ul class="sgs-topbar-list">
                <li>
                    <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                    <span>C-122 Chandra Gupt Nagar, Jagatpura, Jaipur</span>
                </li>
                <li>
                    <i class="fa-regular fa-clock" aria-hidden="true"></i>
                    <span>Mon – Sat: 8:00 AM – 2:30 PM</span>
                </li>
                <li>
                    <i class="fa-solid fa-phone" aria-hidden="true"></i>
                    <a href="tel:+919680064166">+91 96800 64166</a>
                </li>
                <li>
                    <i class="fa-regular fa-envelope" aria-hidden="true"></i>
                    <a href="mailto:info@shakuntlamglobalschool.com">info@shakuntlamglobalschool.com</a>
                </li>
            </ul>
            <div class="sgs-topbar-socials">
                <a href="https://wa.me/919680064166" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                <a href="https://www.facebook.com/Shakuntlamglobalschool" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="https://www.instagram.com/shakuntlam_global_school/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                <a href="https://www.youtube.com/@ShakuntlamGlobalSchool" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            </div>
        </div>
    </div>

    <!-- Unified Sticky Header -->
    <header class="sgs-header" data-sgs-header>
        <div class="sgs-container sgs-header-inner">
            <a href="index.html" class="sgs-logo" aria-label="Shakuntlam Global School Home">
                <img src="assets/images/logo/shakuntlamlogo.png" alt="Shakuntlam Global School" width="968" height="193">
            </a>

            <nav class="sgs-nav" aria-label="Main navigation">
                <ul class="sgs-nav-list">
                    <li class="sgs-nav-item">
                        <a class="sgs-nav-link" href="index.html">Home</a>
                    </li>
                    <li class="sgs-nav-item has-dropdown">
                        <a class="sgs-nav-link" href="about.html" aria-haspopup="true">About <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></a>
                        <ul class="sgs-dropdown">
                            <li><a href="about.html"><span>The School</span></a></li>
                            <li><a href="team.html"><span>Our Management</span></a></li>
                        </ul>
                    </li>
                    <li class="sgs-nav-item has-dropdown">
                        <a class="sgs-nav-link" href="course.html" aria-haspopup="true">Programs <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></a>
                        <ul class="sgs-dropdown">
                            <li><a href="little-nest.html"><span>Little Nest (Day Care)</span><span class="sgs-age-tag">1.8–8 yrs</span></a></li>
                            <li><a href="sunshine-play-group.html"><span>Sunshine (Play Group)</span><span class="sgs-age-tag">1.8+ yrs</span></a></li>
                            <li><a href="blossom-nursery.html"><span>Blossom (Nursery)</span><span class="sgs-age-tag">3+ yrs</span></a></li>
                            <li><a href="rainbow-junior-kg.html"><span>Rainbow (Junior KG)</span><span class="sgs-age-tag">4+ yrs</span></a></li>
                            <li><a href="shining-star-senior-kg.html"><span>Shining Star (Senior KG)</span><span class="sgs-age-tag">5+ yrs</span></a></li>
                            <li><a href="class-1st-2nd-3rd.html"><span>Foundation (Class 1st–6th)</span><span class="sgs-age-tag">6+ yrs</span></a></li>
                            <li><a href="course.html"><span>All Programs Overview</span></a></li>
                        </ul>
                    </li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="admission.html">Admissions</a></li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link is-active" href="gallery.php">Gallery</a></li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="faq.html">FAQ</a></li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="blogs.html">Blogs</a></li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="contact.html">Contact</a></li>
                </ul>
            </nav>

            <div class="sgs-header-actions">
                <a href="admission.html" class="sgs-btn sgs-btn--primary sgs-btn--sm">Admissions Open</a>
                <button type="button" class="sgs-menu-toggle" data-sgs-drawer-open aria-label="Open navigation menu" aria-expanded="false" aria-controls="sgs-mobile-drawer">
                    <i class="fa-solid fa-bars" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    </header>

    <!-- Mobile Off-Canvas Drawer -->
    <div class="sgs-drawer-backdrop" data-sgs-drawer-backdrop></div>
    <aside id="sgs-mobile-drawer" class="sgs-drawer" data-sgs-drawer aria-hidden="true" aria-label="Mobile Navigation">
        <div class="sgs-drawer-head">
            <img src="assets/images/logo/shakuntlamlogo.png" alt="Shakuntlam Global School" width="968" height="193">
            <button type="button" class="sgs-drawer-close" data-sgs-drawer-close aria-label="Close navigation menu">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </div>
        <ul class="sgs-drawer-nav">
            <li><a class="sgs-drawer-link" href="index.html">Home</a></li>
            <li>
                <button type="button" class="sgs-drawer-trigger" data-sgs-drawer-acc aria-expanded="false" aria-controls="drawer-about">
                    <span>About</span>
                    <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                </button>
                <ul id="drawer-about" class="sgs-drawer-sub">
                    <li><a href="about.html">The School</a></li>
                    <li><a href="team.html">Our Management</a></li>
                </ul>
            </li>
            <li>
                <button type="button" class="sgs-drawer-trigger" data-sgs-drawer-acc aria-expanded="true" aria-controls="drawer-programs">
                    <span>Programs</span>
                    <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                </button>
                <ul id="drawer-programs" class="sgs-drawer-sub is-open">
                    <li><a href="little-nest.html">Little Nest (Day Care)</a></li>
                    <li><a href="sunshine-play-group.html">Sunshine (Play Group)</a></li>
                    <li><a href="blossom-nursery.html">Blossom (Nursery)</a></li>
                    <li><a href="rainbow-junior-kg.html">Rainbow (Junior KG)</a></li>
                    <li><a href="shining-star-senior-kg.html">Shining Star (Senior KG)</a></li>
                    <li><a href="class-1st-2nd-3rd.html">Foundation (Class 1st–6th)</a></li>
                    <li><a href="course.html">All Programs Overview</a></li>
                </ul>
            </li>
            <li><a class="sgs-drawer-link" href="admission.html">Admissions</a></li>
            <li><a class="sgs-drawer-link" href="gallery.php">Gallery</a></li>
            <li><a class="sgs-drawer-link" href="faq.html">FAQ</a></li>
            <li><a class="sgs-drawer-link" href="blogs.html">Blogs</a></li>
            <li><a class="sgs-drawer-link" href="contact.html">Contact Us</a></li>
        </ul>
        <div class="sgs-drawer-cta">
            <a href="admission.html" class="sgs-btn sgs-btn--primary">Apply for Admission</a>
            <a href="tel:+919680064166" class="sgs-btn sgs-btn--secondary"><i class="fa-solid fa-phone" aria-hidden="true"></i> +91 96800 64166</a>
        </div>
    </aside>

    <main id="main-content">
        <section class="sgs-page-hero">
            <div class="sgs-container">
                <nav class="sgs-breadcrumb" aria-label="Breadcrumb">
                    <a href="index.html">Home</a>
                    <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    <span aria-current="page">Gallery</span>
                </nav>
                <div class="sgs-page-hero-grid">
                    <div class="sgs-page-hero-copy">
                        <span class="sgs-eyebrow sgs-eyebrow--green"><i class="fa-solid fa-images" aria-hidden="true"></i> Campus Memories</span>
                        <h1 class="sgs-page-title">School Photo Gallery</h1>
                        <p class="sgs-page-lead">Moments of learning, creativity, stage performances, and celebrations at Shakuntlam Global School, Jagatpura.</p>
                    </div>
                    <div class="sgs-page-hero-actions">
                        <a href="admission.html" class="sgs-btn sgs-btn--primary">Apply for Admission</a>
                    </div>
                </div>
            </div>
        </section>

        <section class="sgs-section">
            <div class="sgs-container">
                <?php if (!empty($images)): ?>
                    <div class="sgs-gallery-grid">
                        <?php foreach ($images as $index => $url): ?>
                            <button type="button"
                                class="sgs-gallery-card"
                                data-sgs-lightbox-src="<?php echo htmlspecialchars($url, ENT_QUOTES, 'UTF-8'); ?>"
                                data-sgs-lightbox-alt="Shakuntlam Global School Campus Photo <?php echo (int)($index + 1); ?>">
                                <img src="<?php echo htmlspecialchars($url, ENT_QUOTES, 'UTF-8'); ?>"
                                     alt="Shakuntlam Global School Campus Photo <?php echo (int)($index + 1); ?>"
                                     loading="lazy"
                                     decoding="async">
                                <span class="sgs-gallery-zoom" aria-hidden="true">
                                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                                </span>
                            </button>
                        <?php endforeach; ?>
                    </div>
                <?php else: ?>
                    <div class="sgs-notice-box" style="text-align: center;">
                        <p>Gallery images not found. Please ensure images exist in the <strong><?php echo htmlspecialchars($imageDirectory, ENT_QUOTES, 'UTF-8'); ?></strong> directory.</p>
                    </div>
                <?php endif; ?>
            </div>
        </section>

        <section class="sgs-cta-section">
            <div class="sgs-container">
                <div class="sgs-cta-box">
                    <div class="sgs-cta-copy">
                        <span class="sgs-eyebrow">AY 2026–27 Admissions Open</span>
                        <h2>Ready to Visit Shakuntlam Global School?</h2>
                        <p>Meet our educators at C-122 Chandra Gupt Nagar, Jagatpura, Jaipur or submit an admission enquiry online.</p>
                    </div>
                    <div class="sgs-cta-actions">
                        <a href="admission.html" class="sgs-btn sgs-btn--white">
                            Apply for Admission <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                        </a>
                        <a href="https://wa.me/919680064166" target="_blank" rel="noopener" class="sgs-btn sgs-btn--outline-white">
                            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp Us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Unified Footer -->
    <footer class="sgs-footer">
        <div class="sgs-container">
            <div class="sgs-footer-enquiry">
                <div class="sgs-footer-enquiry-copy">
                    <h3>Enroll your toddler TODAY for AY 2026–27</h3>
                    <p>Leave your email and our Jagatpura admissions team will send program &amp; fee details.</p>
                </div>
                <form class="sgs-footer-form" data-sgs-enquiry-form novalidate>
                    <input type="hidden" name="_subject" value="New AY 2026-27 Quick Enquiry">
                    <input type="hidden" name="_captcha" value="false">
                    <div class="sgs-footer-form-row">
                        <label for="footer-email" class="sgs-sr-only">Email Address</label>
                        <input id="footer-email" type="email" name="email" placeholder="Enter parent's email address" required>
                        <button type="submit" class="sgs-btn sgs-btn--primary sgs-btn--sm">Enquiry Now</button>
                    </div>
                    <div class="sgs-form-status" data-sgs-form-status aria-live="polite"></div>
                </form>
            </div>

            <div class="sgs-footer-grid">
                <div class="sgs-footer-brand">
                    <a href="index.html" aria-label="Shakuntlam Global School">
                        <img src="assets/images/logo/shakuntlamlogo.png" alt="Shakuntlam Global School" width="968" height="193" loading="lazy" decoding="async">
                    </a>
                    <p>Shakuntlam Global School is a nurturing foundation school from Day Care and Play Group to Class 6th+ in Jagatpura, Jaipur.</p>
                    <ul class="sgs-footer-contact">
                        <li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>C-122 Chandra Gupt Nagar, Jagatpura, Jaipur</span></li>
                        <li><i class="fa-solid fa-phone" aria-hidden="true"></i><a href="tel:+919680064166">+91 96800 64166</a></li>
                        <li><i class="fa-solid fa-phone" aria-hidden="true"></i><a href="tel:+918764242705">+91 87642 42705</a></li>
                        <li><i class="fa-regular fa-envelope" aria-hidden="true"></i><a href="mailto:info@shakuntlamglobalschool.com">info@shakuntlamglobalschool.com</a></li>
                    </ul>
                    <div class="sgs-footer-socials">
                        <a href="https://wa.me/919680064166" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                        <a href="https://www.facebook.com/Shakuntlamglobalschool" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                        <a href="https://www.instagram.com/shakuntlam_global_school/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                        <a href="https://www.youtube.com/@ShakuntlamGlobalSchool" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                    </div>
                </div>

                <div class="sgs-footer-col">
                    <h4>Quick Links</h4>
                    <ul class="sgs-footer-links">
                        <li><a href="about.html">The School</a></li>
                        <li><a href="team.html">Our Management</a></li>
                        <li><a href="admission.html">Admissions</a></li>
                        <li><a href="gallery.php">Photo Gallery</a></li>
                        <li><a href="faq.html">Parent FAQ</a></li>
                        <li><a href="blogs.html">Blogs &amp; Tips</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                    </ul>
                </div>

                <div class="sgs-footer-col">
                    <h4>Our Programs</h4>
                    <ul class="sgs-footer-links">
                        <li><a href="little-nest.html">Little Nest (Day Care)</a></li>
                        <li><a href="sunshine-play-group.html">Sunshine (Play Group)</a></li>
                        <li><a href="blossom-nursery.html">Blossom (Nursery)</a></li>
                        <li><a href="rainbow-junior-kg.html">Rainbow (Junior KG)</a></li>
                        <li><a href="shining-star-senior-kg.html">Shining Star (Senior KG)</a></li>
                        <li><a href="class-1st-2nd-3rd.html">Foundation (Class 1st–6th)</a></li>
                        <li><a href="course.html">All Programs Overview</a></li>
                    </ul>
                </div>

                <div class="sgs-footer-col">
                    <h4>Campus Hours</h4>
                    <div class="sgs-hours-card">
                        <strong>School &amp; Office Hours</strong>
                        <p>Monday – Saturday<br>8:00 AM to 2:30 PM</p>
                        <div class="sgs-hours-note">
                            <strong>Little Nest Day Care</strong>
                            <span>8:00 AM to 6:00 PM</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="sgs-footer-bottom">
                <p>Copyright &copy; 2026 Shakuntlam Global School. All rights reserved.</p>
                <p>Smart Kids Smart Planet &bull; Jagatpura, Jaipur</p>
            </div>
        </div>
    </footer>

    <!-- Desktop Floating Quick Links -->
    <div class="sgs-float-rail" aria-label="Quick Contact Actions">
        <a href="tel:+919680064166" class="sgs-float-pill sgs-float-pill--call">
            <i class="fa-solid fa-phone" aria-hidden="true"></i>
            <span>+91 96800 64166</span>
        </a>
        <a href="admission.html" class="sgs-float-pill sgs-float-pill--apply">
            <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
            <span>Apply Now</span>
        </a>
        <a href="https://wa.me/919680064166" target="_blank" rel="noopener" class="sgs-float-pill sgs-float-pill--wa">
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
            <span>WhatsApp</span>
        </a>
    </div>

    <!-- Mobile Sticky Bottom Bar -->
    <nav class="sgs-mobile-bar" aria-label="Mobile Quick Actions">
        <div class="sgs-mobile-bar-grid">
            <a href="tel:+919680064166" class="sgs-mb-call"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call</a>
            <a href="https://wa.me/919680064166" target="_blank" rel="noopener" class="sgs-mb-wa"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>
            <a href="admission.html" class="sgs-mb-apply"><i class="fa-solid fa-file-pen" aria-hidden="true"></i> Apply Now</a>
        </div>
    </nav>

    <!-- Virtual Tour / Program Video Modal -->
    <div class="sgs-modal" data-sgs-video-modal aria-hidden="true" role="dialog" aria-modal="true" aria-label="Campus Video">
        <div class="sgs-modal-dialog">
            <button type="button" class="sgs-modal-close" data-sgs-modal-close aria-label="Close video">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="sgs-modal-video">
                <iframe src="" title="Shakuntlam Global School Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
            </div>
        </div>
    </div>

    <!-- Image Lightbox Modal -->
    <div class="sgs-modal" data-sgs-img-modal aria-hidden="true" role="dialog" aria-modal="true" aria-label="Photo Preview">
        <div class="sgs-modal-dialog">
            <button type="button" class="sgs-modal-close" data-sgs-modal-close aria-label="Close image">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="sgs-modal-img-wrap">
                <img src="" alt="Campus Photo">
            </div>
        </div>
    </div>

    <script src="assets/js/sgs-revamp.js" defer></script>
</body>

</html>