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

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initDrawer();
    initCampusSlider();
    initAccordion();
    initModals();
    initForms();
    initAnimations();
  });
})();
