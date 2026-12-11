/**
 * Shakuntlam Global School — Core UI, Lightbox, Forms & Animations
 * Plain vanilla JS | Respects prefers-reduced-motion
 */
(function () {
  'use strict';

  var FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/info@shakuntlamglobalschool.com';
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Sticky Header Scroll State */
  function initHeaderScroll() {
    var header = document.querySelector('[data-sgs-header]');
    if (!header) return;
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 16);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2. Mobile Off-Canvas Drawer */
  function initDrawer() {
    var openBtn = document.querySelector('[data-sgs-drawer-open]');
    var closeBtns = document.querySelectorAll('[data-sgs-drawer-close]');
    var drawer = document.querySelector('[data-sgs-drawer]');
    var backdrop = document.querySelector('[data-sgs-drawer-backdrop]');
    if (!openBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var closeBtn = drawer.querySelector('[data-sgs-drawer-close]');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      openBtn.focus();
    }

    openBtn.addEventListener('click', openDrawer);
    backdrop.addEventListener('click', closeDrawer);
    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    drawer.querySelectorAll('[data-sgs-drawer-acc]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var targetId = trigger.getAttribute('aria-controls');
        var panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!expanded));
        panel.classList.toggle('is-open', !expanded);
      });
    });
  }

  /* 3. Campus Photo Switcher */
  function initCampusSlider() {
    var slider = document.querySelector('[data-sgs-slider]');
    if (!slider) return;
    var slides = slider.querySelectorAll('[data-sgs-slide]');
    var dots = slider.querySelectorAll('[data-sgs-dot]');
    var prevBtn = slider.querySelector('[data-sgs-prev]');
    var nextBtn = slider.querySelector('[data-sgs-next]');
    var current = 0;
    var timer = null;
    if (!slides.length) return;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (s, idx) {
        s.classList.toggle('is-active', idx === current);
      });
      dots.forEach(function (d, idx) {
        d.classList.toggle('is-active', idx === current);
        d.setAttribute('aria-selected', String(idx === current));
      });
    }

    function startAuto() {
      stopAuto();
      if (prefersReduced) return;
      timer = window.setInterval(function () { goTo(current + 1); }, 4200);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); startAuto(); });
    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () { goTo(idx); startAuto(); });
    });

    slider.addEventListener('mouseenter', stopAuto);
    slider.addEventListener('mouseleave', startAuto);
    goTo(0);
    startAuto();
  }

  /* 4. Accessible FAQ Accordion */
  function initAccordion() {
    var items = document.querySelectorAll('[data-sgs-acc-item]');
    if (!items.length) return;
    items.forEach(function (item) {
      var btn = item.querySelector('[data-sgs-acc-btn]');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var b = other.querySelector('[data-sgs-acc-btn]');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* 5. Gallery Lightbox (Keyboard Esc/Arrows + Touch Swipe), Video & Article Modals */
  function initModals() {
    /* Video Tour Modal */
    var videoModal = document.querySelector('[data-sgs-video-modal]');
    var videoFrame = videoModal ? videoModal.querySelector('iframe') : null;
    if (videoModal && videoFrame) {
      document.querySelectorAll('[data-sgs-video-url]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var url = btn.getAttribute('data-sgs-video-url');
          if (!url) return;
          videoFrame.setAttribute('src', url);
          videoModal.classList.add('is-open');
          videoModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        });
      });

      function closeVideo() {
        videoModal.classList.remove('is-open');
        videoModal.setAttribute('aria-hidden', 'true');
        videoFrame.setAttribute('src', '');
        document.body.style.overflow = '';
      }

      videoModal.addEventListener('click', function (e) {
        if (e.target === videoModal || e.target.closest('[data-sgs-modal-close]')) closeVideo();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && videoModal.classList.contains('is-open')) closeVideo();
      });
    }

    /* Image Lightbox with Gallery Cycling + Keyboard + Swipe */
    var imgModal = document.querySelector('[data-sgs-img-modal]');
    var imgTarget = imgModal ? imgModal.querySelector('img') : null;
    var imgTriggers = Array.prototype.slice.call(document.querySelectorAll('[data-sgs-lightbox-src]'));
    var prevBtn = imgModal ? imgModal.querySelector('[data-sgs-lb-prev]') : null;
    var nextBtn = imgModal ? imgModal.querySelector('[data-sgs-lb-next]') : null;
    var activeIndex = -1;
    var touchStartX = 0;

    if (imgModal && imgTarget && imgTriggers.length) {
      function showImage(index) {
        activeIndex = (index + imgTriggers.length) % imgTriggers.length;
        var trigger = imgTriggers[activeIndex];
        var src = trigger.getAttribute('data-sgs-lightbox-src');
        var alt = trigger.getAttribute('data-sgs-lightbox-alt') || 'Shakuntlam Global School campus photo';
        imgTarget.setAttribute('src', src);
        imgTarget.setAttribute('alt', alt);
        imgModal.classList.add('is-open');
        imgModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }

      function closeLightbox() {
        imgModal.classList.remove('is-open');
        imgModal.setAttribute('aria-hidden', 'true');
        imgTarget.setAttribute('src', '');
        document.body.style.overflow = '';
        if (activeIndex >= 0 && imgTriggers[activeIndex]) {
          imgTriggers[activeIndex].focus();
        }
      }

      imgTriggers.forEach(function (btn, idx) {
        btn.addEventListener('click', function () { showImage(idx); });
      });

      if (prevBtn) prevBtn.addEventListener('click', function () { showImage(activeIndex - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { showImage(activeIndex + 1); });

      imgModal.addEventListener('click', function (e) {
        if (e.target === imgModal || e.target.closest('[data-sgs-modal-close]')) closeLightbox();
      });

      imgModal.addEventListener('touchstart', function (e) {
        if (e.changedTouches && e.changedTouches.length) {
          touchStartX = e.changedTouches[0].screenX;
        }
      }, { passive: true });

      imgModal.addEventListener('touchend', function (e) {
        if (!imgModal.classList.contains('is-open') || !e.changedTouches || !e.changedTouches.length) return;
        var diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          if (diff < 0) showImage(activeIndex + 1);
          else showImage(activeIndex - 1);
        }
      }, { passive: true });

      document.addEventListener('keydown', function (e) {
        if (!imgModal.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowRight') showImage(activeIndex + 1);
        else if (e.key === 'ArrowLeft') showImage(activeIndex - 1);
      });
    }

    /* Blog Article Modal */
    var articleModal = document.querySelector('[data-sgs-article-modal]');
    var articleTitle = articleModal ? articleModal.querySelector('[data-sgs-article-title]') : null;
    var articleMeta = articleModal ? articleModal.querySelector('[data-sgs-article-meta]') : null;
    var articleContent = articleModal ? articleModal.querySelector('[data-sgs-article-content]') : null;
    if (articleModal) {
      document.querySelectorAll('[data-sgs-article-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-sgs-article-id');
          var tpl = id ? document.getElementById(id) : null;
          if (!tpl) return;
          if (articleTitle) articleTitle.textContent = btn.getAttribute('data-sgs-article-title') || '';
          if (articleMeta) articleMeta.textContent = btn.getAttribute('data-sgs-article-meta') || '';
          if (articleContent) articleContent.innerHTML = tpl.innerHTML;
          articleModal.classList.add('is-open');
          articleModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        });
      });

      function closeArticle() {
        articleModal.classList.remove('is-open');
        articleModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }

      articleModal.addEventListener('click', function (e) {
        if (e.target === articleModal || e.target.closest('[data-sgs-modal-close]')) closeArticle();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && articleModal.classList.contains('is-open')) closeArticle();
      });
    }
  }

  /* 6. Inline Form Validation & FormSubmit AJAX */
  function validateField(input) {
    var field = input.closest('.sgs-field');
    var errEl = field ? field.querySelector('.sgs-field-err') : null;
    var msg = '';

    if (input.hasAttribute('required') && !input.value.trim()) {
      msg = 'This field is required.';
    } else if (input.type === 'email' && input.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      msg = 'Please enter a valid email address.';
    } else if (input.type === 'tel' && input.value.trim() && !/^[+\d\s()-]{8,16}$/.test(input.value.trim())) {
      msg = 'Please enter a valid phone number.';
    }

    input.classList.toggle('is-invalid', Boolean(msg));
    if (errEl) errEl.textContent = msg;
    return !msg;
  }

  function submitFormAjax(form, statusEl, submitBtn, successMsg, baseClass) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('input:not([type="hidden"]), select, textarea'));
    var allValid = true;
    fields.forEach(function (inp) {
      if (!validateField(inp)) allValid = false;
    });

    if (!allValid) {
      if (statusEl) {
        statusEl.textContent = 'Please check the highlighted fields above.';
        statusEl.className = baseClass + ' is-visible is-error';
      }
      var firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var originalLabel = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (statusEl) {
      statusEl.textContent = 'Sending your message...';
      statusEl.className = baseClass + ' is-visible';
    }

    fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(function () {
        if (statusEl) {
          statusEl.textContent = successMsg;
          statusEl.className = baseClass + ' is-visible is-success';
        }
        form.reset();
        fields.forEach(function (inp) { inp.classList.remove('is-invalid'); });
      })
      .catch(function () {
        if (statusEl) {
          statusEl.textContent = 'Unable to send right now. Please call +91 96800 64166 or message us on WhatsApp.';
          statusEl.className = baseClass + ' is-visible is-error';
        }
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
      });
  }

  function initForms() {
    document.querySelectorAll('[data-sgs-enquiry-form]').forEach(function (form) {
      var statusEl = form.querySelector('[data-sgs-form-status]');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        submitFormAjax(
          form,
          statusEl,
          form.querySelector('button[type="submit"]'),
          'Thank you! Our admissions team will reach out shortly.',
          'sgs-form-status'
        );
      });
    });

    document.querySelectorAll('[data-sgs-ajax-form]').forEach(function (form) {
      var statusEl = form.querySelector('[data-sgs-form-banner]');
      form.querySelectorAll('input:not([type="hidden"]), select, textarea').forEach(function (inp) {
        inp.addEventListener('blur', function () { validateField(inp); });
        inp.addEventListener('input', function () {
          if (inp.classList.contains('is-invalid')) validateField(inp);
        });
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = form.getAttribute('data-sgs-success-msg') || 'Submission successful! We will reach out shortly.';
        submitFormAjax(form, statusEl, form.querySelector('button[type="submit"]'), msg, 'sgs-alert-banner');
      });
    });
  }

  /* 7. Scroll Reveals & Count-Up Counters (IntersectionObserver) */
  function initAnimations() {
    var revealEls = document.querySelectorAll('.sgs-reveal');
    var staggerContainers = document.querySelectorAll('.sgs-stagger');
    var staggerItems = document.querySelectorAll('.sgs-stagger > *');
    var counterEls = document.querySelectorAll('[data-sgs-count]');

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      staggerContainers.forEach(function (el) { el.classList.add('is-visible'); });
      staggerItems.forEach(function (el) { el.classList.add('is-visible'); });
      counterEls.forEach(function (el) {
        el.textContent = (el.getAttribute('data-sgs-prefix') || '') + el.getAttribute('data-sgs-count') + (el.getAttribute('data-sgs-suffix') || '');
      });
      return;
    }

    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (entry.target.parentElement && entry.target.parentElement.classList.contains('sgs-stagger')) {
            entry.target.parentElement.classList.add('is-visible');
          }
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 60px 0px' });

    revealEls.forEach(function (el) { revealObs.observe(el); });
    staggerItems.forEach(function (el) { revealObs.observe(el); });

    function revealInView() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach(function (el) {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= vh + 60) {
          el.classList.add('is-visible');
        }
      });
      staggerItems.forEach(function (el) {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= vh + 60) {
          el.classList.add('is-visible');
          if (el.parentElement) el.parentElement.classList.add('is-visible');
        }
      });
    }
    revealInView();
    window.addEventListener('scroll', revealInView, { passive: true });

    if (counterEls.length) {
      var countObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseFloat(el.getAttribute('data-sgs-count'));
          var prefix = el.getAttribute('data-sgs-prefix') || '';
          var suffix = el.getAttribute('data-sgs-suffix') || '';
          var duration = 550;
          var start = performance.now();

          function tick(now) {
            var p = Math.min((now - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = Math.round(target * eased);
            el.textContent = prefix + val + suffix;
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = prefix + target + suffix;
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      }, { threshold: 0.35 });

      counterEls.forEach(function (el) { countObs.observe(el); });
    }
  }

  /* 8. Kids-Themed Inline SVG Injection Pack (Zero CLS, aria-hidden) */
  function initKidsAnimations() {
    var SVG_CLOUD = '<svg viewBox="0 0 96 52" fill="none"><path d="M22 44H74C82.8 44 90 36.8 90 28C90 20 84.1 13.4 76.4 12.2C73.2 4.9 65.9 0 57.5 0C47.5 0 39.2 7 37.1 16.4C35.2 15.5 33.1 15 30.8 15C22.6 15 16 21.6 16 29.8C16 37.1 19.6 44 22 44Z" fill="currentColor" stroke="var(--brand-blue)" stroke-width="2" stroke-opacity="0.35"/></svg>';
    var SVG_STAR = '<svg viewBox="0 0 36 36" fill="none"><path d="M18 2L22.2 12.6L33.6 13.6L25 21L27.6 32.2L18 26.2L8.4 32.2L11 21L2.4 13.6L13.8 12.6L18 2Z" fill="currentColor"/></svg>';
    var SVG_SUN = '<svg viewBox="0 0 88 88" fill="none"><g stroke="var(--kid-yellow)" stroke-width="4" stroke-linecap="round"><path d="M44 6V15M44 73V82M6 44H15M73 44H82M17 17L24 24M64 64L71 71M71 17L64 24M24 64L17 71"/></g><circle cx="44" cy="44" r="22" fill="var(--kid-yellow)" stroke="var(--kid-orange)" stroke-width="2.5"/><path d="M36 41C36 39.5 37.5 39.5 37.5 41M50.5 41C50.5 39.5 52 39.5 52 41" stroke="var(--navy)" stroke-width="2.5" stroke-linecap="round"/><path d="M37 49C40 53 48 53 51 49" stroke="var(--navy)" stroke-width="2.5" stroke-linecap="round"/></svg>';
    var SVG_PLANE = '<svg viewBox="0 0 120 48" fill="none"><path d="M4 34C24 28 38 36 56 26" stroke="var(--brand-blue)" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/><path d="M62 24L114 10L76 38L72 28L62 24Z" fill="var(--white)" stroke="var(--brand-blue)" stroke-width="2.5" stroke-linejoin="round"/><path d="M114 10L72 28" stroke="var(--brand-green)" stroke-width="2"/></svg>';
    var SVG_BUTTERFLY = '<svg viewBox="0 0 64 52" fill="none"><g class="sgs-butterfly-wings"><path d="M32 25C22 8 4 10 8 24C10 31 20 31 32 27Z" fill="var(--kid-pink)"/><path d="M32 25C42 8 60 10 56 24C54 31 44 31 32 27Z" fill="var(--kid-aqua)"/><path d="M32 28C22 29 12 37 17 44C21 49 28 43 32 32Z" fill="var(--kid-yellow)"/><path d="M32 28C42 29 52 37 47 44C43 49 36 43 32 32Z" fill="var(--kid-orange)"/></g><rect x="30" y="16" width="4" height="24" rx="2" fill="var(--navy)"/><path d="M31 16L25 8M33 16L39 8" stroke="var(--navy)" stroke-width="2" stroke-linecap="round"/></svg>';
    var SVG_BALLOON = '<svg viewBox="0 0 56 88" fill="none"><path d="M28 54C24 64 32 74 27 86" stroke="var(--navy)" stroke-width="2" stroke-linecap="round"/><ellipse cx="28" cy="28" rx="20" ry="25" fill="var(--page-accent)" stroke="var(--white)" stroke-width="2"/><path d="M25 53L31 53L28 57Z" fill="var(--page-accent)"/><ellipse cx="21" cy="20" rx="4" ry="8" transform="rotate(-18 21 20)" fill="var(--white)" fill-opacity="0.45"/></svg>';
    var SVG_PLANET = '<svg viewBox="0 0 92 64" fill="none"><circle cx="46" cy="32" r="20" fill="var(--kid-purple)"/><ellipse cx="46" cy="34" rx="40" ry="10" transform="rotate(-16 46 34)" stroke="var(--kid-yellow)" stroke-width="4"/><circle cx="38" cy="26" r="4" fill="var(--white)" fill-opacity="0.35"/><circle cx="53" cy="38" r="3" fill="var(--white)" fill-opacity="0.3"/></svg>';
    var SVG_MOON = '<svg viewBox="0 0 64 64" fill="none"><path d="M42 10C28 12 18 24 20 38C22 50 32 58 46 56C35 52 30 42 32 30C34 20 38 14 42 10Z" fill="var(--kid-yellow)" stroke="var(--kid-orange)" stroke-width="2.5" stroke-linejoin="round"/></svg>';
    var SVG_ROCKET = '<svg viewBox="0 0 60 72" fill="none"><path d="M30 6C41 18 44 34 40 48H20C16 34 19 18 30 6Z" fill="var(--white)" stroke="var(--navy)" stroke-width="2.5"/><path d="M30 6C35 12 38 18 39 22H21C22 18 25 12 30 6Z" fill="var(--kid-pink)"/><circle cx="30" cy="32" r="6" fill="var(--brand-blue)"/><path d="M20 40L10 50L19 50M40 40L50 50L41 50" fill="var(--kid-orange)" stroke="var(--navy)" stroke-width="2"/><path d="M25 50L30 64L35 50Z" fill="var(--kid-yellow)"/></svg>';
    var SVG_RAINBOW = '<svg viewBox="0 0 120 68" fill="none"><path d="M12 60A48 48 0 0 1 108 60" stroke="var(--kid-pink)" stroke-width="7" stroke-linecap="round"/><path d="M21 60A39 39 0 0 1 99 60" stroke="var(--kid-orange)" stroke-width="7" stroke-linecap="round"/><path d="M30 60A30 30 0 0 1 90 60" stroke="var(--kid-yellow)" stroke-width="7" stroke-linecap="round"/><path d="M39 60A21 21 0 0 1 81 60" stroke="var(--brand-green)" stroke-width="7" stroke-linecap="round"/><path d="M48 60A12 12 0 0 1 72 60" stroke="var(--brand-blue)" stroke-width="7" stroke-linecap="round"/></svg>';
    var SVG_BLOCKS = '<svg viewBox="0 0 76 68" fill="none"><rect x="6" y="34" width="28" height="28" rx="5" fill="var(--kid-yellow)" stroke="var(--navy)" stroke-width="2.5"/><rect x="38" y="34" width="28" height="28" rx="5" fill="var(--brand-blue)" stroke="var(--navy)" stroke-width="2.5"/><rect x="22" y="8" width="28" height="28" rx="5" fill="var(--kid-pink)" stroke="var(--navy)" stroke-width="2.5"/></svg>';
    var SVG_FLOWER = '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="15" r="9" fill="var(--kid-pink)"/><circle cx="49" cy="27" r="9" fill="var(--kid-aqua)"/><circle cx="42" cy="46" r="9" fill="var(--kid-yellow)"/><circle cx="22" cy="46" r="9" fill="var(--kid-purple)"/><circle cx="15" cy="27" r="9" fill="var(--brand-green)"/><circle cx="32" cy="32" r="10" fill="var(--kid-orange)" stroke="var(--white)" stroke-width="2"/></svg>';
    var SVG_CRAYON = '<svg viewBox="0 0 68 68" fill="none"><g transform="rotate(-24 34 34)"><rect x="22" y="18" width="24" height="42" rx="4" fill="var(--kid-orange)" stroke="var(--navy)" stroke-width="2.5"/><path d="M26 18L34 4L42 18Z" fill="var(--kid-yellow)" stroke="var(--navy)" stroke-width="2.5"/><rect x="22" y="28" width="24" height="8" fill="var(--navy)"/></g></svg>';
    var SVG_BOOK = '<svg viewBox="0 0 80 56" fill="none"><path d="M8 14C20 8 32 11 40 20C48 11 60 8 72 14V46C60 40 48 43 40 50C32 43 20 40 8 46V14Z" fill="var(--sky-tint)" stroke="var(--brand-blue)" stroke-width="3" stroke-linejoin="round"/><path d="M40 20V50" stroke="var(--navy)" stroke-width="3"/></svg>';
    var SVG_GLOBE = '<svg viewBox="0 0 68 68" fill="none"><circle cx="34" cy="34" r="24" fill="var(--sky-tint)" stroke="var(--brand-blue)" stroke-width="3"/><ellipse cx="34" cy="34" rx="11" ry="24" stroke="var(--brand-green)" stroke-width="2.5"/><path d="M11 34H57M15 22H53M15 46H53" stroke="var(--brand-blue)" stroke-width="2.5"/></svg>';

    /* Cute Flat-Vector Animal Mascots */
    var SVG_OWL = '<svg viewBox="0 0 84 88" fill="none"><ellipse cx="42" cy="52" rx="26" ry="28" fill="var(--brand-blue)"/><ellipse cx="42" cy="58" rx="16" ry="18" fill="var(--cream)"/><circle cx="33" cy="42" r="8" fill="var(--white)"/><circle cx="51" cy="42" r="8" fill="var(--white)"/><circle cx="33" cy="42" r="4" fill="var(--navy)"/><circle cx="51" cy="42" r="4" fill="var(--navy)"/><path d="M38 48L46 48L42 54Z" fill="var(--kid-orange)"/><path d="M18 24L42 14L66 24L42 32Z" fill="var(--navy)"/><rect x="30" y="25" width="24" height="7" rx="2" fill="var(--navy)"/><path d="M62 25V36" stroke="var(--kid-yellow)" stroke-width="2.5" stroke-linecap="round"/></svg>';
    var SVG_ELEPHANT = '<svg viewBox="0 0 92 84" fill="none"><ellipse class="sgs-mascot-ear" cx="22" cy="40" rx="14" ry="20" fill="var(--kid-aqua)"/><ellipse class="sgs-mascot-ear" cx="70" cy="40" rx="14" ry="20" fill="var(--kid-aqua)"/><circle cx="46" cy="44" r="24" fill="var(--brand-blue)"/><path d="M44 50C44 64 56 68 62 60" stroke="var(--brand-blue)" stroke-width="10" stroke-linecap="round"/><circle cx="38" cy="38" r="3.5" fill="var(--navy)"/><circle cx="54" cy="38" r="3.5" fill="var(--navy)"/><circle cx="33" cy="46" r="4" fill="var(--kid-pink)" fill-opacity="0.5"/><circle cx="59" cy="46" r="4" fill="var(--kid-pink)" fill-opacity="0.5"/></svg>';
    var SVG_GIRAFFE = '<svg viewBox="0 0 80 92" fill="none"><rect x="32" y="34" width="16" height="48" rx="8" fill="var(--kid-yellow)"/><circle cx="40" cy="28" r="16" fill="var(--kid-yellow)"/><circle cx="32" cy="10" r="4" fill="var(--kid-orange)"/><circle cx="48" cy="10" r="4" fill="var(--kid-orange)"/><path d="M32 14V18M48 14V18" stroke="var(--navy)" stroke-width="3"/><circle cx="34" cy="25" r="3" fill="var(--navy)"/><circle cx="46" cy="25" r="3" fill="var(--navy)"/><ellipse cx="40" cy="34" rx="10" ry="7" fill="var(--kid-orange)" fill-opacity="0.45"/><circle cx="38" cy="54" r="4" fill="var(--kid-orange)"/><circle cx="43" cy="68" r="3.5" fill="var(--kid-orange)"/></svg>';
    var SVG_BEAR_PEEK = '<svg viewBox="0 0 88 58" fill="none"><circle cx="24" cy="18" r="10" fill="var(--kid-orange)"/><circle cx="64" cy="18" r="10" fill="var(--kid-orange)"/><circle cx="24" cy="18" r="5" fill="var(--cream)"/><circle cx="64" cy="18" r="5" fill="var(--cream)"/><ellipse cx="44" cy="36" rx="24" ry="22" fill="var(--kid-orange)"/><ellipse cx="44" cy="42" rx="11" ry="8" fill="var(--cream)"/><circle cx="35" cy="31" r="3.2" fill="var(--navy)"/><circle cx="53" cy="31" r="3.2" fill="var(--navy)"/><ellipse cx="44" cy="39" rx="4" ry="3" fill="var(--navy)"/><path class="sgs-mascot-paw" d="M68 42C75 34 84 38 78 48" stroke="var(--kid-orange)" stroke-width="9" stroke-linecap="round"/></svg>';
    var SVG_BUS = '<svg viewBox="0 0 110 46" fill="none"><rect x="6" y="8" width="94" height="28" rx="8" fill="var(--kid-yellow)" stroke="var(--navy)" stroke-width="2.5"/><rect x="14" y="13" width="14" height="11" rx="2" fill="var(--sky-tint)" stroke="var(--navy)" stroke-width="1.8"/><rect x="32" y="13" width="14" height="11" rx="2" fill="var(--sky-tint)" stroke="var(--navy)" stroke-width="1.8"/><rect x="50" y="13" width="14" height="11" rx="2" fill="var(--sky-tint)" stroke="var(--navy)" stroke-width="1.8"/><rect x="68" y="13" width="22" height="11" rx="2" fill="var(--sky-tint)" stroke="var(--navy)" stroke-width="1.8"/><rect x="6" y="27" width="94" height="4" fill="var(--brand-blue)"/><circle cx="26" cy="37" r="6.5" fill="var(--navy)" stroke="var(--white)" stroke-width="2"/><circle cx="78" cy="37" r="6.5" fill="var(--navy)" stroke="var(--white)" stroke-width="2"/><circle cx="99" cy="29" r="3" fill="var(--white)"/></svg>';

    function makeNode(cls, svgHtml) {
      var wrap = document.createElement('div');
      wrap.className = 'sgs-anim-item ' + cls;
      wrap.setAttribute('aria-hidden', 'true');
      wrap.innerHTML = svgHtml;
      return wrap;
    }

    function addLayer(host, extraCls, nodes) {
      if (!host || host.querySelector('.sgs-anim-layer')) return;
      var layer = document.createElement('div');
      layer.className = 'sgs-anim-layer ' + (extraCls || '');
      layer.setAttribute('aria-hidden', 'true');
      nodes.forEach(function (n) { layer.appendChild(n); });
      host.insertBefore(layer, host.firstChild);
    }

    var bodyCls = document.body.className || '';
    var pathName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    /* 1. Hero Section Animations (Home + Inner Page Heroes) */
    var hero = document.querySelector('.sgs-hero, .sgs-page-hero');
    if (hero) {
      var heroNodes = [
        makeNode('sgs-kid-cloud sgs-kid-cloud--1', SVG_CLOUD),
        makeNode('sgs-kid-cloud sgs-kid-cloud--2', SVG_CLOUD),
        makeNode('sgs-kid-cloud sgs-kid-cloud--3', SVG_CLOUD),
        makeNode('sgs-kid-star sgs-kid-star--1', SVG_STAR),
        makeNode('sgs-kid-star sgs-kid-star--2', SVG_STAR),
        makeNode('sgs-kid-star sgs-kid-star--3', SVG_STAR),
        makeNode('sgs-kid-plane-wrap', SVG_PLANE)
      ];

      if (bodyCls.indexOf('page-rainbow') !== -1) {
        heroNodes.push(makeNode('sgs-kid-rainbow', SVG_RAINBOW));
        heroNodes.push(makeNode('sgs-kid-crayon', SVG_CRAYON));
      } else if (bodyCls.indexOf('page-little-nest') !== -1) {
        heroNodes.push(makeNode('sgs-kid-moon', SVG_MOON));
      } else if (bodyCls.indexOf('page-shining-star') !== -1) {
        heroNodes.push(makeNode('sgs-kid-planet', SVG_PLANET));
        heroNodes.push(makeNode('sgs-kid-rocket', SVG_ROCKET));
      } else if (bodyCls.indexOf('page-blossom') !== -1) {
        heroNodes.push(makeNode('sgs-kid-butterfly sgs-kid-butterfly--br', SVG_BUTTERFLY));
        heroNodes.push(makeNode('sgs-kid-flower', SVG_FLOWER));
      } else if (bodyCls.indexOf('page-foundation') !== -1) {
        heroNodes.push(makeNode('sgs-kid-globe sgs-kid-planet', SVG_GLOBE));
        heroNodes.push(makeNode('sgs-kid-blocks', SVG_BOOK));
      } else if (pathName === 'admission.html') {
        heroNodes.push(makeNode('sgs-kid-balloon sgs-kid-balloon--1', SVG_BALLOON));
        heroNodes.push(makeNode('sgs-kid-balloon sgs-kid-balloon--2', SVG_BALLOON));
      } else {
        heroNodes.push(makeNode('sgs-kid-sun', SVG_SUN));
        if (bodyCls.indexOf('page-sunshine') !== -1) {
          heroNodes.push(makeNode('sgs-kid-blocks', SVG_BLOCKS));
          heroNodes.push(makeNode('sgs-kid-balloon sgs-kid-balloon--1', SVG_BALLOON));
        }
      }

      /* Remove duplicate static .sgs-hero-decor if present on index to keep crisp non-cluttered hero */
      var oldDecor = hero.querySelector('.sgs-hero-decor');
      if (oldDecor) oldDecor.style.opacity = '0.6';
      addLayer(hero, 'sgs-anim-layer--hero', heroNodes);
    }

    /* 2. Section Corners & Program / Mascot Accents across Content Sections */
    var sections = Array.prototype.slice.call(document.querySelectorAll('main > section.sgs-section'));
    sections.forEach(function (sec, idx) {
      if (sec.querySelector('.sgs-cta-box')) {
        addLayer(sec, 'sgs-anim-layer--section', [
          makeNode('sgs-kid-balloon sgs-kid-balloon--1', SVG_BALLOON),
          makeNode('sgs-kid-balloon sgs-kid-balloon--2', SVG_BALLOON)
        ]);
        return;
      }

      if (bodyCls.indexOf('page-sunshine') !== -1 && idx === 0) {
        addLayer(sec, 'sgs-anim-layer--section', [makeNode('sgs-kid-mascot sgs-kid-mascot--bl', SVG_GIRAFFE)]);
      } else if (bodyCls.indexOf('page-little-nest') !== -1 && idx === 0) {
        addLayer(sec, 'sgs-anim-layer--section', [makeNode('sgs-kid-moon', SVG_MOON)]);
      } else if (bodyCls.indexOf('page-blossom') !== -1 && idx === 0) {
        addLayer(sec, 'sgs-anim-layer--section', [makeNode('sgs-kid-mascot sgs-kid-mascot--bl', SVG_ELEPHANT)]);
      } else if (bodyCls.indexOf('page-shining-star') !== -1 && idx === 0) {
        addLayer(sec, 'sgs-anim-layer--section', [makeNode('sgs-kid-planet', SVG_PLANET), makeNode('sgs-kid-moon', SVG_MOON)]);
      } else if (bodyCls.indexOf('page-foundation') !== -1 && idx === 0) {
        addLayer(sec, 'sgs-anim-layer--section', [makeNode('sgs-kid-mascot sgs-kid-mascot--br', SVG_OWL)]);
      } else if (idx % 4 === 0) {
        addLayer(sec, 'sgs-anim-layer--section', [
          makeNode('sgs-kid-butterfly sgs-kid-butterfly--tl', SVG_BUTTERFLY),
          makeNode('sgs-kid-mascot sgs-kid-mascot--br', SVG_ELEPHANT)
        ]);
      } else if (idx % 4 === 1) {
        addLayer(sec, 'sgs-anim-layer--section', [
          makeNode('sgs-kid-planet', SVG_PLANET),
          makeNode('sgs-kid-mascot sgs-kid-mascot--bl', SVG_OWL)
        ]);
      } else if (idx % 4 === 2) {
        addLayer(sec, 'sgs-anim-layer--section', [
          makeNode('sgs-kid-butterfly sgs-kid-butterfly--br', SVG_BUTTERFLY),
          makeNode('sgs-kid-rocket', SVG_ROCKET)
        ]);
      } else {
        addLayer(sec, 'sgs-anim-layer--section', [
          makeNode('sgs-kid-mascot sgs-kid-mascot--bl', SVG_GIRAFFE),
          makeNode('sgs-kid-moon', SVG_MOON)
        ]);
      }
    });

    /* 3. Peeking Bear Mascot on Final Admissions CTA Card */
    var ctaBox = document.querySelector('.sgs-cta-box');
    if (ctaBox && !ctaBox.querySelector('.sgs-cta-peeker')) {
      var peeker = document.createElement('div');
      peeker.className = 'sgs-cta-peeker';
      peeker.setAttribute('aria-hidden', 'true');
      peeker.innerHTML = SVG_BEAR_PEEK;
      ctaBox.appendChild(peeker);
    }

    /* 4. Yellow School Bus Cruising Along Top of Navy Footer */
    var footer = document.querySelector('.sgs-footer');
    if (footer && !footer.querySelector('.sgs-bus-track')) {
      var track = document.createElement('div');
      track.className = 'sgs-bus-track';
      track.setAttribute('aria-hidden', 'true');
      track.innerHTML = '<div class="sgs-bus-road"></div><div class="sgs-school-bus">' + SVG_BUS + '</div>';
      footer.insertBefore(track, footer.firstChild);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initDrawer();
    initCampusSlider();
    initAccordion();
    initModals();
    initForms();
    initAnimations();
    initKidsAnimations();
  });
})();
