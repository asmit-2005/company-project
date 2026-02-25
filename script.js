/* =============================================
   NVIDIA-INSPIRED DARK TECH WEBSITE
   script.js
   ============================================= */

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  }
});

function animateCursorRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  if (cursorRing) {
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
  }
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// ---- NAVBAR SCROLL ----
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ---- ACTIVE NAV LINK ----
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ---- HAMBURGER MENU ----
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  // Close on link click
  document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });
}

// ---- INTERSECTION OBSERVER (fade-up) ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.delay || 0);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach((el, i) => {
  observer.observe(el);
});

// ---- STAGGERED FADE FOR CARD GRIDS ----
document.querySelectorAll('.products-grid .product-card, .stats-grid .stat-block, .team-grid .team-card').forEach((card, i) => {
  card.classList.add('fade-up');
  card.dataset.delay = i * 80;
  observer.observe(card);
});

// ---- COUNTER ANIMATION ----
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  const isDecimal = target % 1 !== 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => {
  counterObserver.observe(el);
});

// ---- HEX GRID ANIMATION ----
const hexCells = document.querySelectorAll('.hex-cell');
if (hexCells.length) {
  const labels = ['GPU', 'AI', 'ML', 'HPC', 'RT', 'DL', 'CUDA', 'INT8', 'FP16', 'TF32', '4K', 'VR', 'NLP', 'CNN', 'GAN', 'RL'];
  hexCells.forEach((cell, i) => {
    cell.textContent = labels[i % labels.length];
  });

  function randomActivate() {
    hexCells.forEach(c => c.classList.remove('active'));
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * hexCells.length);
      hexCells[idx].classList.add('active');
    }
  }
  setInterval(randomActivate, 900);
  randomActivate();
}

// ---- STRIP ANIMATION DUPLICATE ----
const track = document.querySelector('.strip-track');
if (track) {
  track.innerHTML += track.innerHTML;
}

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.form-submit');
    btn.textContent = 'TRANSMITTING...';
    btn.disabled = true;

    setTimeout(() => {
      contactForm.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
    }, 1600);
  });
}

// ---- TYPING EFFECT FOR HERO ----
const typingEl = document.querySelector('.hero-typing');
if (typingEl) {
  const words = ['INTELLIGENCE', 'ACCELERATION', 'COMPUTATION', 'INNOVATION'];
  let wordIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function typeLoop() {
    const word = words[wordIdx];
    if (!deleting) {
      typingEl.textContent = word.slice(0, ++charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      typingEl.textContent = word.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
      }
    }
    setTimeout(typeLoop, deleting ? 55 : 90);
  }
  typeLoop();
}

// ---- PARALLAX HERO GRID ----
const heroGrid = document.querySelector('.hero-grid');
if (heroGrid) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroGrid.style.transform = `translateY(${scrolled * 0.3}px)`;
  });
}

// ---- PAGE LOAD ANIMATION ----
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});
