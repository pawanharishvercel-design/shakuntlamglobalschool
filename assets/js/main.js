/* Shakuntlam Global School — Main JS (<10KB) | GitHub Pages compatible */
(function () {
  'use strict';
  /* Static Form Endpoint — swap to Web3Forms ('https://api.web3forms.com/submit' + hidden access_key) or Formspree ('https://formspree.io/f/YOUR_ID') */
  var FORM_URL = 'https://formsubmit.co/ajax/info@shakuntlamglobalschool.com';
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  function initNav() {
    var hdr = $('[data-sgs-header]');
    if (hdr) {
      var sc = function () { hdr.classList.toggle('is-scrolled', scrollY > 14); };
      sc(); addEventListener('scroll', sc, { passive: true });
    }
    var ob = $('[data-sgs-drawer-open]'), dr = $('[data-sgs-drawer]'), bk = $('[data-sgs-drawer-backdrop]');
    if (!ob || !dr || !bk) return;
    function tog(o) {
      dr.classList.toggle('is-open', o); bk.classList.toggle('is-open', o);
      dr.setAttribute('aria-hidden', !o); ob.setAttribute('aria-expanded', o);
      document.body.style.overflow = o ? 'hidden' : '';
      (o ? $('[data-sgs-drawer-close]', dr) : ob).focus();
    }
    ob.onclick = function () { tog(true); };
    bk.onclick = function () { tog(false); };
    $$('[data-sgs-drawer-close]').forEach(function (b) { b.onclick = function () { tog(false); }; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dr.classList.contains('is-open')) tog(false); });
    $$('[data-sgs-drawer-acc]', dr).forEach(function (b) {
      b.onclick = function () {
        var p = document.getElementById(b.getAttribute('aria-controls')), ex = b.getAttribute('aria-expanded') === 'true';
        if (p) { b.setAttribute('aria-expanded', !ex); p.classList.toggle('is-open', !ex); }
      };
    });
  }

  function initQuiz() {
    var box = $('[data-sgs-quiz]');
    if (!box) return;
    var t = $('[data-quiz-title]', box), d = $('[data-quiz-desc]', box), a = $('[data-quiz-link]', box);
    var map = {
      '1.8-2.5': ['Sunshine (Play Group) — Age 1.8+ Years', 'Gentle transition from home with sensory play, music, rhymes, and early English.', 'sunshine-play-group.html'],
      '3-4': ['Blossom (Nursery) — Age 3+ Years', 'Early phonics, Montessori pink tower, art room exploration, and social sharing.', 'blossom-nursery.html'],
      '4-5': ['Rainbow (Junior KG) — Age 4+ Years', 'Dedicated classroom learning corners, science curiosity, and stage confidence.', 'rainbow-junior-kg.html'],
      '5-6': ['Shining Star (Senior KG) — Age 5+ Years', 'Reading fluency, arithmetic foundations, and confident Grade 1 readiness.', 'shining-star-senior-kg.html'],
      '6-12': ['Foundation (Class 1st to 6th) — Age 6+ Years', 'Strong basics in math, English, computer science, science projects, and sports.', 'class-1st-2nd-3rd.html'],
      'daycare': ['Little Nest (Day Care) — Ages 1.8 to 8 Years', 'Safe, home-like crèche & after-school care open 8:00 AM – 6:00 PM.', 'little-nest.html']
    };
    $$('[data-quiz-age]', box).forEach(function (btn) {
      btn.onclick = function () {
        $$('[data-quiz-age]', box).forEach(function (x) { x.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var v = map[btn.getAttribute('data-quiz-age')];
        if (v) { t.textContent = v[0]; d.textContent = v[1]; a.href = v[2]; }
      };
    });
  }

  function burst(x, y) {
    if (rm) return;
    var cols = ['#15A1E0', '#A4C256', '#FFC83D', '#FF6F91', '#8E7CF3'];
    for (var i = 0; i < 12; i++) {
      var s = document.createElement('span'), ang = (Math.PI * 2 * i) / 12, dist = 26 + Math.random() * 32;
      s.style.cssText = 'position:fixed;left:' + x + 'px;top:' + y + 'px;width:8px;height:8px;border-radius:50%;pointer-events:none;z-index:2600;background:' + cols[i % 5] + ';transition:transform .5s ease-out,opacity .5s ease-out';
      document.body.appendChild(s);
      (function (el, dx, dy) {
        requestAnimationFrame(function () { el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.3)'; el.style.opacity = '0'; });
        setTimeout(function () { el.remove(); }, 550);
      })(s, Math.cos(ang) * dist, Math.sin(ang) * dist);
    }
  }

  function initModals() {
    var tour = $('[data-sgs-tour-modal]');
    if (tour) {
      var slides = [
        ['assets/images/about/welcomeslider1.jpg', 'Bright, Child-Friendly Classrooms'],
        ['assets/images/about/welcomeslider2.jpg', 'Montessori & Play-Way Learning Spaces'],
        ['assets/images/stageshow.jpg', 'Stage Show & Monthly Show-and-Tell'],
        ['assets/images/activitybasedlearning.jpg', 'Hands-On Activity Based Learning'],
        ['assets/images/playjnction.jpg', 'Safe Play Junction & Motor Skills Area'],
        ['assets/images/about/welcomeslider5.jpg', 'Jagatpura Campus & Outdoor Play']
      ];
      var ti = $('img', tour), tc = $('[data-tour-caption]', tour), tp = $('[data-tour-play]', tour), idx = 0, tm = null, on = true;
      function showT(i) { idx = (i + slides.length) % slides.length; ti.src = slides[idx][0]; ti.alt = slides[idx][1]; tc.textContent = (idx + 1) + '/' + slides.length + ' — ' + slides[idx][1]; }
      function playT() { clearInterval(tm); if (on && !rm) tm = setInterval(function () { showT(idx + 1); }, 3200); }
      function closeT() { clearInterval(tm); tour.classList.remove('is-open'); tour.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
      $$('[data-sgs-tour-open]').forEach(function (b) { b.onclick = function () { tour.classList.add('is-open'); tour.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; showT(0); playT(); }; });
      $('[data-tour-prev]', tour).onclick = function () { showT(idx - 1); playT(); };
      $('[data-tour-next]', tour).onclick = function () { showT(idx + 1); playT(); };
      tp.onclick = function () { on = !on; tp.textContent = on ? 'Pause' : 'Play'; if (on) playT(); else clearInterval(tm); };
      tour.onclick = function (e) { if (e.target === tour || e.target.closest('[data-sgs-modal-close]')) closeT(); };
      document.addEventListener('keydown', function (e) { if (tour.classList.contains('is-open')) { if (e.key === 'Escape') closeT(); else if (e.key === 'ArrowRight') { showT(idx + 1); playT(); } else if (e.key === 'ArrowLeft') { showT(idx - 1); playT(); } } });
    }

    var lb = $('[data-sgs-img-modal]'), trigs = $$('[data-sgs-lightbox-src]');
    if (lb && trigs.length) {
      var li = $('img', lb), lc = $('[data-lb-caption]', lb), cur = 0, tx = 0;
      function visTrigs() { return trigs.filter(function (el) { return el.style.display !== 'none'; }); }
      function showL(i) { var list = visTrigs(); if (!list.length) return; cur = (i + list.length) % list.length; var t = list[cur]; li.src = t.getAttribute('data-sgs-lightbox-src'); li.alt = t.getAttribute('data-sgs-lightbox-alt') || 'Campus Photo'; if (lc) lc.textContent = li.alt; lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
      function closeL() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
      trigs.forEach(function (t) { t.onclick = function () { showL(visTrigs().indexOf(t)); }; });
      $('[data-lb-prev]', lb).onclick = function () { showL(cur - 1); };
      $('[data-lb-next]', lb).onclick = function () { showL(cur + 1); };
      lb.onclick = function (e) { if (e.target === lb || e.target.closest('[data-sgs-modal-close]')) closeL(); };
      lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].screenX; }, { passive: true });
      lb.addEventListener('touchend', function (e) { var d = e.changedTouches[0].screenX - tx; if (Math.abs(d) > 45) showL(cur + (d < 0 ? 1 : -1)); }, { passive: true });
      document.addEventListener('keydown', function (e) { if (lb.classList.contains('is-open')) { if (e.key === 'Escape') closeL(); else if (e.key === 'ArrowRight') showL(cur + 1); else if (e.key === 'ArrowLeft') showL(cur - 1); } });
    }

    var art = $('[data-sgs-article-modal]');
    if (art) {
      $$('[data-sgs-article-id]').forEach(function (b) {
        b.onclick = function () {
          var tpl = document.getElementById(b.getAttribute('data-sgs-article-id'));
          if (!tpl) return;
          $('[data-sgs-article-title]', art).textContent = b.getAttribute('data-sgs-article-title') || '';
          $('[data-sgs-article-meta]', art).textContent = b.getAttribute('data-sgs-article-meta') || '';
          $('[data-sgs-article-content]', art).innerHTML = tpl.innerHTML;
          art.classList.add('is-open'); art.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
        };
      });
      art.onclick = function (e) { if (e.target === art || e.target.closest('[data-sgs-modal-close]')) { art.classList.remove('is-open'); art.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; } };
    }

    $$('[data-gal-filter]').forEach(function (btn) {
      btn.onclick = function () {
        var cat = btn.getAttribute('data-gal-filter');
        $$('[data-gal-filter]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        $$('[data-gal-cat]').forEach(function (item) {
          item.style.display = (cat === 'all' || item.getAttribute('data-gal-cat') === cat) ? '' : 'none';
        });
      };
    });
  }

  function initFaqAndForms() {
    var items = $$('[data-sgs-acc-item]');
    items.forEach(function (it) {
      var b = $('[data-sgs-acc-btn]', it);
      if (b) b.onclick = function () {
        var open = it.classList.contains('is-open');
        items.forEach(function (o) { o.classList.remove('is-open'); $('[data-sgs-acc-btn]', o).setAttribute('aria-expanded', 'false'); });
        if (!open) { it.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
      };
    });
    $$('[data-sgs-confetti]').forEach(function (b) {
      b.onclick = function (e) { var r = b.getBoundingClientRect(); burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2); };
    });
    function chk(inp) {
      var f = inp.closest('.sgs-field'), err = f ? $('.sgs-field-err', f) : null, m = '';
      if (inp.hasAttribute('required') && !inp.value.trim()) m = 'This field is required.';
      else if (inp.type === 'email' && inp.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) m = 'Enter a valid email.';
      else if (inp.type === 'tel' && inp.value.trim() && !/^[+\d\s()-]{8,16}$/.test(inp.value.trim())) m = 'Enter a valid phone number.';
      inp.classList.toggle('is-invalid', Boolean(m));
      if (err) err.textContent = m;
      return !m;
    }
    $$('[data-sgs-form]').forEach(function (form) {
      var st = $('[data-form-status]', form), btn = $('button[type="submit"]', form), base = st ? st.className.split(' ')[0] : 'sgs-alert';
      $$('input:not([type="hidden"]),select,textarea', form).forEach(function (i) { i.onblur = function () { chk(i); }; });
      form.onsubmit = function (e) {
        e.preventDefault();
        var ok = true; $$('input:not([type="hidden"]),select,textarea', form).forEach(function (i) { if (!chk(i)) ok = false; });
        if (!ok) { if (st) { st.textContent = 'Please complete the highlighted fields.'; st.className = base + ' is-visible is-error'; } return; }
        var ot = btn.textContent; btn.disabled = true; btn.textContent = 'Sending...';
        fetch(FORM_URL, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
          .then(function (r) { if (!r.ok) throw 0; return r.json(); })
          .then(function () { if (st) { st.textContent = form.getAttribute('data-success') || 'Thank you! We will contact you shortly.'; st.className = base + ' is-visible is-success'; } form.reset(); burst(innerWidth / 2, innerHeight / 2); })
          .catch(function () { if (st) { st.textContent = 'Could not send right now. Please call +91 96800 64166.'; st.className = base + ' is-visible is-error'; } })
          .finally(function () { btn.disabled = false; btn.textContent = ot; });
      };
    });
  }

  function initMotion() {
    var pops = $$('.sgs-pop'), cnts = $$('[data-sgs-count]'), igs = $$('iframe[data-src]');
    if (rm || !('IntersectionObserver' in window)) {
      pops.forEach(function (e) { e.classList.add('is-visible'); });
      cnts.forEach(function (e) { e.textContent = (e.getAttribute('data-prefix') || '') + e.getAttribute('data-sgs-count') + (e.getAttribute('data-suffix') || ''); });
      igs.forEach(function (f) { f.src = f.getAttribute('data-src'); });
      return;
    }
    var ob = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); ob.unobserve(en.target); } }); }, { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });
    pops.forEach(function (e) { ob.observe(e); });
    var sob = new IntersectionObserver(function (es) { es.forEach(function (en) { en.target.classList.toggle('is-offscreen', !en.isIntersecting); }); }, { rootMargin: '120px 0px' });
    $$('.sgs-hero,.sgs-section,.sgs-footer').forEach(function (s) { sob.observe(s); });
    var cob = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, trg = parseInt(el.getAttribute('data-sgs-count'), 10), pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '', t0 = performance.now();
        (function tick(n) { var p = Math.min((n - t0) / 550, 1); el.textContent = pre + Math.round(trg * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); })(t0);
        cob.unobserve(el);
      });
    }, { threshold: 0.3 });
    cnts.forEach(function (c) { cob.observe(c); });
    if (igs.length) {
      var iob = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.src = en.target.getAttribute('data-src'); iob.unobserve(en.target); } }); }, { rootMargin: '240px 0px' });
      igs.forEach(function (f) { iob.observe(f); });
    }
    if (matchMedia('(pointer:fine)').matches) {
      var last = 0;
      document.addEventListener('mousemove', function (e) {
        var now = performance.now(); if (now - last < 95) return; last = now;
        var st = document.createElement('span'); st.className = 'sgs-cursor-star'; st.textContent = '★';
        st.style.left = e.clientX + 'px'; st.style.top = e.clientY + 'px'; document.body.appendChild(st);
        setTimeout(function () { st.remove(); }, 650);
      }, { passive: true });
    }
  }

  document.addEventListener('DOMContentLoaded', function () { initNav(); initQuiz(); initModals(); initFaqAndForms(); initMotion(); });
})();
