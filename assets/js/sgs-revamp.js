/**
 * Shakuntlam Global School — Lightweight Revamp Scripts
 * Handles: Sticky header, mobile drawer, campus slider, FAQ accordion,
 *          video/image modals, and FormSubmit AJAX enquiry handling.
 */
(function () {
  'use strict';

  var FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/info@shakuntlamglobalschool.com';

  /* 1. Sticky Header Scroll State */
  function initHeaderScroll() {
    var header = document.querySelector('[data-sgs-header]');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 16) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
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
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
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

    /* Drawer Accordions */
    var triggers = drawer.querySelectorAll('[data-sgs-drawer-acc]');
    triggers.forEach(function (trigger) {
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

    if (slides.length === 0) return;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        slide.classList.toggle('is-active', idx === current);
      });
      dots.forEach(function (dot, idx) {
        dot.classList.toggle('is-active', idx === current);
        dot.setAttribute('aria-selected', String(idx === current));
      });
    }

    function startAuto() {
      stopAuto();
      timer = window.setInterval(function () {
        goTo(current + 1);
      }, 4000);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goTo(current - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goTo(current + 1);
        startAuto();
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        goTo(idx);
        startAuto();
      });
    });

    slider.addEventListener('mouseenter', stopAuto);
    slider.addEventListener('mouseleave', startAuto);

    goTo(0);
    startAuto();
  }

  /* 4. Smooth FAQ Accordion */
  function initAccordion() {
    var items = document.querySelectorAll('[data-sgs-acc-item]');
    if (items.length === 0) return;

    items.forEach(function (item) {
      var btn = item.querySelector('[data-sgs-acc-btn]');
      if (!btn) return;

      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('[data-sgs-acc-btn]');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* 5. Video Tour Modal & Image Lightbox */
  function initModals() {
    var videoModal = document.querySelector('[data-sgs-video-modal]');
    var videoFrame = videoModal ? videoModal.querySelector('iframe') : null;
    var videoTriggers = document.querySelectorAll('[data-sgs-video-url]');

    if (videoModal && videoFrame && videoTriggers.length > 0) {
      videoTriggers.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var url = btn.getAttribute('data-sgs-video-url');
          if (!url) return;
          videoFrame.setAttribute('src', url);
          videoModal.classList.add('is-open');
          videoModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        });
      });

      function closeVideoModal() {
        videoModal.classList.remove('is-open');
        videoModal.setAttribute('aria-hidden', 'true');
        videoFrame.setAttribute('src', '');
        document.body.style.overflow = '';
      }

      videoModal.addEventListener('click', function (e) {
        if (e.target === videoModal || e.target.closest('[data-sgs-modal-close]')) {
          closeVideoModal();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && videoModal.classList.contains('is-open')) {
          closeVideoModal();
        }
      });
    }

    var imgModal = document.querySelector('[data-sgs-img-modal]');
    var imgTarget = imgModal ? imgModal.querySelector('img') : null;
    var imgTriggers = document.querySelectorAll('[data-sgs-lightbox-src]');

    if (imgModal && imgTarget && imgTriggers.length > 0) {
      imgTriggers.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var src = btn.getAttribute('data-sgs-lightbox-src');
          var alt = btn.getAttribute('data-sgs-lightbox-alt') || 'Shakuntlam Global School campus photo';
          if (!src) return;
          imgTarget.setAttribute('src', src);
          imgTarget.setAttribute('alt', alt);
          imgModal.classList.add('is-open');
          imgModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        });
      });

      function closeImgModal() {
        imgModal.classList.remove('is-open');
        imgModal.setAttribute('aria-hidden', 'true');
        imgTarget.setAttribute('src', '');
        document.body.style.overflow = '';
      }

      imgModal.addEventListener('click', function (e) {
        if (e.target === imgModal || e.target.closest('[data-sgs-modal-close]')) {
          closeImgModal();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && imgModal.classList.contains('is-open')) {
          closeImgModal();
        }
      });
    }
  }

  /* 6. Footer & Quick Enquiry Form (AJAX via FormSubmit) */
  function initEnquiryForms() {
    var forms = document.querySelectorAll('[data-sgs-enquiry-form]');
    if (forms.length === 0) return;

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var submitBtn = form.querySelector('button[type="submit"]');
        var statusEl = form.querySelector('[data-sgs-form-status]');
        var emailInput = form.querySelector('input[type="email"]');
        if (!submitBtn || !statusEl) return;

        if (emailInput && !emailInput.value.trim()) {
          statusEl.textContent = 'Please enter a valid email address.';
          statusEl.className = 'sgs-form-status is-error';
          return;
        }

        var originalLabel = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        statusEl.textContent = 'Submitting your enquiry...';
        statusEl.className = 'sgs-form-status';

        var formData = new FormData(form);
        if (!formData.has('_subject')) {
          formData.append('_subject', 'New AY 2026-27 Footer Enquiry - Shakuntlam Global School');
        }
        if (!formData.has('_captcha')) {
          formData.append('_captcha', 'false');
        }

        fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData
        })
          .then(function (res) {
            if (!res.ok) throw new Error('Request failed');
            return res.json();
          })
          .then(function () {
            statusEl.textContent = 'Thank you! Our admissions team will reach out shortly.';
            statusEl.className = 'sgs-form-status is-success';
            form.reset();
          })
          .catch(function () {
            statusEl.textContent = 'Unable to send right now. Please call +91 96800 64166 or use the Admission Form.';
            statusEl.className = 'sgs-form-status is-error';
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initDrawer();
    initCampusSlider();
    initAccordion();
    initModals();
    initEnquiryForms();
  });
})();
