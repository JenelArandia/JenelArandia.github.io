/* Portfolio interactivity: partial bootstrap, navigation, project filtering, modal, and email copy. */

(() => {
  'use strict';

  const buildStudyMap = (projects) => {
    const map = {};
    (projects || []).forEach((project) => {
      map[project.id] = {
        category: project.modalCategory,
        title: project.modalTitle,
        stack: project.domain,
        url: project.url,
        imageSrc: project.imageSrc,
        imageAlt: project.imageAlt,
        problem: project.problem,
        solution: project.solution,
        ai: project.ai,
      };
    });
    return map;
  };

  const showLoadError = (message) => {
    const errorEl = document.getElementById('app-error');
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = false;
  };

  const scrollToHashIfPresent = () => {
    const { hash } = window.location;
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
  };

  const initNavigation = () => {
    const toggleBtn = document.getElementById('nav-toggle');
    const nav = document.getElementById('site-nav');
    if (!toggleBtn || !nav) return;

    const closeNav = () => {
      nav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
  };

  const initProjectFilter = () => {
    const filterButtons = document.querySelectorAll('.filter-pill');
    const projectCards = document.querySelectorAll('.project-card');
    const statusEl = document.getElementById('filter-status');
    if (!filterButtons.length || !projectCards.length) return;

    const applyFilter = (category) => {
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const isMatch = category === 'all' || card.dataset.category === category;
        card.hidden = !isMatch;
        if (isMatch) visibleCount += 1;
      });

      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.dataset.filter || 'all';
        filterButtons.forEach((pill) => {
          const isCurrent = pill === button;
          pill.classList.toggle('is-active', isCurrent);
          pill.setAttribute('aria-pressed', String(isCurrent));
        });
        applyFilter(selected);
      });
    });
  };

  const initCaseModal = (caseStudies) => {
    const dialog = document.getElementById('case-modal');
    const closeBtn = document.getElementById('modal-close');
    const doneBtn = document.getElementById('modal-done');
    const triggers = document.querySelectorAll('[data-case-study]');
    if (!dialog || !triggers.length) return;

    const fields = {
      category: document.getElementById('modal-category'),
      title: document.getElementById('modal-title'),
      image: document.getElementById('modal-image'),
      problem: document.getElementById('modal-problem'),
      solution: document.getElementById('modal-solution'),
      ai: document.getElementById('modal-ai'),
      stack: document.getElementById('modal-stack'),
      liveLink: document.getElementById('modal-live-link'),
    };

    const openStudy = (studyKey) => {
      const study = caseStudies[studyKey];
      if (!study) return;

      if (fields.category) fields.category.textContent = study.category;
      if (fields.title) fields.title.textContent = study.title;
      if (fields.image) {
        fields.image.src = study.imageSrc || '';
        fields.image.alt = study.imageAlt || `${study.title} preview`;
      }
      if (fields.problem) fields.problem.textContent = study.problem;
      if (fields.solution) fields.solution.textContent = study.solution;
      if (fields.ai) fields.ai.textContent = study.ai;
      if (fields.stack) fields.stack.textContent = study.stack;
      if (fields.liveLink) fields.liveLink.setAttribute('href', study.url);

      dialog.showModal();
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openStudy(trigger.dataset.caseStudy || '');
      });
    });

    const closeDialog = () => {
      if (dialog.open) dialog.close();
    };

    if (closeBtn) closeBtn.addEventListener('click', closeDialog);
    if (doneBtn) doneBtn.addEventListener('click', closeDialog);

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
  };

  const initCopyEmail = () => {
    const copyBtn = document.getElementById('copy-email-btn');
    const feedbackEl = document.getElementById('copy-feedback');
    if (!copyBtn || !feedbackEl) return;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      if (!email) return;

      try {
        if (!navigator.clipboard) {
          throw new Error('Clipboard unavailable');
        }
        await navigator.clipboard.writeText(email);
        feedbackEl.textContent = `Copied ${email} to clipboard.`;
      } catch (_error) {
        feedbackEl.textContent = `Email address: ${email}`;
      }
    });
  };

  const initScrollSpy = () => {
    if (typeof IntersectionObserver === 'undefined') return;
    const navLinks = Array.from(document.querySelectorAll('#site-nav a[href^="#"]'));
    if (!navLinks.length) return;

    const linkById = new Map();
    navLinks.forEach((link) => {
      const id = (link.getAttribute('href') || '').slice(1);
      if (id) linkById.set(id, link);
    });

    const setActive = (activeId) => {
      navLinks.forEach((link) => {
        const isCurrent = link === linkById.get(activeId);
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const sections = ['top', ...linkById.keys()]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) return;
        setActive(visible.target.id === 'top' ? '' : visible.target.id);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  };

  const initFooterYear = () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  };

  const bootstrap = async () => {
    try {
      if (typeof window.loadHtmlSections === 'function') {
        await window.loadHtmlSections();
      }
    } catch (_error) {
      showLoadError(
        'Sections could not load. Preview this site over http://localhost (XAMPP / Live Server) or GitHub Pages instead of opening index.html directly.'
      );
      return;
    }

    const data = window.PORTFOLIO_DATA || {};
    if (typeof window.renderPortfolioSections === 'function') {
      window.renderPortfolioSections(data);
    }

    initNavigation();
    initScrollSpy();
    initProjectFilter();
    initCaseModal(buildStudyMap(data.projects));
    initCopyEmail();
    initFooterYear();
    scrollToHashIfPresent();
  };

  document.addEventListener('DOMContentLoaded', () => {
    void bootstrap();
  });
})();
