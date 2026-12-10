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
    
    <link rel="shortcut icon" type="image/x-icon" href="assets/images/fav.png">
    <link rel="stylesheet" href="assets/css/plugins/fontawesome-6.css">
    <link rel="stylesheet" href="assets/css/plugins/swiper.min.css">
    <link rel="stylesheet" href="assets/css/vendor/magnific-popup.css">
    <link rel="stylesheet" href="assets/css/vendor/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/vendor/jquery-ui.css">
    <link rel="stylesheet" href="assets/css/vendor/metismenu.css">
    <link rel="stylesheet" href="assets/css/style.css">
    
    <style>
        /* --- BULLETPROOF: Floating Side Buttons --- */
        #side-quick-links {
            position: fixed;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            z-index: 999999 !important;
        }
        #side-quick-links * { box-sizing: border-box !important; }
        #side-quick-links ul {
            display: flex !important; flex-direction: column !important; align-items: flex-end !important;
            gap: 20px !important; list-style: none !important; padding: 0 !important; margin: 0 !important; background: transparent !important;
        }
        #side-quick-links ul li {
            background: #ffffff !important; width: 70px !important; height: 60px !important; display: flex !important; align-items: center !important;
            justify-content: flex-start !important; box-shadow: -4px 4px 15px rgba(0,0,0,0.08) !important; transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1) !important;
            border-top-left-radius: 30px !important; border-bottom-left-radius: 30px !important; overflow: hidden !important; cursor: pointer !important; position: relative !important;
        }
        #side-quick-links ul li:hover { width: 200px !important; }
        #side-quick-links ul li a {
            display: flex !important; align-items: center !important; width: 100% !important; height: 100% !important; text-decoration: none !important;
            padding: 0 0 0 20px !important; background: transparent !important;
        }
        #side-quick-links i { font-size: 24px !important; width: 24px !important; height: 24px !important; line-height: 24px !important; text-align: center !important; transition: color 0.3s ease !important; flex-shrink: 0 !important; }
        #side-quick-links ul li.call i { color: #4285F4 !important; }
        #side-quick-links ul li.marker i { color: #EA4335 !important; }
        #side-quick-links ul li.whatapp i { color: #25D366 !important; }
        #side-quick-links ul li.call:hover { background-color: #4285F4 !important; }
        #side-quick-links ul li.marker:hover { background-color: #EA4335 !important; }
        #side-quick-links ul li.whatapp:hover { background-color: #25D366 !important; }
        #side-quick-links ul li:hover i { color: #ffffff !important; }
        #side-quick-links .content {
            white-space: nowrap !important; color: #ffffff !important; opacity: 0 !important; margin-left: 14px !important; font-family: Arial, Helvetica, sans-serif !important;
            font-weight: 600 !important; font-size: 16px !important; transition: opacity 0.3s ease-in-out !important; pointer-events: none !important; line-height: 1 !important;
        }
        #side-quick-links ul li:hover .content { opacity: 1 !important; }
        @media (max-width: 768px) {
            #side-quick-links ul { gap: 15px !important; }
            #side-quick-links ul li { width: 56px !important; height: 48px !important; border-radius: 24px 0 0 24px !important; }
            #side-quick-links ul li a { padding: 0 0 0 16px !important; }
            #side-quick-links i { font-size: 20px !important; width: 20px !important; height: 20px !important; line-height: 20px !important; }
            #side-quick-links .content { font-size: 14px !important; margin-left: 10px !important; }
        }

        /* --- PREMIUM 3x3 STYLISH GALLERY GRID --- */
        .gallery-wrapper {
            position: relative;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.06);
            transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
            background: #000;
            margin-bottom: 25px;
        }

        .gallery-wrapper:hover {
            box-shadow: 0 12px 25px rgba(0,0,0,0.15);
            transform: translateY(-5px);
        }

        .gallery-wrapper .image {
            width: 100%;
            height: 100%;
        }

        .gallery-wrapper .image img {
            width: 100%;
            aspect-ratio: 4/3;
            object-fit: cover;
            display: block;
            transition: transform 0.5s ease;
            opacity: 1;
        }

        .gallery-wrapper:hover .image img {
            transform: scale(1.1);
            opacity: 0.6;
        }

        .overlay-icon {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
            color: #ffffff;
            width: 60px;
            height: 60px;
            background: rgba(255, 211, 53, 0.9);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            z-index: 2;
            pointer-events: none;
        }

        .gallery-wrapper:hover .overlay-icon {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }

        .gallery-image {
            display: block;
            width: 100%;
            height: 100%;
            position: relative;
        }
    </style>
</head>

<body>
    <!-- Side Quick Links -->
    <div id="side-quick-links">
        <ul>
            <li class="call">
                <a href="tel:+919680064166">
                    <i class="fa-solid fa-phone"></i>
                    <div class="content">+91 96800 64166</div>
                </a>
            </li>
            <li class="marker">
                <a href="admission.html">
                    <i class="fa-solid fa-file-lines"></i>
                    <div class="content">Apply Now</div>
                </a>
            </li>
            <li class="whatapp">
                <a href="https://wa.me/919680064166" target="_blank">
                    <i class="fa-brands fa-whatsapp"></i>
                    <div class="content">WhatsApp</div>
                </a>
            </li>
        </ul>
    </div>

    <!-- Header -->
    <header class="header-one header--sticky">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="header-one-wrapper">
                        <div class="left-side-header">
                            <a href="index.html" class="logo-area">
                                <img src="assets/images/logo/shakuntlamlogo.png" alt="Shakuntlam Global School" width="250" height="auto">
                            </a>
                        </div>
                        <div class="main-nav-one">
                            <nav>
                                <ul>
                                    <li><a class="nav-link" href="index.html">Home</a></li>
                                    <li class="has-dropdown">
                                        <a class="nav-link" href="#">About</a>
                                        <ul class="submenu">
                                            <li><a href="about.html">The School</a></li>
                                            <li><a href="team.html">Our Management</a></li>
                                        </ul>
                                    </li>
                                    <li class="has-dropdown">
                                        <a class="nav-link" href="#">Programs</a>
                                        <ul class="submenu">
                                            <li><a href="sunshine-play-group.html">Sunshine (Play Group)</a></li>
                                            <li><a href="blossom-nursery.html">Blossom (Nursery)</a></li>
                                            <li><a href="rainbow-junior-kg.html">Rainbow (Junior KG)</a></li>
                                            <li><a href="shining-star-senior-kg.html">Shining Star (Senior KG)</a></li>
                                            <li><a href="class-1st-2nd-3rd.html">Class 1st to 6th</a></li>
                                        </ul>
                                    </li>
                                    <li><a class="nav-link" href="admission.html">Admission</a></li>
                                    <li><a class="nav-link" href="gallery.php">Gallery</a></li>
                                    <li><a class="nav-link" href="faq.html">FAQ</a></li>
                                    <li><a class="nav-link" href="contact.html">Contact us</a></li>
                                </ul>
                            </nav>
                        </div>
                        <div class="header-right-area-one">
                            <div class="buttons-area">
                                <a href="contact.html" class="rts-btn btn-primary border-radius">Enroll Now</a>
                            </div>
                            <div class="menu-btn" id="menu-btn">
                                <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect y="14" width="20" height="2" fill="#1F1F25"></rect>
                                    <rect y="7" width="20" height="2" fill="#1F1F25"></rect>
                                    <rect width="20" height="2" fill="#1F1F25"></rect>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <!-- Breadcrumb Area -->
    <div class="rts-breadcrumb-area rts-section-gap bg_image" style="padding-top: 180px;">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="breadcrumb-main-wrapper">
                        <div class="pagination-wrapper">
                            <a href="index.html">Home</a>
                            <i class="fa-regular fa-chevron-right"></i>
                            <a class="active" href="gallery.php">Gallery</a>
                        </div>
                        <h2 class="title">School Gallery</h2>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Dynamic PHP Gallery Area -->
    <div class="rts-gallery-area rts-section-gap">
        <div class="container">
            <div class="row g-4 grid" id="gallery-grid">             
                
                <?php if (!empty($images)): ?>
                    <?php foreach ($images as $url): ?>
                        <div class="col-lg-4 col-md-6 col-sm-12 grid-item">
                            <div class="gallery-wrapper">
                                <a href="<?php echo htmlspecialchars($url); ?>" class="gallery-image popup-image">
                                    <div class="image">
                                        <img src="<?php echo htmlspecialchars($url); ?>" alt="Gallery Image" loading="lazy">
                                    </div>
                                    <div class="overlay-icon">
                                        <i class="fa-solid fa-magnifying-glass-plus"></i>
                                    </div>
                                </a>
                            </div>
                        </div>
                    <?php endforeach; ?>
                <?php else: ?>
                    <div class="col-12 text-center" style="padding: 40px;">
                        <p style="font-size: 18px; color: #666;">Images not found. Please ensure images exist in the <strong><?php echo htmlspecialchars($imageDirectory); ?></strong> directory.</p>
                    </div>
                <?php endif; ?>

            </div> 
        </div>    
    </div>   

    <!-- Footer Area -->
    <div class="rts-footer-area section-bg">
        <div class="container">
            <div class="footer-top">
                <form action="#">
                    <h3 class="form-title">Enroll your toddler TODAY for AY 2026-27</h3>
                    <div class="form-inner">
                        <input type="email" name="Email" placeholder="Enter Your Email" required>
                        <button type="submit" class="rts-btn btn-primary border-radius">Enquiry Now</button>
                    </div>
                </form>
            </div>
            <div class="row ptb--65">
                <div class="col-lg-12">
                    <div class="footer-one-main-wrapper">
                        <div class="footer-single-wized left-logo">
                            <div class="head">
                                <a href="index.html">
                                    <img src="assets/images/logo/shakuntlamlogo.png" alt="logo" loading="lazy">
                                </a>
                            </div>
                            <div class="body">
                                <p class="dsic">
                                    Shakuntlam Global School is a foundation school from Play Group to Class 8th in Jaipur.
                                </p>
                                <ul class="wrapper-list">
                                    <li><i class="fa-regular fa-location-dot"></i>C-122 Chandra Gupt Nagar, Jagatpura, Jaipur </li>
                                    <li><i class="fa-regular fa-phone"></i><a href="tel:+919680064166">+91 96800 64166</a></li>
                                </ul>
                                <div class="social-icons-footer" style="margin-top: 20px;">
                                    <ul style="list-style: none; padding: 0; display: flex; gap: 20px;">
                                        <li>
                                            <a href="https://wa.me/+919680064166" target="_blank" aria-label="WhatsApp" style="font-size: 20px; color: #6c757d;">
                                                <i class="fa-brands fa-whatsapp"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.facebook.com/Shakuntlamglobalschool" target="_blank" aria-label="Facebook" style="font-size: 20px; color: #6c757d;">
                                                <i class="fa-brands fa-facebook-f"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/shakuntlam_global_school/?next=%2F" target="_blank" aria-label="Instagram" style="font-size: 20px; color: #6c757d;">
                                                <i class="fa-brands fa-instagram"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://youtu.be/qRruFrcBfu4" target="_blank" aria-label="YouTube" style="font-size: 20px; color: #6c757d;">
                                                <i class="fa-brands fa-youtube"></i>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div class="footer-single-wized">
                            <div class="head">
                                <h6 class="title">Quick Links</h6>
                            </div>
                            <div class="body">
                                <ul class="menu">
                                    <li><a href="about.html">The School</a></li>
                                    <li><a href="team.html">Management</a></li>
                                    <li><a href="admission.html">Admissions</a></li>
                                    <li><a href="gallery.php">Gallery</a></li>
                                    <li><a href="contact.html">Contact Us</a></li>
                                    <li><a href="https://shakuntlamglobalschool.com/blog">Blogs</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="footer-single-wized">
                            <div class="head">
                                <h6 class="title">Our Programs</h6>
                            </div>
                            <div class="body">
                                <ul class="menu">
                                    <li><a href="sunshine-play-group.html">Play Group</a></li>
                                    <li><a href="blossom-nursery.html">Nursery</a></li>
                                    <li><a href="rainbow-junior-kg.html">Junior KG</a></li>
                                    <li><a href="shining-star-senior-kg.html">Senior KG</a></li>
                                    <li><a href="class-1st-2nd-3rd.html">Class 1st to 6th</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="footer-single-wized input-area">
                            <div class="head">
                                <h6 class="title">School Hours</h6>
                            </div>
                            <div class="body">
                                <ul>
                                    <li class="post-area">
                                        <div class="content">
                                            <p class="date">Monday - Saturday</p>
                                            <h6 class="post-title">8:00 AM to 2:30 PM</h6>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Copyright Area -->
    <div class="copyright-area-one-border">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="copyright-area-one">
                        <p>Copyright © 2026 Shakuntlam Global School.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Mobile Menu / Side Bar -->
    <div id="side-bar" class="side-bar header-two">
        <button class="close-icon-menu"><i class="far fa-times"></i></button>
        <div class="inner-main-wrapper-desk">
            <div class="inner-content">
                <h4 class="title">Shakuntlam Global School</h4>
                <p class="disc">
                    Where every child feels welcomed. Focusing on holistic development and a safe learning environment.
                </p>
                <div class="footer">
                    <h4 class="title">Admissions Open</h4>
                    <a href="contact.html" class="rts-btn btn-primary">Contact Us</a>
                </div>
            </div>
        </div>
        
        <div class="mobile-menu-main">
            <nav class="nav-main mainmenu-nav mt--30">
                <ul class="mainmenu metismenu" id="mobile-menu-active">
                    <li><a href="index.html" class="main">Home</a></li>
                    <li class="has-droupdown">
                        <a href="#" class="main">About</a>
                        <ul class="submenu mm-collapse">
                            <li><a class="mobile-menu-link" href="about.html">The School</a></li>
                            <li><a class="mobile-menu-link" href="team.html">Our Management</a></li>
                        </ul>
                    </li>
                    <li class="has-droupdown">
                        <a href="#" class="main">Programs</a>
                        <ul class="submenu mm-collapse">
                            <li><a class="mobile-menu-link" href="sunshine-play-group.html">Sunshine (Play Group)</a></li>
                            <li><a class="mobile-menu-link" href="blossom-nursery.html">Blossom (Nursery)</a></li>
                            <li><a class="mobile-menu-link" href="rainbow-junior-kg.html">Rainbow (Junior KG)</a></li>
                            <li><a class="mobile-menu-link" href="shining-star-senior-kg.html">Shining Star (Senior KG)</a></li>
                            <li><a class="mobile-menu-link" href="class-1st-2nd-3rd.html">Class 1st to 6th</a></li>
                        </ul>
                    </li>
                    <li><a href="admission.html" class="main">Admission</a></li>
                    <li><a href="gallery.php" class="main">Gallery</a></li>
                    <li><a href="faq.html" class="main">FAQ</a></li>
                    <li><a href="contact.html" class="main">Contact us</a></li>
                </ul>
            </nav>
            <div class="buttons-area">
                <a href="contact.html" class="rts-btn btn-primary">Enroll Now</a>
            </div>
            <div class="rts-social-style-one pl--20 mt--50">
                <ul>
                    <li><a href="#"><i class="fa-brands fa-facebook-f"></i></a></li>
                    <li><a href="#"><i class="fa-brands fa-instagram"></i></a></li>
                    <li><a href="#"><i class="fa-brands fa-youtube"></i></a></li>
                </ul>
            </div>
        </div>
    </div>

    <!-- Additional Elements -->
    <div class="progress-wrap">
        <svg class="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
            <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" style="transition: stroke-dashoffset 10ms linear 0s; stroke-dasharray: 307.919, 307.919; stroke-dashoffset: 307.919;"></path>
        </svg>
    </div>
    
    <div id="anywhere-home" class=""></div>

    <!-- Scripts -->
    <script src="assets/js/vendor/jquery.min.js"></script>
    <script src="assets/js/vendor/jquery-ui.js"></script>
    <script src="assets/js/vendor/metismenu.js"></script>
    <script src="assets/js/vendor/magnifying-popup.js"></script>
    <script src="assets/js/plugins/swiper.js"></script>
    <script src="assets/js/plugins/counterup.js"></script>
    <script src="assets/js/vendor/waypoint.js"></script>
    <script src="assets/js/vendor/waw.js"></script>
    <script src="assets/js/plugins/isotop.js"></script>
    <script src="assets/js/plugins/imagesloaded.pkgd.min.js"></script>
    <script src="assets/js/plugins/resizer-sensor.js"></script>
    <script src="assets/js/plugins/sticky-sidebar.js"></script>
    <script src="assets/js/plugins/twinmax.js"></script>
    <script src="assets/js/vendor/chroma.min.js"></script>
    <script src="assets/js/plugins/bootstrap.min.js"></script>
    <script src="assets/js/plugins/contact.form.js"></script>
    <script src="assets/js/plugins/calender.js"></script>
    <script src="assets/js/main.js"></script>
    
    <!-- Initialize Grid & Lightbox on Page Load -->
    <script>        
        document.addEventListener("DOMContentLoaded", function() {            
            // Initialize Grid Layout safely
            if (typeof $!== 'undefined' &&$.fn.isotope) {
                var $grid = $('.grid').isotope({                    
                    itemSelector: '.grid-item',                    
                    layoutMode: 'fitRows'                
                });                
                
                $grid.imagesLoaded().progress( function() {                    
                    $grid.isotope('layout');                
                });
            }

            // SECURE LIGHTBOX (Popup) INIT
            if (typeof $!== 'undefined' &&$.fn.magnificPopup) {
                $('.grid').magnificPopup({
                    delegate: 'a.popup-image', 
                    type: 'image',
                    gallery: {
                        enabled: true, 
                        navigateByImgClick: true,
                        preload: [0,1],
                        tCounter: '<span class="mfp-counter">%curr% of %total%</span>'
                    },
                    mainClass: 'mfp-with-zoom', 
                    zoom: {
                        enabled: true, 
                        duration: 300, 
                        easing: 'ease-in-out', 
                        opener: function(openerElement) {
                            return openerElement.is('img') ? openerElement : openerElement.find('img');
                        }
                    }
                });
            }
        });
    </script>
</body>

</html>