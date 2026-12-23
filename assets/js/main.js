/* Portfolio interactivity: mobile navigation, project filtering, case-study modal, and email copy. */

(() => {
  'use strict';

  const loadCaseStudies = () => {
    const dataEl = document.getElementById('portfolio-studies');
    if (!dataEl) return {};

    try {
      const parsed = JSON.parse(dataEl.textContent || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_error) {
      return {};
    }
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

  const initFooterYear = () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  };

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initProjectFilter();
    initCaseModal(loadCaseStudies());
    initCopyEmail();
    initFooterYear();
  });
})();
