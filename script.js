// =====================
// VEGELLA – script.js
// =====================

// ---- NAV Scroll Effect ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ---- Mobile Nav Toggle ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close nav when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Scroll Reveal ----
const revealEls = document.querySelectorAll(
  '.why-text, .why-img-wrap, .product-card, .process-step, ' +
  '.nut-card, .recipe-step, .recipe-img-wrap, ' +
  '.mission-card, .choose-card, .motive-card, ' +
  '.contact-info, .contact-form, .nutrition-img-wrap, .nutrition-text'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  // Stagger cards within grids
  const parent = el.parentElement;
  const siblings = parent.querySelectorAll('.reveal');
  siblings.forEach((sib, idx) => {
    if (idx === 1) sib.classList.add('reveal-delay-1');
    if (idx === 2) sib.classList.add('reveal-delay-2');
    if (idx === 3) sib.classList.add('reveal-delay-3');
    if (idx === 4) sib.classList.add('reveal-delay-4');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- Nutrition Bar Animation ----
const nutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.nut-fill').forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => { fill.style.width = width; }, 100);
      });
    }
  });
}, { threshold: 0.3 });

const nutritionSection = document.getElementById('nutrition');
if (nutritionSection) nutObserver.observe(nutritionSection);

// ---- Product Card Color Highlight ----
document.querySelectorAll('.product-card').forEach(card => {
  const color = card.dataset.color;
  card.addEventListener('mouseenter', () => {
    card.style.borderTop = `3px solid ${color}`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderTop = '';
  });
});

// ---- Smooth Active Nav Highlight ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinkEls.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--green)';
    }
  });
});

// ---- Hero Parallax Blob ----
window.addEventListener('mousemove', (e) => {
  const blob = document.querySelector('.hero-img-blob');
  if (!blob) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  blob.style.transform = `translate(${x}px, ${y}px)`;
});

// ---- Process Step Hover Highlight ----
document.querySelectorAll('.process-step').forEach((step, i) => {
  step.addEventListener('mouseenter', () => {
    step.style.background = 'rgba(255,255,255,0.22)';
  });
  step.addEventListener('mouseleave', () => {
    step.style.background = '';
  });
});


// ---- Page Load Counter Animation ----
function animateCount(el, target, suffix = '') {
  let start = 0;
  const dur = 1800;
  const step = Math.ceil(target / (dur / 16));
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = start + suffix;
    if (start >= target) clearInterval(timer);
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;
const heroObserver = new IntersectionObserver(() => {
  if (!statsAnimated) {
    statsAnimated = true;
    statNums.forEach(el => {
      const val = el.textContent.replace('%','').replace('g','').replace('+','');
      const num = parseInt(val);
      if (!isNaN(num)) {
        const suffix = el.textContent.includes('%') ? '%' :
                       el.textContent.includes('g') ? 'g' : '';
        animateCount(el, num, suffix);
      }
    });
  }
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) heroObserver.observe(heroSection);

console.log('%c🌿 Vegella – Nutrition in Every Strand', 'color: #2d6a4f; font-size: 16px; font-weight: bold;');

