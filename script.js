// ===== Custom Cursor =====
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

const colors = ['#6c63ff','#ff6584','#f59e0b','#00f2fe','#43e97b'];
let colorIndex = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
  spawnParticle(mouseX, mouseY);
});

function spawnParticle(x, y) {
  const p = document.createElement('div');
  p.classList.add('cursor-particle');
  const size = Math.random() * 6 + 3;
  const color = colors[colorIndex % colors.length];
  colorIndex++;
  p.style.cssText = `
    left:${x}px; top:${y}px;
    width:${size}px; height:${size}px;
    background:${color};
    box-shadow: 0 0 ${size*2}px ${color};
  `;
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 600);
}

function animateRing() {
  ringX += (mouseX - ringX) * 0.1;
  ringY += (mouseY - ringY) * 0.1;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .portfolio-item, .service-card, .stat-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.classList.add('hovered');
    cursorRing.classList.add('hovered');
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.classList.remove('hovered');
    cursorRing.classList.remove('hovered');
  });
});

if ('ontouchstart' in window) {
  cursorDot.style.display  = 'none';
  cursorRing.style.display = 'none';
  document.body.style.cursor = 'auto';
}

// ===== Lightbox =====
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');

let currentIndex = 0;
let visibleItems  = [];

function openLightbox(index) {
  visibleItems = [...document.querySelectorAll('.portfolio-item:not(.hidden) img')];
  currentIndex = index;
  lightboxImg.src = visibleItems[currentIndex].src;
  lightboxCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function showPrev() {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.src = visibleItems[currentIndex].src;
    lightboxCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
    lightboxImg.style.opacity = '1';
  }, 150);
}

function showNext() {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.src = visibleItems[currentIndex].src;
    lightboxCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
    lightboxImg.style.opacity = '1';
  }, 150);
}

lightboxImg.style.transition = 'opacity 0.15s ease';

document.querySelectorAll('.portfolio-item').forEach((item) => {
  item.addEventListener('click', () => {
    const allItems = [...document.querySelectorAll('.portfolio-item:not(.hidden)')];
    const index = allItems.indexOf(item);
    visibleItems = allItems.map(i => i.querySelector('img'));
    openLightbox(index);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowRight') showPrev();
  if (e.key === 'ArrowLeft')  showNext();
});

// ===== Theme Toggle =====
const themeBtn = document.getElementById('themeBtn');
let isLight = false;
themeBtn.addEventListener('click', () => {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);
  themeBtn.innerHTML = isLight
    ? '<i class="fa-solid fa-moon"></i>'
    : '<i class="fa-solid fa-sun"></i>';
});

// ===== Language Toggle =====
let currentLang = 'ar';
const htmlRoot = document.getElementById('html-root');
const langBtn  = document.getElementById('langBtn');

function setLanguage(lang) {
  currentLang = lang;
  htmlRoot.lang = lang;
  htmlRoot.dir  = lang === 'ar' ? 'rtl' : 'ltr';
  langBtn.textContent = lang === 'ar' ? 'EN' : 'عر';

  document.querySelectorAll('[data-ar][data-en]').forEach(el => {
    const text = el.dataset[lang];
    if (!text) return;
    // preserve inner icons (fa elements)
    const icon = el.querySelector('i');
    if (icon) {
      el.childNodes.forEach(n => { if (n.nodeType === 3) n.textContent = text + ' '; });
    } else {
      el.textContent = text;
    }
  });

  // placeholders
  ['inp-name','inp-email','inp-message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.placeholder = el.dataset[lang];
  });

  // footer special (has icon)
  const footer = document.querySelector('.footer p');
  if (footer) {
    if (lang === 'en') {
      footer.innerHTML = 'Designed with <i class="fa-solid fa-heart"></i> by Ahmed Hazem &copy; 2025';
    } else {
      footer.innerHTML = 'صُمم بـ <i class="fa-solid fa-heart"></i> بواسطة أحمد حازم &copy; 2025';
    }
  }
}

langBtn.addEventListener('click', () => {
  setLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

// ===== Navbar scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Hamburger =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== Skill bars =====
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillFills.forEach(fill => { fill.style.width = fill.dataset.width + '%'; });
    }
  });
}, { threshold: 0.3 });
const skillsSection = document.querySelector('.skills');
if (skillsSection) skillObserver.observe(skillsSection);

// ===== Portfolio filter =====
const filterBtns    = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});

// ===== Scroll reveal =====
const revealElements = document.querySelectorAll('.service-card, .stat-card, .portfolio-item, .about-text, .contact-info, .contact-form');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ===== Contact form =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = document.getElementById('inp-name').value;
  const email   = document.getElementById('inp-email').value;
  const message = document.getElementById('inp-message').value;

  const subject = encodeURIComponent(`رسالة من ${name}`);
  const body    = encodeURIComponent(`الاسم: ${name}\nالإيميل: ${email}\n\nالرسالة:\n${message}`);

  window.location.href = `mailto:ahmedhazemsaad2006@gmail.com?subject=${subject}&body=${body}`;
});
