/**
 * Shakuntlam Global School — Lightweight Revamp Scripts
 * Handles: Sticky header, mobile drawer, campus slider, FAQ accordion,
 *          video/image/article modals, and FormSubmit AJAX form handling.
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

  /* 5. Video Tour, Image Lightbox & Blog Article Modals */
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

    var articleModal = document.querySelector('[data-sgs-article-modal]');
    var articleTitle = articleModal ? articleModal.querySelector('[data-sgs-article-title]') : null;
    var articleMeta = articleModal ? articleModal.querySelector('[data-sgs-article-meta]') : null;
    var articleContent = articleModal ? articleModal.querySelector('[data-sgs-article-content]') : null;
    var articleTriggers = document.querySelectorAll('[data-sgs-article-id]');

    if (articleModal && articleTriggers.length > 0) {
      articleTriggers.forEach(function (btn) {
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

      function closeArticleModal() {
        articleModal.classList.remove('is-open');
        articleModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }

      articleModal.addEventListener('click', function (e) {
        if (e.target === articleModal || e.target.closest('[data-sgs-modal-close]')) {
          closeArticleModal();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && articleModal.classList.contains('is-open')) {
          closeArticleModal();
        }
      });
    }
  }

  /* 6. Inline FormSubmit AJAX Handler (Footer, Admission & Contact Forms) */
  function submitFormAjax(form, statusEl, submitBtn, successMsg) {
    if (!form.checkValidity()) {
      form.reportValidity();
      if (statusEl) {
        statusEl.textContent = 'Please complete all required fields.';
        statusEl.className = statusEl.dataset.baseClass + ' is-visible is-error';
      }
      return;
    }

    var originalLabel = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (statusEl) {
      statusEl.textContent = 'Sending your message...';
      statusEl.className = statusEl.dataset.baseClass + ' is-visible';
    }

    var formData = new FormData(form);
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
        if (statusEl) {
          statusEl.textContent = successMsg;
          statusEl.className = statusEl.dataset.baseClass + ' is-visible is-success';
        }
        form.reset();
      })
      .catch(function () {
        if (statusEl) {
          statusEl.textContent = 'Unable to send right now. Please call +91 96800 64166 or message us on WhatsApp.';
          statusEl.className = statusEl.dataset.baseClass + ' is-visible is-error';
        }
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;
        }
      });
  }

  function initEnquiryForms() {
    var footerForms = document.querySelectorAll('[data-sgs-enquiry-form]');
    footerForms.forEach(function (form) {
      var statusEl = form.querySelector('[data-sgs-form-status]');
      if (statusEl) statusEl.dataset.baseClass = 'sgs-form-status';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var submitBtn = form.querySelector('button[type="submit"]');
        submitFormAjax(
          form,
          statusEl,
          submitBtn,
          'Thank you! Our admissions team will reach out shortly.'
        );
      });
    });

    var pageForms = document.querySelectorAll('[data-sgs-ajax-form]');
    pageForms.forEach(function (form) {
      var statusEl = form.querySelector('[data-sgs-form-banner]');
      if (statusEl) statusEl.dataset.baseClass = 'sgs-alert-banner';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var submitBtn = form.querySelector('button[type="submit"]');
        var customSuccess = form.getAttribute('data-sgs-success-msg') || 'Submission successful! Thank you for contacting Shakuntlam Global School. We will reach out shortly.';
        submitFormAjax(form, statusEl, submitBtn, customSuccess);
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
