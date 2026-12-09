document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasObserver = 'IntersectionObserver' in window; // Header shadow once the page is scrolled

  const header = document.querySelector('.js-header');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('header_scrolled', window.scrollY > 8);
    };

    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    onScroll();
  } // Highlight the nav link of the section in view


  const navLinks = document.querySelectorAll('.js-nav-link');

  if (navLinks.length && hasObserver) {
    const linksById = {};
    navLinks.forEach(link => {
      linksById[link.hash.slice(1)] = link;
    });
    const spyObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.remove('is-active'));
        const activeLink = linksById[entry.target.id];

        if (activeLink) {
          activeLink.classList.add('is-active');
        }
      });
    }, {
      rootMargin: '-45% 0px -50% 0px'
    });
    document.querySelectorAll('[data-spy]').forEach(section => spyObserver.observe(section));
  } // Reveal blocks on scroll, siblings appear one after another


  const revealItems = document.querySelectorAll('.reveal');

  if (revealItems.length) {
    if (reduceMotion || !hasObserver) {
      revealItems.forEach(item => item.classList.add('is-visible'));
    } else {
      revealItems.forEach(item => {
        const siblings = Array.from(item.parentElement.children).filter(el => el.classList.contains('reveal'));
        const index = Math.min(siblings.indexOf(item), 5);
        item.style.setProperty('--reveal-delay', `${index * 80}ms`);
      });
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.1
      });
      revealItems.forEach(item => revealObserver.observe(item));
    }
  } // Cookie notice


  const cookie = document.querySelector('.js-cookie');

  if (cookie) {
    const storageKey = 'cookie-accepted';
    let accepted = false;

    try {
      accepted = localStorage.getItem(storageKey) === '1';
    } catch (e) {
      accepted = false;
    }

    if (!accepted) {
      cookie.hidden = false; // Force a reflow so the show transition runs

      void cookie.offsetWidth;
      cookie.classList.add('cookie_visible');
    }

    cookie.querySelector('.js-cookie-accept').addEventListener('click', () => {
      try {
        localStorage.setItem(storageKey, '1');
      } catch (e) {// Storage is unavailable, the notice will simply show again next time
      }

      cookie.classList.remove('cookie_visible');
      setTimeout(() => {
        cookie.hidden = true;
      }, 300);
    });
  } // Current year in the footer


  document.querySelectorAll('.js-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}) // Yandex.Metrika — loaded only on the production host
;

(function loadMetrika(id) {
  const isLocal = location.protocol === 'file:' || /^(localhost|127\.|0\.0\.0\.0|\[::1\]|192\.168\.|10\.)/.test(location.hostname);
  if (isLocal) return;

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };

  window.ym.l = Date.now();
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.appendChild(script);
  window.ym(id, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true
  });
})(62695768);