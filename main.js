// ── NAV SCROLL ────────────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ── MOBILE MENU ───────────────────────────────────────────────────────────────
const tog = document.getElementById('navToggle');
const mob = document.getElementById('mobileNav');
if (tog) tog.addEventListener('click', () => mob.classList.toggle('open'));
function closeMobile() {
  if (mob) mob.classList.remove('open');
}

// ── PROJECT FILTER ─────────────────────────────────────────────────────────────
document.querySelectorAll('.fb').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.fb').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const f = btn.dataset.f;
    document.querySelectorAll('.pc').forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      c.style.display = show ? 'flex' : 'none';
      if (show) {
        setTimeout(() => {
          c.style.opacity = '1';
          c.style.transform = 'translateY(0)';
        }, 10);
      }
    });
  });
});

// ── SCROLL REVEAL ──────────────────────────────────────────────────────────────
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.r').forEach(el => revObs.observe(el));

// ── COUNTER ANIMATION ─────────────────────────────────────────────────────────
function animCount(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const dur = 1600;
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.floor(ease * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-count]').forEach(animCount);
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.hero-card').forEach(el => countObs.observe(el));

// ── TYPEWRITER ────────────────────────────────────────────────────────────────
const phrases = ['AI that ships.', 'RAG pipelines.', 'fraud detection.', 'voice assistants.', 'real outcomes.'];
let pi = 0, ci = 0, deleting = false;
const twEl = document.getElementById('tw');

function typewriter() {
  if (!twEl) return;
  const phrase = phrases[pi];
  if (!deleting) {
    twEl.textContent = phrase.slice(0, ci + 1);
    twEl.classList.add('tw');
    ci++;
    if (ci === phrase.length) {
      setTimeout(() => { deleting = true; typewriter(); }, 2000);
      return;
    }
    setTimeout(typewriter, 80);
  } else {
    twEl.textContent = phrase.slice(0, ci - 1);
    ci--;
    if (ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
      setTimeout(typewriter, 400);
      return;
    }
    setTimeout(typewriter, 45);
  }
}
setTimeout(typewriter, 1200);

// ── SMOOTH SCROLL ─────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── 3D TILT EFFECT ────────────────────────────────────────────────────────────
document.querySelectorAll('.pc, .hcr, .skc, .ab-n').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── ACTIVE NAV LINK ───────────────────────────────────────────────────────────
const sections = document.querySelectorAll('[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 150) current = s.id;
  });
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === '#' + current;
    link.style.color = isActive ? 'var(--text)' : '';
    link.style.background = isActive ? 'var(--white)' : '';
  });
}, { passive: true });
