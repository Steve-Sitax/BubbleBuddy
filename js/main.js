/* Bubble Buddy — site interactions */

(function () {
  'use strict';

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion && revealEls.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Bubble particles ---------- */
  function spawnBubbles(host, count) {
    if (reduceMotion) return;
    if (!host) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const b = document.createElement('span');
      b.className = 'bubble';
      const size = 12 + Math.random() * 60;
      const left = Math.random() * 100;
      const dur = 9 + Math.random() * 12;
      const delay = -Math.random() * dur;
      const drift = (Math.random() * 80 - 40);
      b.style.width = size + 'px';
      b.style.height = size + 'px';
      b.style.left = left + '%';
      b.style.animationDuration = dur + 's';
      b.style.animationDelay = delay + 's';
      b.style.setProperty('--drift', drift + 'px');
      frag.appendChild(b);
    }
    host.appendChild(frag);
  }
  document.querySelectorAll('[data-bubbles]').forEach(function (host) {
    const n = parseInt(host.getAttribute('data-bubbles'), 10) || 12;
    spawnBubbles(host, n);
  });

  /* ---------- Year in footer ---------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Contact form: friendly mailto fallback ---------- */
  const form = document.querySelector('form[data-mailto]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const subject = (data.get('subject') || '').toString().trim() || 'Bericht via bubblebuddy.be';
      const message = (data.get('message') || '').toString().trim();
      const to = form.getAttribute('data-mailto');
      const body = `Naam: ${name}\nE-mail: ${email}\n\n${message}`;
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const status = form.querySelector('.form-status');
      if (status) {
        status.textContent = 'Je e-mailprogramma wordt geopend met je bericht. Geen reactie? Mail dan rechtstreeks naar ' + to + '.';
        status.style.color = 'var(--blue-deep)';
      }
    });
  }
})();
