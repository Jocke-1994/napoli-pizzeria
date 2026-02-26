/* ============================================================
   NAPOLI PIZZERIA — script.js
   ============================================================ */

// ── Navbar scroll effect ──────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── Mobile burger menu ────────────────────────────────────────
const burgerBtn  = document.getElementById('burgerBtn');
const navLinks   = document.getElementById('navLinks');

burgerBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burgerBtn.classList.toggle('open', isOpen);
  burgerBtn.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burgerBtn.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  });
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    burgerBtn.classList.remove('open');
  }
});

// ── Active nav link on scroll ─────────────────────────────────
const sections  = document.querySelectorAll('section[id], footer[id]');
const navItems  = document.querySelectorAll('.nav-link');

const activateLink = () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });

  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', activateLink, { passive: true });

// ── Reveal animation (Intersection Observer) ──────────────────
const revealEls = document.querySelectorAll(
  '.menu-card, .section-header, .footer__col, .footer__brand'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// ── Staggered card animation delay ───────────────────────────
document.querySelectorAll('.menu-grid').forEach(grid => {
  grid.querySelectorAll('.menu-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
  });
});

// ── Smooth section scrolling with offset ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offsetTop = target.offsetTop - 70;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});

// ── Gallery Lightbox ──────────────────────────────────────────
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxCap   = document.getElementById('lightboxCaption');
const lightboxCount = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');

const galleryItems  = Array.from(document.querySelectorAll('.gallery-item'));
let currentIndex    = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  galleryItems[currentIndex]?.focus();
}

function updateLightbox() {
  const item = galleryItems[currentIndex];
  lightboxImg.src    = item.dataset.src;
  lightboxImg.alt    = item.querySelector('img').alt;
  lightboxCap.textContent   = item.dataset.caption;
  lightboxCount.textContent = `${currentIndex + 1} / ${galleryItems.length}`;

  lightboxImg.style.animation = 'none';
  requestAnimationFrame(() => {
    lightboxImg.style.animation = 'lbSlideUp .25s ease';
  });
}

function showPrev() {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  updateLightbox();
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  updateLightbox();
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// ── Active nav indicator (CSS class) ─────────────────────────
// Add a subtle underline glow to active link via JS class
const style = document.createElement('style');
style.textContent = `
  .nav-link.active {
    color: #fff !important;
    background: rgba(192,57,43,.25);
  }
`;
document.head.appendChild(style);
