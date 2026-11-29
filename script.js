(function () {
  'use strict';

  const whatsappNumber = '916377094165';
  const intro = document.getElementById('cinematicIntro');
  const skipIntro = document.getElementById('skipIntro');
  const main = document.querySelector('main');
  const header = document.querySelector('.site-header');
  const heroTitle = document.getElementById('hero-title');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let introTimer = null;

  function finishIntro(restoreFocus) {
    if (!intro || !intro.classList.contains('is-active')) return;
    window.clearTimeout(introTimer);
    intro.classList.add('is-leaving');
    document.body.classList.remove('intro-active');
    if (main) main.inert = false;
    if (header) header.inert = false;
    intro.setAttribute('aria-hidden', 'true');
    window.setTimeout(function () {
      intro.classList.remove('is-active', 'is-leaving');
      intro.hidden = true;
      if (restoreFocus && heroTitle) heroTitle.focus({ preventScroll: true });
    }, 460);
  }

  if (intro && !reduceMotion.matches) {
    let seen = false;
    try {
      seen = sessionStorage.getItem('lyb-intro-seen') === '1';
    } catch (error) {
      seen = false;
    }
    if (!seen) {
      intro.hidden = false;
      intro.setAttribute('aria-hidden', 'false');
      intro.classList.add('is-active');
      document.body.classList.add('intro-active');
      if (main) main.inert = true;
      if (header) header.inert = true;
      try {
        sessionStorage.setItem('lyb-intro-seen', '1');
      } catch (error) {
        /* The intro still completes if session storage is unavailable. */
      }
      introTimer = window.setTimeout(function () {
        finishIntro(false);
      }, 1550);
      skipIntro?.addEventListener('click', function () {
        finishIntro(true);
      });
    } else {
      intro.hidden = true;
    }
  } else if (intro) {
    intro.hidden = true;
  }

  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');

  function closeMenu() {
    if (!menuButton || !nav) return;
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }

  menuButton?.addEventListener('click', function () {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav?.classList.toggle('is-open', !isOpen);
  });

  nav?.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.querySelectorAll('.portfolio-video[data-src]').forEach(function (video) {
    const shell = video.closest('.video-shell');
    const launchButton = shell?.querySelector('.video-launch');
    if (!launchButton) return;

    function offerRetry() {
      video.controls = false;
      launchButton.hidden = false;
      launchButton.disabled = false;
      launchButton.setAttribute('aria-label', 'Retry playback for ' + video.getAttribute('aria-label'));
      const label = launchButton.querySelector('.video-launch-label');
      if (label) label.textContent = 'RETRY PLAYBACK';
    }

    launchButton.addEventListener('click', function () {
      launchButton.disabled = true;
      if (!video.getAttribute('src')) {
        video.src = video.dataset.src;
        video.load();
      }
      const playback = video.play();
      if (playback && typeof playback.catch === 'function') {
        playback.catch(offerRetry);
      }
    });

    video.addEventListener('playing', function () {
      video.controls = true;
      launchButton.hidden = true;
      launchButton.disabled = false;
    }, { once: true });
    video.addEventListener('error', function () {
      offerRetry();
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
      if (intro?.classList.contains('is-active')) finishIntro(true);
    }
  });

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const targets = document.querySelectorAll(
      '.section-heading, .statement-copy, .expertise-group, .audience-list, .founder-layout, .comparison-placeholder, .process-list li, .testimonial-layout, .faq-list details'
    );
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    targets.forEach(function (target) {
      target.classList.add('reveal');
      observer.observe(target);
    });
  }

  const form = document.getElementById('enquiryForm');
  const status = document.getElementById('formStatus');
  form?.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const service = String(data.get('service') || '').trim();
    const profile = String(data.get('profile') || '').trim();
    const project = String(data.get('project') || '').trim();

    if (!name || !phone || !service) {
      if (status) status.textContent = 'Please complete your name, WhatsApp number and editing type.';
      return;
    }

    const message = [
      'Hello Lit Your Brand, I would like to discuss a video editing project.',
      '',
      'Name: ' + name,
      'WhatsApp: ' + phone,
      'Editing needed: ' + service,
      'Instagram or YouTube profile: ' + (profile || 'Not provided'),
      'Project description: ' + (project || 'Not provided')
    ].join('\n');

    if (status) status.textContent = 'WhatsApp is opening. Review your enquiry there and press Send.';
    window.open(
      'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message),
      '_blank',
      'noopener,noreferrer'
    );
  });
}());
