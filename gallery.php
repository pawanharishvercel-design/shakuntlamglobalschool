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
    <meta name="description" content="Take a look at the vibrant life at Shakuntlam Global School. Explore our gallery featuring school events, classroom activities, sports, and creative projects by our talented students.">
    <link rel="canonical" href="https://shakuntlamglobalschool.com/gallery.php">

    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Shakuntlam Global School">
    <meta property="og:title" content="Photo Gallery | Life at Shakuntlam Global School, Jaipur">
    <meta property="og:description" content="Take a look at the vibrant life at Shakuntlam Global School. Explore our gallery featuring school events, classroom activities, sports, and creative projects by our talented students.">
    <meta property="og:url" content="https://shakuntlamglobalschool.com/gallery.php">
    <meta property="og:image" content="https://shakuntlamglobalschool.com/assets/images/banner/homehero1.png">

    <link rel="shortcut icon" type="image/x-icon" href="assets/images/fav.png">

    <!-- Typography: Fredoka (Display) + Nunito (Body) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap">

    <!-- Icons & Design System -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/theme.css">
    <link rel="stylesheet" href="assets/css/styles.min.css">

</head>
<body>
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <!-- Top Utility Bar -->
    <div class="sgs-topbar">
        <div class="sgs-container sgs-topbar-inner">
            <ul class="sgs-topbar-list">
                <li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>C-122 Chandra Gupt Nagar, Jagatpura, Jaipur</span></li>
                <li><i class="fa-regular fa-clock" aria-hidden="true"></i><span>Mon – Sat: 8:00 AM – 2:30 PM</span></li>
                <li><i class="fa-solid fa-phone" aria-hidden="true"></i><a href="tel:+919680064166">+91 96800 64166</a></li>
                <li><i class="fa-regular fa-envelope" aria-hidden="true"></i><a href="mailto:info@shakuntlamglobalschool.com">info@shakuntlamglobalschool.com</a></li>
            </ul>
            <div class="sgs-topbar-socials">
                <a href="https://wa.me/919680064166" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                <a href="https://www.facebook.com/Shakuntlamglobalschool" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="https://www.instagram.com/shakuntlam_global_school/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                <a href="https://www.youtube.com/@ShakuntlamGlobalSchool" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            </div>
        </div>
    </div>

    <!-- Sticky Header -->
    <header class="sgs-header" data-sgs-header>
        <div class="sgs-container sgs-header-inner">
            <a href="index.html" class="sgs-logo" aria-label="Shakuntlam Global School Home">
                <img src="assets/images/logo/shakuntlamlogo.png" alt="Shakuntlam Global School" width="968" height="193">
            </a>

            <nav class="sgs-nav" aria-label="Main navigation">
                <ul class="sgs-nav-list">
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="index.html">Home</a></li>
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
                            <li><a href="class-1st-2nd-3rd.html"><span>Class 1st–6th</span><span class="sgs-age-tag">6+ yrs</span></a></li>
                            <li><a href="course.html"><span>All Programs</span></a></li>
                        </ul>
                    </li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link is-active" href="gallery.php">Gallery</a></li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="faq.html">FAQ</a></li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="blogs.html">Blogs</a></li>
                    <li class="sgs-nav-item"><a class="sgs-nav-link" href="contact.html">Contact</a></li>
                </ul>
            </nav>

            <div class="sgs-header-actions">
                <a href="admission.html" class="sgs-btn sgs-btn--admission sgs-btn--sm">Admissions</a>
                <button type="button" class="sgs-menu-toggle" data-sgs-drawer-open aria-label="Open navigation menu" aria-expanded="false" aria-controls="sgs-mobile-drawer">
                    <i class="fa-solid fa-bars" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    </header>

    <!-- Mobile Hamburger Drawer -->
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
                    <li><a href="class-1st-2nd-3rd.html">Class 1st to 6th</a></li>
                    <li><a href="course.html">All Programs</a></li>
                </ul>
            </li>
            <li><a class="sgs-drawer-link" href="admission.html">Admissions</a></li>
            <li><a class="sgs-drawer-link" href="gallery.php">Gallery</a></li>
            <li><a class="sgs-drawer-link" href="faq.html">FAQ</a></li>
            <li><a class="sgs-drawer-link" href="blogs.html">Blogs</a></li>
            <li><a class="sgs-drawer-link" href="contact.html">Contact Us</a></li>
        </ul>
        <div class="sgs-drawer-cta">
            <a href="admission.html" class="sgs-btn sgs-btn--admission">Admissions Enquiry</a>
            <a href="tel:+919680064166" class="sgs-btn sgs-btn--primary"><i class="fa-solid fa-phone" aria-hidden="true"></i> +91 96800 64166</a>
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
                        <span class="sgs-badge sgs-badge--green"><i class="fa-solid fa-images" aria-hidden="true"></i> Campus Memories</span>
                        <h1 class="sgs-page-title">School Gallery</h1>
                        <p class="sgs-page-lead">Moments from school events, classroom activities, sports, and creative projects at Shakuntlam Global School.</p>
                    </div>
                    <div class="sgs-page-hero-actions">
                        <a href="admission.html" class="sgs-btn sgs-btn--admission">Admissions</a>
                    </div>
                </div>
            </div>
        </section>

        <section class="sgs-section sgs-section--cream">
            <div class="sgs-container">
                <?php if (!empty($images)): ?>
                    <div class="sgs-gallery-grid sgs-stagger">
                        <?php foreach ($images as $index => $url): ?>
                            <?php
                            $sizeInfo = @getimagesize($url);
                            $imgW = $sizeInfo ? (int)$sizeInfo[0] : 1200;
                            $imgH = $sizeInfo ? (int)$sizeInfo[1] : 900;
                            ?>
                            <button type="button"
                                class="sgs-gallery-card"
                                aria-label="Open gallery photo <?php echo (int)($index + 1); ?>"
                                data-sgs-lightbox-src="<?php echo htmlspecialchars($url, ENT_QUOTES, 'UTF-8'); ?>"
                                data-sgs-lightbox-alt="Shakuntlam Global School Gallery Image <?php echo (int)($index + 1); ?>">
                                <?php
                                $baseName = pathinfo($url, PATHINFO_FILENAME);
                                $webpFull = 'assets/images/gallery-webp/' . $baseName . '.webp';
                                $webp600 = 'assets/images/gallery-webp/' . $baseName . '-600w.webp';
                                ?>
                                <?php if (file_exists($webpFull) && file_exists($webp600)): ?>
                                    <picture>
                                        <source srcset="<?php echo htmlspecialchars($webp600, ENT_QUOTES, 'UTF-8'); ?> 600w, <?php echo htmlspecialchars($webpFull, ENT_QUOTES, 'UTF-8'); ?> 1200w" sizes="(max-width: 768px) 100vw, 33vw" type="image/webp">
                                        <img src="<?php echo htmlspecialchars($url, ENT_QUOTES, 'UTF-8'); ?>"
                                             alt="Shakuntlam Global School Gallery Image <?php echo (int)($index + 1); ?>"
                                             width="<?php echo $imgW; ?>"
                                             height="<?php echo $imgH; ?>"
                                             loading="lazy"
                                             decoding="async">
                                    </picture>
                                <?php else: ?>
                                    <img src="<?php echo htmlspecialchars($url, ENT_QUOTES, 'UTF-8'); ?>"
                                         alt="Shakuntlam Global School Gallery Image <?php echo (int)($index + 1); ?>"
                                         width="<?php echo $imgW; ?>"
                                         height="<?php echo $imgH; ?>"
                                         loading="lazy"
                                         decoding="async">
                                <?php endif; ?>
                                <span class="sgs-gallery-zoom" aria-hidden="true">
                                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                                </span>
                            </button>
                        <?php endforeach; ?>
                    </div>
                <?php else: ?>
                    <div class="sgs-notice-box sgs-text-center">
                        <p>Images not found. Please ensure images exist in the <strong><?php echo htmlspecialchars($imageDirectory, ENT_QUOTES, 'UTF-8'); ?></strong> directory.</p>
                    </div>
                <?php endif; ?>
            </div>
        </section>

        <section class="sgs-section sgs-section--cream">
            <div class="sgs-container">
                <div class="sgs-cta-box sgs-reveal">
                    <div class="sgs-cta-copy">
                        <span class="sgs-badge"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> AY 2026–27 Admissions Open</span>
                        <h2>Give Your Child a Joyful, Confident Start</h2>
                        <p>Visit C-122 Chandra Gupt Nagar, Jagatpura, Jaipur or submit an admission enquiry online.</p>
                    </div>
                    <div class="sgs-cta-actions">
                        <a href="admission.html" class="sgs-btn sgs-btn--admission">Admission Enquiry <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
                        <a href="contact.html" class="sgs-btn sgs-btn--outline-white">Visit Campus</a>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <div class="sgs-wave-divider sgs-wave-divider--navy"><svg viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0,22 C240,48 480,0 720,22 C960,44 1200,0 1440,22 L1440,44 L0,44 Z"/></svg></div>
    <!-- Consistent Navy Footer -->
    <footer class="sgs-footer">
        <div class="sgs-container">
            <div class="sgs-footer-enquiry">
                <div>
                    <h2>Enroll your toddler TODAY for AY 2026–27</h2>
                    <p>Leave your email and our Jagatpura admissions team will reach out with details.</p>
                </div>
                <form class="sgs-footer-form" data-sgs-enquiry-form novalidate>
                    <input type="hidden" name="_subject" value="New AY 2026-27 Quick Enquiry">
                    <input type="hidden" name="_captcha" value="false">
                    <div class="sgs-footer-form-row">
                        <label for="footer-email" class="sr-only">Email Address</label>
                        <input id="footer-email" type="email" name="email" placeholder="Enter Your Email" required>
                        <button type="submit" class="sgs-btn sgs-btn--admission sgs-btn--sm">Enquiry Now</button>
                    </div>
                    <div class="sgs-form-status" data-sgs-form-status aria-live="polite"></div>
                </form>
            </div>

            <div class="sgs-footer-grid">
                <div class="sgs-footer-brand">
                    <a href="index.html" class="sgs-footer-logo-wrap" aria-label="Shakuntlam Global School">
                        <img src="assets/images/logo/shakuntlamlogo.png" alt="Shakuntlam Global School" width="968" height="193" loading="lazy" decoding="async">
                    </a>
                    <p>Shakuntlam Global School is a foundation school from Play Group to Class 8th in Jaipur.</p>
                    <ul class="sgs-footer-contact">
                        <li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><a href="https://maps.google.com/?q=Shakuntlam+Global+School+Jaipur" target="_blank" rel="noopener">C-122 Chandra Gupt Nagar, Jagatpura, Jaipur (View Map)</a></li>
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
                    <h3>Quick Links</h3>
                    <ul class="sgs-footer-links">
                        <li><a href="about.html">The School</a></li>
                        <li><a href="team.html">Management</a></li>
                        <li><a href="admission.html">Admissions</a></li>
                        <li><a href="gallery.php">Gallery</a></li>
                        <li><a href="faq.html">FAQ</a></li>
                        <li><a href="blogs.html">Blogs</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                    </ul>
                </div>

                <div class="sgs-footer-col">
                    <h3>Our Programs</h3>
                    <ul class="sgs-footer-links">
                        <li><a href="little-nest.html">Little Nest (Day Care)</a></li>
                        <li><a href="sunshine-play-group.html">Sunshine (Play Group)</a></li>
                        <li><a href="blossom-nursery.html">Blossom (Nursery)</a></li>
                        <li><a href="rainbow-junior-kg.html">Rainbow (Junior KG)</a></li>
                        <li><a href="shining-star-senior-kg.html">Shining Star (Senior KG)</a></li>
                        <li><a href="class-1st-2nd-3rd.html">Class 1st to 6th</a></li>
                        <li><a href="course.html">All Programs</a></li>
                    </ul>
                </div>

                <div class="sgs-footer-col">
                    <h3>School Hours</h3>
                    <div class="sgs-hours-card">
                        <strong>Monday – Saturday</strong>
                        <p>8:00 AM to 2:30 PM</p>
                        <div class="sgs-hours-note">
                            <strong>Little Nest Day Care</strong>
                            <span>8:00 AM to 6:00 PM</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="sgs-footer-bottom">
                <p>Copyright &copy; 2026 Shakuntlam Global School. Smart Kids Smart Planet.</p>
                <p><a href="https://maps.google.com/?q=Shakuntlam+Global+School+Jaipur" target="_blank" rel="noopener"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Open Campus Location in Google Maps</a></p>
            </div>
        </div>
    </footer>

    <!-- Desktop Floating Quick Links -->
    <div class="sgs-float-rail" aria-label="Quick Contact Actions">
        <a href="tel:+919680064166" class="sgs-float-pill sgs-float-pill--call">
            <i class="fa-solid fa-phone" aria-hidden="true"></i>
            <span>+91 96800 64166</span>
        </a>
        <a href="https://wa.me/919680064166" target="_blank" rel="noopener" class="sgs-float-pill sgs-float-pill--wa">
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
            <span>WhatsApp</span>
        </a>
    </div>

    <!-- Floating Call & WhatsApp Buttons on Mobile -->
    <div class="sgs-mobile-fab" aria-label="Mobile Quick Contact">
        <a href="tel:+919680064166" class="sgs-fab-btn sgs-fab-btn--call" aria-label="Call Shakuntlam Global School">
            <i class="fa-solid fa-phone" aria-hidden="true"></i><span>Call</span>
        </a>
        <a href="https://wa.me/919680064166" target="_blank" rel="noopener" class="sgs-fab-btn sgs-fab-btn--wa" aria-label="Chat on WhatsApp">
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>WhatsApp</span>
        </a>
    </div>

    <!-- Video Tour Modal -->
    <div class="sgs-modal" data-sgs-video-modal aria-hidden="true" role="dialog" aria-modal="true" aria-label="Campus Video">
        <div class="sgs-modal-dialog">
            <button type="button" class="sgs-modal-close" data-sgs-modal-close aria-label="Close video">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div class="sgs-modal-video">
                <iframe src="" title="Shakuntlam Global School Virtual Tour" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
            </div>
        </div>
    </div>

    <!-- Image Lightbox (Keyboard Arrows + Esc + Touch Swipe) -->
    <div class="sgs-modal" data-sgs-img-modal aria-hidden="true" role="dialog" aria-modal="true" aria-label="Photo Lightbox">
        <div class="sgs-modal-dialog">
            <button type="button" class="sgs-modal-close" data-sgs-modal-close aria-label="Close lightbox">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <button type="button" class="sgs-modal-nav sgs-modal-nav--prev" data-sgs-lb-prev aria-label="Previous photo">
                <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
            </button>
            <button type="button" class="sgs-modal-nav sgs-modal-nav--next" data-sgs-lb-next aria-label="Next photo">
                <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
            <div class="sgs-modal-img-wrap">
                <img src="assets/images/fav.png" alt="Campus Photo" width="1200" height="800">
            </div>
        </div>
    </div>

    <script src="assets/js/app.min.js" defer></script>
</body>

</html>