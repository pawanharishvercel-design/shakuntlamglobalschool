/**
 * Shakuntlam Global School — Motion & Parent Conversion Interactions (ES Module)
 * - Disables Lenis & ScrollTrigger pinning on touch devices and prefers-reduced-motion
 * - Easter eggs strictly limited to Sun Click & Star Shake
 */

/* ============================================================================
   FORM ENDPOINT CONFIGURATION
   To switch to Formspree or Web3Forms:
   1. Formspree: set endpoint = 'https://formspree.io/f/YOUR_FORM_ID'
   2. Web3Forms: set endpoint = 'https://api.web3forms.com/submit' and accessKey = 'YOUR_KEY'
   ============================================================================ */
export const FORM_CONFIG = {
  endpoint: 'https://formsubmit.co/ajax/info@shakuntlamglobalschool.com',
  accessKey: '' // Optional Web3Forms access_key
};

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch =
  window.matchMedia('(hover: none), (pointer: coarse)').matches ||
  navigator.maxTouchPoints > 0;

/* 1. Optional Non-Blocking First-Visit Cloud & Sun Greeting (< 1s, skipped on repeat visits) */
const loader = document.querySelector('[data-sgs-loader]');
if (loader && !prefersReduced && !sessionStorage.getItem('sgs_welcomed')) {
  sessionStorage.setItem('sgs_welcomed', '1');
  requestAnimationFrame(() => loader.classList.add('is-visible'));
  setTimeout(() => loader.classList.remove('is-visible'), 900);
}

/* 2. Shrinking Sticky Header + Mobile Drawer */
const header = document.querySelector('[data-sgs-header]');
if (header) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
      ticking = false;
    });
  }, { passive: true });
}

const drawer = document.querySelector('[data-sgs-drawer]');
const drawerBackdrop = document.querySelector('[data-sgs-drawer-backdrop]');
const drawerOpenBtn = document.querySelector('[data-sgs-drawer-open]');
const drawerCloseBtn = document.querySelector('[data-sgs-drawer-close]');

function setDrawer(open) {
  if (!drawer || !drawerBackdrop) return;
  drawer.classList.toggle('is-open', open);
  drawerBackdrop.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  drawer.inert = !open;
  drawerOpenBtn?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) drawerCloseBtn?.focus();
}

drawerOpenBtn?.addEventListener('click', () => setDrawer(true));
drawerCloseBtn?.addEventListener('click', () => setDrawer(false));
drawerBackdrop?.addEventListener('click', () => setDrawer(false));
document.querySelectorAll('[data-sgs-drawer-acc]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('aria-controls');
    const sub = id ? document.getElementById(id) : null;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    sub?.classList.toggle('is-open', !expanded);
  });
});

/* 3. View Transitions Fallback Cloud Wipe */
const pageWipe = document.querySelector('[data-sgs-wipe]');
if (pageWipe && !('startViewTransition' in document) && !prefersReduced) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const href = a.getAttribute('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    e.preventDefault();
    pageWipe.classList.add('is-active');
    setTimeout(() => { location.href = a.href; }, 220);
  });
}

/* 4. Confetti Burst + Magnetic/Ripple Buttons */
export function burstConfetti(x, y, count = 20) {
  if (prefersReduced) return;
  const colors = ['#15A1E0', '#A4C256', '#FFC83D', '#FF6F91', '#FF8A3D', '#8E7CF3'];
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 36 + Math.random() * 68;
    dot.style.cssText = [
      'position:fixed',
      `left:${x}px`,
      `top:${y}px`,
      'width:9px',
      'height:9px',
      i % 3 === 0 ? 'border-radius:2px' : 'border-radius:50%',
      `background:${colors[i % colors.length]}`,
      'pointer-events:none',
      'z-index:2000',
      'transition:transform .72s cubic-bezier(.2,.8,.2,1),opacity .72s ease'
    ].join(';');
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(${Math.cos(angle) * dist}px,${Math.sin(angle) * dist - 20}px) scale(.2) rotate(${Math.random() * 180}deg)`;
      dot.style.opacity = '0';
    });
    setTimeout(() => dot.remove(), 750);
  }
}

document.querySelectorAll('.sgs-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    if (!prefersReduced) {
      const rect = btn.getBoundingClientRect();
      const rip = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      rip.className = 'sgs-ripple';
      rip.style.width = rip.style.height = `${size}px`;
      rip.style.left = `${(e.clientX || rect.left + rect.width / 2) - rect.left - size / 2}px`;
      rip.style.top = `${(e.clientY || rect.top + rect.height / 2) - rect.top - size / 2}px`;
      btn.appendChild(rip);
      setTimeout(() => rip.remove(), 580);
    }
    if (btn.hasAttribute('data-sgs-confetti')) {
      const r = btn.getBoundingClientRect();
      burstConfetti(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 22);
    }
  });

  if (!isTouch && !prefersReduced && btn.hasAttribute('data-sgs-magnetic')) {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.14;
      const dy = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  }
});

/* 5. Program Card 3D Tilt + Cursor Color Bloom (Desktop) */
document.querySelectorAll('.sgs-program-card').forEach((card) => {
  if (isTouch || prefersReduced) return;
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    const rx = ((py - 50) / 50) * -4.5;
    const ry = ((px - 50) / 50) * 5.5;
    card.style.setProperty('--px', `${px}%`);
    card.style.setProperty('--py', `${py}%`);
    card.style.transform = `perspective(750px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* 6. Interactive Age Slider (1.8 to 12 yrs) Scene Morph */
const PROGRAMS = [
  {
    key: 'sunshine',
    min: 1.8,
    max: 2.99,
    title: 'Sunshine (Play Group) — Age 1.8+ Years',
    desc: 'Focuses on development of friendship, self-esteem and curiosity through sensory play, music, rhymes, and warm routines.',
    href: 'sunshine-play-group.html',
    color: 'var(--world-sun)',
    bg: 'var(--world-sun-bg)',
    icon: 'fa-sun'
  },
  {
    key: 'blossom',
    min: 3.0,
    max: 3.99,
    title: 'Blossom (Nursery) — Age 3+ Years',
    desc: 'Introduces children to a world of learning, sharing and exploring together with Montessori and play-way themes.',
    href: 'blossom-nursery.html',
    color: 'var(--world-mint)',
    bg: 'var(--world-mint-bg)',
    icon: 'fa-spa'
  },
  {
    key: 'rainbow',
    min: 4.0,
    max: 4.99,
    title: 'Rainbow (Junior KG / LKG) — Age 4+ Years',
    desc: 'Children become problem solvers and develop phonics, numeracy confidence, and a love for lifelong learning.',
    href: 'rainbow-junior-kg.html',
    color: 'var(--world-orange)',
    bg: 'var(--world-orange-bg)',
    icon: 'fa-rainbow'
  },
  {
    key: 'shining',
    min: 5.0,
    max: 5.99,
    title: 'Shining Star (Senior KG / UKG) — Age 5+ Years',
    desc: 'Enhances independence and primary-school readiness through structured reading, math, and monthly stage activities.',
    href: 'shining-star-senior-kg.html',
    color: 'var(--world-lavender)',
    bg: 'var(--world-lavender-bg)',
    icon: 'fa-star'
  },
  {
    key: 'foundation',
    min: 6.0,
    max: 12.1,
    title: 'Foundation (Class 1st to 6th) — Ages 6–12 Years',
    desc: 'Building strong fundamentals in mathematics, languages, computer science, environmental studies, and daily fitness.',
    href: 'class-1st-2nd-3rd.html',
    color: 'var(--world-green)',
    bg: 'var(--world-green-bg)',
    icon: 'fa-book-open-reader'
  }
];
const DAYCARE = {
  key: 'littlenest',
  title: 'Little Nest (Day Care & Crèche) — Ages 1.8–8 Years',
  desc: 'Safe, hygienic crèche facility (8 AM – 6 PM) with structured rest, supervised meals, and joyful afternoon hobby play.',
  href: 'little-nest.html',
  color: 'var(--world-coral)',
  bg: 'var(--world-coral-bg)',
  icon: 'fa-house'
};

const ageLab = document.querySelector('[data-sgs-age-lab]');
if (ageLab) {
  const slider = ageLab.querySelector('[data-age-slider]');
  const ageReadout = ageLab.querySelector('[data-age-readout]');
  const daycareToggle = ageLab.querySelector('[data-age-daycare]');
  const preview = ageLab.querySelector('[data-age-preview]');
  const pIcon = ageLab.querySelector('[data-age-icon]');
  const pTitle = ageLab.querySelector('[data-age-title]');
  const pDesc = ageLab.querySelector('[data-age-desc]');
  const pLink = ageLab.querySelector('[data-age-link]');
  const quickBtns = ageLab.querySelectorAll('[data-age-jump]');
  const progCards = document.querySelectorAll('[data-prog-key]');

  const renderAge = (isDaycare = false) => {
    const val = parseFloat(slider.value);
    const pct = Math.max(0, Math.min(100, ((val - 1.8) / (12 - 1.8)) * 100));
    slider.style.setProperty('--range-pct', `${pct.toFixed(1)}%`);
    ageReadout.textContent = isDaycare ? 'After-School Day Care (1.8–8 yrs)' : `${val.toFixed(1)} Years`;
    const match = isDaycare
      ? DAYCARE
      : PROGRAMS.find((p) => val >= p.min && val <= p.max) || PROGRAMS[PROGRAMS.length - 1];
    preview.style.setProperty('--age-world', match.color);
    preview.style.setProperty('--age-world-bg', match.bg);
    pIcon.innerHTML = `<i class="fa-solid ${match.icon}" aria-hidden="true"></i>`;
    pTitle.textContent = match.title;
    pDesc.textContent = match.desc;
    pLink.href = match.href;
    progCards.forEach((c) => c.classList.toggle('is-highlighted', c.dataset.progKey === match.key));
  };

  slider?.addEventListener('input', () => {
    daycareToggle?.classList.remove('is-active');
    daycareToggle?.setAttribute('aria-pressed', 'false');
    quickBtns.forEach((b) => b.classList.remove('is-active'));
    renderAge(false);
  });

  daycareToggle?.addEventListener('click', () => {
    const active = daycareToggle.classList.toggle('is-active');
    daycareToggle.setAttribute('aria-pressed', String(active));
    quickBtns.forEach((b) => b.classList.remove('is-active'));
    renderAge(active);
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      daycareToggle?.classList.remove('is-active');
      daycareToggle?.setAttribute('aria-pressed', 'false');
      quickBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      slider.value = btn.dataset.ageJump;
      renderAge(false);
    });
  });

  renderAge(false);
}

/* 6b. Sync Mobile Program Carousel Indicator Dots */
const progTrack = document.querySelector('.sgs-programs-track');
const progDots = document.querySelectorAll('[data-sgs-carousel-dots] span');
if (progTrack && progDots.length) {
  progTrack.addEventListener('scroll', () => {
    const card = progTrack.firstElementChild;
    if (!card) return;
    const step = card.offsetWidth + 16;
    const idx = Math.max(0, Math.min(progDots.length - 1, Math.round(progTrack.scrollLeft / step)));
    progDots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
  }, { passive: true });
}

/* 7. Easter Eggs (Strictly Limited: Sun Click + Star Shake) */
const sunBtn = document.querySelector('[data-sgs-sun]');
const taraToast = document.querySelector('[data-sgs-loader]');
sunBtn?.addEventListener('click', (e) => {
  sunBtn.classList.remove('is-beaming');
  void sunBtn.offsetWidth;
  sunBtn.classList.add('is-beaming');
  if (taraToast) {
    const label = taraToast.querySelector('span');
    if (label) label.textContent = 'Sunny hello from Tara! Welcome to Smart Kids Smart Planet.';
    taraToast.classList.add('is-visible');
    clearTimeout(taraToast._hideTimer);
    taraToast._hideTimer = setTimeout(() => taraToast.classList.remove('is-visible'), 2500);
  }
  const r = sunBtn.getBoundingClientRect();
  burstConfetti(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 14);
});

const starBtns = document.querySelectorAll('[data-sgs-star]');
starBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    starBtns.forEach((s) => {
      s.classList.remove('is-shaking');
      void s.offsetWidth;
      s.classList.add('is-shaking');
    });
  });
});

/* 8. FAQ Accordion */
document.querySelectorAll('[data-sgs-acc-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('[data-sgs-acc-item]');
    const isOpen = item.classList.contains('is-open');
    item.parentElement?.querySelectorAll('[data-sgs-acc-item]').forEach((el) => {
      el.classList.remove('is-open');
      el.querySelector('[data-sgs-acc-btn]')?.setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* 9. Gallery Filters + Swipe Lightbox + Virtual Tour Slider */
const lbModal = document.querySelector('[data-sgs-img-modal]');
const tourModal = document.querySelector('[data-sgs-tour-modal]');
let lbItems = [];
let lbIdx = 0;

function refreshGalleryItems() {
  lbItems = Array.from(document.querySelectorAll('[data-sgs-lightbox-src]')).filter((el) => !el.hidden);
}
refreshGalleryItems();

document.querySelectorAll('[data-gal-filter]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const cat = btn.dataset.galFilter;
    document.querySelectorAll('[data-gal-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
    document.querySelectorAll('[data-gal-cat]').forEach((card) => {
      card.hidden = cat !== 'all' && card.dataset.galCat !== cat;
    });
    refreshGalleryItems();
    const r = btn.getBoundingClientRect();
    burstConfetti(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 10);
  });
});

function showLightboxSlide(idx) {
  if (!lbModal || !lbItems.length) return;
  lbIdx = (idx + lbItems.length) % lbItems.length;
  const img = lbModal.querySelector('img');
  const cap = lbModal.querySelector('[data-lb-caption]');
  const item = lbItems[lbIdx];
  img.src = item.dataset.sgsLightboxSrc;
  img.alt = item.dataset.sgsLightboxAlt || 'Campus photo';
  if (cap) cap.textContent = item.dataset.sgsLightboxAlt || 'Campus photo';
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-sgs-lightbox-src]');
  if (!trigger || !lbModal) return;
  refreshGalleryItems();
  lbIdx = Math.max(0, lbItems.indexOf(trigger));
  showLightboxSlide(lbIdx);
  lbModal.inert = false;
  lbModal.classList.add('is-open');
  lbModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
});

lbModal?.querySelector('[data-lb-prev]')?.addEventListener('click', () => showLightboxSlide(lbIdx - 1));
lbModal?.querySelector('[data-lb-next]')?.addEventListener('click', () => showLightboxSlide(lbIdx + 1));

const TOUR_SLIDES = [
  { src: 'assets/images/about/welcomeslider1.jpg', cap: '1/6 — Bright, Child-Friendly Classrooms' },
  { src: 'assets/images/activitybasedlearning.jpg', cap: '2/6 — Montessori & Play-Way Learning Spaces' },
  { src: 'assets/images/playjnction.jpg', cap: '3/6 — Play Junction & Gross-Motor Play Zone' },
  { src: 'assets/images/stageshow.jpg', cap: '4/6 — Stage Confidence & Annual Celebrations' },
  { src: 'assets/images/about/welcomeslider3.jpg', cap: '5/6 — Joyful Music, Yoga & Group Activities' },
  { src: 'gallery-images/05.JPG', cap: '6/6 — Cultural Festivities at Jagatpura Campus' }
];
let tourIdx = 0;
let tourTimer = null;

function renderTourSlide(idx) {
  if (!tourModal) return;
  tourIdx = (idx + TOUR_SLIDES.length) % TOUR_SLIDES.length;
  const img = tourModal.querySelector('img');
  const cap = tourModal.querySelector('[data-tour-caption]');
  img.src = TOUR_SLIDES[tourIdx].src;
  img.alt = TOUR_SLIDES[tourIdx].cap;
  if (cap) cap.textContent = TOUR_SLIDES[tourIdx].cap;
}

function setTourAutoplay(run) {
  clearInterval(tourTimer);
  const btn = tourModal?.querySelector('[data-tour-play]');
  if (run && !prefersReduced) {
    tourTimer = setInterval(() => renderTourSlide(tourIdx + 1), 3600);
    if (btn) btn.textContent = 'Pause';
  } else if (btn) {
    btn.textContent = 'Play';
  }
}

document.querySelectorAll('[data-sgs-tour-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!tourModal) return;
    renderTourSlide(0);
    tourModal.inert = false;
    tourModal.classList.add('is-open');
    tourModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTourAutoplay(true);
  });
});

tourModal?.querySelector('[data-tour-prev]')?.addEventListener('click', () => renderTourSlide(tourIdx - 1));
tourModal?.querySelector('[data-tour-next]')?.addEventListener('click', () => renderTourSlide(tourIdx + 1));
tourModal?.querySelector('[data-tour-play]')?.addEventListener('click', () => setTourAutoplay(!tourTimer));

function closeModals() {
  [lbModal, tourModal].forEach((m) => {
    if (m?.classList.contains('is-open')) {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      m.inert = true;
    }
  });
  setTourAutoplay(false);
  tourTimer = null;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-sgs-modal-close]').forEach((b) => b.addEventListener('click', closeModals));
[lbModal, tourModal].forEach((m) => {
  if (!m) return;
  m.addEventListener('click', (e) => { if (e.target === m) closeModals(); });
  let startX = 0;
  m.addEventListener('touchstart', (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
  m.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) < 42) return;
    if (m === lbModal) showLightboxSlide(lbIdx + (dx < 0 ? 1 : -1));
    if (m === tourModal) renderTourSlide(tourIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setDrawer(false);
    closeModals();
  }
  if (lbModal?.classList.contains('is-open')) {
    if (e.key === 'ArrowLeft') showLightboxSlide(lbIdx - 1);
    if (e.key === 'ArrowRight') showLightboxSlide(lbIdx + 1);
  }
  if (tourModal?.classList.contains('is-open')) {
    if (e.key === 'ArrowLeft') renderTourSlide(tourIdx - 1);
    if (e.key === 'ArrowRight') renderTourSlide(tourIdx + 1);
  }
});

/* 9b. Blog Article Modal + Program Video Modal */
const articleModal = document.querySelector('[data-sgs-article-modal]');
const videoModal = document.querySelector('[data-sgs-video-modal]');
document.addEventListener('click', (e) => {
  const artBtn = e.target.closest('[data-sgs-article-id]');
  if (artBtn && articleModal) {
    const tpl = document.getElementById(artBtn.dataset.sgsArticleId);
    articleModal.querySelector('[data-sgs-article-title]').textContent = artBtn.dataset.sgsArticleTitle || '';
    articleModal.querySelector('[data-sgs-article-meta]').textContent = artBtn.dataset.sgsArticleMeta || 'Article';
    articleModal.querySelector('[data-sgs-article-content]').innerHTML = tpl ? tpl.innerHTML : '';
    articleModal.inert = false;
    articleModal.classList.add('is-open');
    articleModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  const vidBtn = e.target.closest('[data-sgs-video-url]');
  if (vidBtn && videoModal) {
    const frame = videoModal.querySelector('iframe');
    if (frame) frame.src = vidBtn.dataset.sgsVideoUrl;
    videoModal.inert = false;
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  if (e.target.closest('[data-sgs-modal-close]') || e.target === articleModal || e.target === videoModal) {
    [articleModal, videoModal].forEach((m) => {
      if (m?.classList.contains('is-open')) {
        m.classList.remove('is-open');
        m.setAttribute('aria-hidden', 'true');
        m.inert = true;
        const iframe = m.querySelector('iframe');
        if (iframe) iframe.src = 'about:blank';
        document.body.style.overflow = '';
      }
    });
  }
});

/* 10. Campus Visit Date Picker + Multi-Step Admission Wizard + AJAX Submit */
document.querySelectorAll('[data-visit-slots]').forEach((slotsWrap) => {
  const visitInput = slotsWrap.parentElement?.querySelector('[data-visit-input]');
  if (!visitInput) return;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const found = [];
  const d = new Date();
  while (found.length < 6) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) {
      found.push(`${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`);
    }
  }
  slotsWrap.innerHTML = found
    .map((lbl, idx) => `<button type="button" class="sgs-visit-slot${idx === 0 ? ' is-selected' : ''}" data-slot="${lbl}">${lbl}<br>10 AM</button>`)
    .join('');
  visitInput.value = `${found[0]} (10 AM)`;
  slotsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-slot]');
    if (!btn) return;
    slotsWrap.querySelectorAll('[data-slot]').forEach((b) => b.classList.toggle('is-selected', b === btn));
    visitInput.value = `${btn.dataset.slot} (10 AM)`;
  });
});

const wizard = document.querySelector('[data-sgs-wizard]');
if (wizard) {
  const panes = wizard.querySelectorAll('[data-step-pane]');
  const dots = wizard.querySelectorAll('[data-step-dot]');
  const nextBtn = wizard.querySelector('[data-step-next]');
  const prevBtn = wizard.querySelector('[data-step-prev]');
  const submitBtn = wizard.querySelector('[data-step-submit]');
  const summaryEl = wizard.querySelector('[data-wizard-summary]');
  const progSelect = wizard.querySelector('#wiz-program');
  const visitField = wizard.querySelector('[data-visit-input]');
  let step = 0;

  const updateWizardSummary = () => {
    if (!summaryEl) return;
    const prog = progSelect?.value || 'your chosen program';
    const slot = visitField?.value || 'next available slot';
    summaryEl.textContent = `Booking visit for ${prog} on ${slot}`;
  };

  visitField?.addEventListener('change', updateWizardSummary);
  wizard.querySelector('[data-visit-slots]')?.addEventListener('click', () => setTimeout(updateWizardSummary, 0));

  const showStep = (nextStep) => {
    step = nextStep;
    panes.forEach((p, i) => { p.hidden = i !== step; });
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === step);
      d.classList.toggle('is-done', i < step);
    });
    if (step === panes.length - 1) updateWizardSummary();
    prevBtn.hidden = step === 0;
    nextBtn.hidden = step === panes.length - 1;
    submitBtn.hidden = step !== panes.length - 1;
  };

  const validatePane = (pane) => {
    let ok = true;
    pane.querySelectorAll('input[required], select[required]').forEach((el) => {
      const err = el.parentElement?.querySelector('.sgs-field-err');
      const v = el.value.trim();
      let msg = '';
      if (!v) msg = 'This field is required.';
      else if (el.type === 'tel' && v.replace(/\D/g, '').length < 10) msg = 'Enter a valid 10-digit phone number.';
      el.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg;
      if (msg) ok = false;
    });
    return ok;
  };

  nextBtn?.addEventListener('click', () => {
    if (validatePane(panes[step])) showStep(step + 1);
  });
  prevBtn?.addEventListener('click', () => showStep(Math.max(0, step - 1)));
  showStep(0);
}

document.querySelectorAll('[data-sgs-form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input[required], select[required]').forEach((el) => {
      const err = el.parentElement?.querySelector('.sgs-field-err');
      const v = el.value.trim();
      let msg = '';
      if (!v) msg = 'Please complete this field.';
      else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'Enter a valid email address.';
      else if (el.type === 'tel' && v.replace(/\D/g, '').length < 10) msg = 'Enter a 10-digit phone number.';
      el.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg;
      if (msg) valid = false;
    });
    if (!valid) return;

    const btn = form.querySelector('[type="submit"]');
    const status = form.querySelector('[data-form-status]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Sending...';
    status.className = 'sgs-alert';

    try {
      const fd = new FormData(form);
      if (FORM_CONFIG.accessKey) fd.append('access_key', FORM_CONFIG.accessKey);
      const res = await fetch(FORM_CONFIG.endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd
      });
      if (!res.ok) throw new Error('Request failed');
      status.innerHTML = `<span class="kw-check-pop" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="12" fill="#A4C256"/><path d="M9 14.5L12.5 18L19 11" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="5" cy="6" r="1.5" fill="#FFC83D"/><circle cx="24" cy="7" r="1.5" fill="#15A1E0"/></svg></span><span>${form.dataset.success || 'Thank you! We received your enquiry.'}</span>`;
      status.classList.add('is-ok');
      navigator.vibrate?.(10);
      const rect = btn.getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top, 14);
      form.reset();
    } catch {
      status.textContent = 'Could not send right now. Please call +91 96800 64166 or use WhatsApp.';
      status.classList.add('is-err');
    } finally {
      btn.disabled = false;
      btn.innerHTML = orig;
    }
  });
});

/* 11. Progressive Scroll Reveals (.js-ready + Scroll Check + 2s Fallback), Counters, Offscreen Pause & Lazy IG */
const revealEls = Array.from(document.querySelectorAll('.sgs-reveal, [data-sgs-draw], [data-sgs-count]'));

function triggerCount(el) {
  if (!el.dataset.sgsCount || el.dataset.counted) return;
  el.dataset.counted = '1';
  const target = parseInt(el.dataset.sgsCount, 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - start) / 650);
    el.textContent = `${prefix}${Math.round(target * p)}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function revealElement(el) {
  el.classList.add('is-in', 'is-drawn');
  triggerCount(el);
}

function revealVisibleInViewport() {
  const limit = window.innerHeight + 180;
  revealEls.forEach((el) => {
    if (el.classList.contains('is-in')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= limit) revealElement(el);
  });
}

if (prefersReduced) {
  revealEls.forEach(revealElement);
} else {
  // Batch initial visibility check inside rAF to avoid forced reflow on startup
  requestAnimationFrame(() => {
    revealVisibleInViewport();
    document.documentElement.classList.add('js-ready');
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '180px 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
  // Hard 2-second fallback so slow devices or fast scrolls never leave anything hidden
  setTimeout(() => revealEls.forEach(revealElement), 2000);
}

// Pause off-screen decorative sections & manage Kids World viewport scenes
const kwDeferSky = document.querySelector('[data-kw-defer-sky]');
if (kwDeferSky) {
  requestAnimationFrame(() => requestAnimationFrame(() => kwDeferSky.classList.add('is-ready')));
}

const kwScenes = document.querySelectorAll('[data-kw-scene], .sgs-hero, .sgs-footer');
if ('IntersectionObserver' in window && kwScenes.length) {
  const sceneIo = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const el = e.target;
      el.classList.toggle('sgs-offscreen', !e.isIntersecting);
      if (el.hasAttribute('data-kw-scene')) {
        if (e.isIntersecting) el.classList.add('has-played');
        el.classList.toggle('is-playing', e.isIntersecting || prefersReduced);
        if (e.isIntersecting && el.hasAttribute('data-kw-honk') && !el.dataset.honked) {
          el.dataset.honked = '1';
          el.classList.add('is-honking');
        }
      }
    });
  }, { rootMargin: '90px 0px' });
  kwScenes.forEach((s) => sceneIo.observe(s));
} else {
  document.querySelectorAll('[data-kw-scene]').forEach((s) => s.classList.add('is-playing', 'has-played'));
}

// Single rAF scroll controller for caterpillar progress + timeline traveler
if (!prefersReduced) {
  const tlSection = document.querySelector('#timeline');
  const tlTraveler = document.querySelector('.kw-tl-traveler');
  let kwTick = false;
  const updateScrollScenes = () => {
    kwTick = false;
    const doc = document.documentElement;
    const maxY = Math.max(1, doc.scrollHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxY));
    doc.style.setProperty('--scroll-p', p.toFixed(4));
    if (tlSection && tlTraveler) {
      const r = tlSection.getBoundingClientRect();
      const raw = (window.innerHeight * 0.78 - r.top) / Math.max(1, r.height + window.innerHeight * 0.35);
      tlTraveler.style.setProperty('--tl-p', Math.max(0, Math.min(1, raw)).toFixed(3));
    }
  };
  window.addEventListener('scroll', () => {
    if (!kwTick) { kwTick = true; requestAnimationFrame(updateScrollScenes); }
  }, { passive: true });
  requestAnimationFrame(updateScrollScenes);
}

// Lazy-load below-the-fold Instagram iframes cleanly on top of styled fallback cards
const igFrames = document.querySelectorAll('iframe[data-src]');
if (igFrames.length) {
  const loadIg = (frame) => {
    if (!frame.dataset.src) return;
    const wrap = frame.closest('.sgs-ig-frame');
    frame.addEventListener('load', () => wrap?.classList.add('is-loaded'), { once: true });
    frame.src = frame.dataset.src;
    frame.removeAttribute('data-src');
  };
  if ('IntersectionObserver' in window) {
    const igIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        loadIg(e.target);
        igIo.unobserve(e.target);
      });
    }, { rootMargin: '220px' });
    igFrames.forEach((f) => igIo.observe(f));
  }
}

/* 12. Desktop-Only Star Cursor Trail */
if (!isTouch && !prefersReduced) {
  let lastStar = 0;
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastStar < 75) return;
    lastStar = now;
    const star = document.createElement('span');
    star.className = 'sgs-star-trail';
    star.style.left = `${e.clientX}px`;
    star.style.top = `${e.clientY}px`;
    star.innerHTML = '<svg viewBox="0 0 24 24" fill="#FFC83D"><path d="M12 2l2.7 6.5L21 9.3l-5 4.4 1.5 6.8L12 17l-5.5 3.5L8 13.7 3 9.3l6.3-.8z"/></svg>';
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 660);
  }, { passive: true });
}

/* 13. Desktop-Only Lenis Smooth Scroll + GSAP/ScrollTrigger Tara Gutter Path
   (Strict Guardrail: disabled on touch devices & reduced-motion) */
async function initDesktopStoryMotion() {
  if (isTouch || prefersReduced || window.innerWidth < 992) return;
  try {
    const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/lenis@1.1.18/+esm'),
      import('https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm'),
      import('https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger/+esm')
    ]);
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);

    // Subtle Tara flight path inside dedicated wide-desktop left gutter
    const tara = document.querySelector('[data-tara-floater]');
    const chapterEl = document.querySelector('[data-tara-chapter]');
    const rail = document.querySelector('[data-tara-rail]');
    if (tara && rail && window.innerWidth >= 1360) {
      const chapters = [
        ['#hero', 'Morning'],
        ['#trust', 'Safety'],
        ['#programs', 'Programs'],
        ['#timeline', 'Day Life'],
        ['#gallery', 'Gallery'],
        ['#leadership', 'Leaders'],
        ['#faq', 'FAQ'],
        ['#home-enquiry', 'Apply']
      ];
      gsap.to(tara, {
        y: () => Math.max(0, rail.clientHeight - tara.offsetHeight - 16),
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4
        }
      });
      if (chapterEl) {
        chapters.forEach(([sel, label]) => {
          const sec = document.querySelector(sel);
          if (!sec) return;
          ScrollTrigger.create({
            trigger: sec,
            start: 'top 52%',
            end: 'bottom 52%',
            onEnter: () => { chapterEl.textContent = label; },
            onEnterBack: () => { chapterEl.textContent = label; }
          });
        });
      }
    }
  } catch {
    // Graceful fallback to native scroll & IntersectionObserver
  }
}

initDesktopStoryMotion();
