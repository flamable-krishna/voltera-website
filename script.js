const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');
const dialog = document.getElementById('quoteDialog');
const quoteForm = document.getElementById('quoteForm');
const formStatus = document.getElementById('formStatus');

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

nav.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

document.querySelectorAll('[data-open-quote]').forEach((button) => {
  button.addEventListener('click', () => {
    formStatus.textContent = '';
    dialog.showModal();
  });
});

document.getElementById('closeQuote').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = quoteForm.elements.name.value.trim();
  formStatus.textContent = `Thanks, ${name}! Your request has been noted. Connect a backend or email service to receive submissions.`;
  quoteForm.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();

// Reveal sections on scroll
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}

// Animate stat counters
const counters = document.querySelectorAll('.counter');
const animateCounter = (el) => {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1200;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const value = target * (1 - Math.pow(1 - progress, 3));
    el.textContent = value.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((el) => counterObserver.observe(el));
} else {
  counters.forEach(animateCounter);
}
