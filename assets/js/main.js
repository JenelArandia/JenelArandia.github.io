/* Portfolio interactivity: partial bootstrap, navigation, project filtering, card details, and email copy. */

(() => {
  'use strict';

  const showLoadError = (message) => {
    const errorEl = document.getElementById('app-error');
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = false;
  };

  const initProjectFilter = () => {
    const filterButtons = document.querySelectorAll('.filter-pill');
    const projectCards = document.querySelectorAll('.project-card');
    const statusEl = document.getElementById('filter-status');
    if (!filterButtons.length || !projectCards.length) return;

    const applyFilter = (category) => {
      const visibleCards = [];

      projectCards.forEach((card) => {
        const isMatch = category === 'all' || card.dataset.category === category;
        card.hidden = !isMatch;
        if (isMatch) visibleCards.push(card);
      });

      if (window.PORTFOLIO_MOTION?.animateFilterReveal) {
        window.PORTFOLIO_MOTION.animateFilterReveal(visibleCards);
      }

      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCards.length} of ${projectCards.length} projects`;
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

  const initProjectCards = () => {
    const cards = Array.from(document.querySelectorAll('.project-card'));
    if (!cards.length) return;

    const setCardOpen = (card, isOpen) => {
      card.classList.toggle('is-open', isOpen);
      const sheet = card.querySelector('.project-sheet');
      if (sheet) {
        if (!isOpen && document.activeElement && sheet.contains(document.activeElement)) {
          document.activeElement.blur();
        }
        sheet.inert = !isOpen;
      }
      card.querySelectorAll('[data-card-toggle]').forEach((btn) => {
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    };

    const closeAll = (exceptCard = null) => {
      cards.forEach((card) => {
        if (card !== exceptCard && card.classList.contains('is-open')) {
          setCardOpen(card, false);
        }
      });
    };

    cards.forEach((card) => {
      card.querySelectorAll('[data-card-toggle]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const nextOpen = !card.classList.contains('is-open');
          closeAll(card);
          setCardOpen(card, nextOpen);
        });
      });

      const closeBtn = card.querySelector('[data-card-close]');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          setCardOpen(card, false);
          card.querySelector('.project-media-trigger')?.focus();
        });
      }
    });

    document.addEventListener('click', (event) => {
      const jumper = event.target.closest('[data-project-jump]');
      if (!jumper) return;

      const projectId = jumper.dataset.projectJump || '';
      const targetCard = cards.find((card) => card.dataset.projectId === projectId);
      if (!targetCard) return;

      const allFilterBtn = document.querySelector('.filter-pill[data-filter="all"]');
      if (allFilterBtn && !allFilterBtn.classList.contains('is-active')) {
        allFilterBtn.click();
      }

      closeAll(targetCard);
      setCardOpen(targetCard, true);
      targetCard.classList.add('is-highlight-pulse');
      window.setTimeout(() => targetCard.classList.remove('is-highlight-pulse'), 1100);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeAll();
    });
  };

  const TOKEN_REGEX =
    /('(?:\\.|[^'])*'|"(?:\\.|[^"])*"|`(?:\\.|[^`])*`|\$[A-Za-z_]\w*|--[a-z-]+|\b(?:if|try|catch|const|await|throw|new|echo|exit|var|SELECT|FROM|WHERE|AND|ORDER|BY|DESC|ASC|LIMIT|JOIN|ON)\b|\b[a-z_]\w*(?=\s*\()|\b\d+(?:px|rem|%)?\b|#[0-9a-fA-F]{3,6}\b)/g;

  const classifyToken = (token) => {
    if (token.startsWith("'") || token.startsWith('"') || token.startsWith('`')) return 'tok-str';
    if (token.startsWith('$') || token.startsWith('--')) return 'tok-var';
    if (/^(?:if|try|catch|const|await|throw|new|echo|exit|var|SELECT|FROM|WHERE|AND|ORDER|BY|DESC|ASC|LIMIT|JOIN|ON)$/.test(token)) return 'tok-kw';
    if (token.startsWith('#') || /^\d/.test(token)) return 'tok-num';
    return 'tok-fn';
  };

  const renderHighlightedCode = (codeEl, source) => {
    codeEl.textContent = '';
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;

    for (const match of source.matchAll(TOKEN_REGEX)) {
      const start = match.index || 0;
      if (start > lastIndex) {
        fragment.appendChild(document.createTextNode(source.slice(lastIndex, start)));
      }
      const span = document.createElement('span');
      span.className = classifyToken(match[0]);
      span.textContent = match[0];
      fragment.appendChild(span);
      lastIndex = start + match[0].length;
    }

    if (lastIndex < source.length) {
      fragment.appendChild(document.createTextNode(source.slice(lastIndex)));
    }
    codeEl.appendChild(fragment);
  };

  const initAuditTabs = (samples) => {
    const tabs = Array.from(document.querySelectorAll('.audit-tab[data-audit-key]'));
    const gridEl = document.querySelector('.audit-grid');
    const draftEl = document.getElementById('audit-draft-code');
    const reviewedEl = document.getElementById('audit-reviewed-code');
    const takeawayEl = document.getElementById('audit-takeaway');
    if (!tabs.length || !Array.isArray(samples) || !samples.length) return;

    const sampleByKey = new Map(samples.map((sample) => [sample.key, sample]));
    let isFirstRender = true;

    const selectSample = (key) => {
      const sample = sampleByKey.get(key) || samples[0];
      if (!sample) return;

      tabs.forEach((tab) => {
        const isCurrent = tab.dataset.auditKey === sample.key;
        tab.classList.toggle('is-active', isCurrent);
        tab.setAttribute('aria-selected', String(isCurrent));
      });

      const applyContent = () => {
        if (draftEl) renderHighlightedCode(draftEl, sample.draft);
        if (reviewedEl) renderHighlightedCode(reviewedEl, sample.reviewed);
        if (takeawayEl) takeawayEl.textContent = sample.takeaway;
      };

      if (isFirstRender || !gridEl) {
        isFirstRender = false;
        applyContent();
        return;
      }

      gridEl.classList.add('is-switching');
      window.setTimeout(() => {
        applyContent();
        gridEl.classList.remove('is-switching');
      }, 120);
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectSample(tab.dataset.auditKey || ''));
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const step = event.key === 'ArrowRight' ? 1 : -1;
        const nextTab = tabs[(index + step + tabs.length) % tabs.length];
        nextTab.focus();
        selectSample(nextTab.dataset.auditKey || '');
      });
    });

    selectSample(samples[0].key);
  };

  const initCertLightbox = (certifications) => {
    const dialog = document.getElementById('cert-lightbox');
    const closeBtn = document.getElementById('cert-lightbox-close');
    const titleEl = document.getElementById('cert-lightbox-title');
    const issuerEl = document.getElementById('cert-lightbox-issuer');
    const imgEl = document.getElementById('cert-lightbox-img');
    const metaEl = document.getElementById('cert-lightbox-meta');
    if (!dialog || !Array.isArray(certifications) || !certifications.length) return;

    const certById = new Map(certifications.map((cert) => [cert.id, cert]));
    let lastTrigger = null;

    const closeLightbox = () => {
      if (dialog.open) dialog.close();
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    };

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('.cert-media-trigger[data-cert-id]');
      if (!trigger) return;

      const cert = certById.get(trigger.dataset.certId || '');
      if (!cert) return;

      lastTrigger = trigger;
      if (titleEl) titleEl.textContent = cert.title || '';
      if (issuerEl) issuerEl.textContent = cert.issuer || '';
      if (imgEl) {
        imgEl.setAttribute('width', String(cert.imageWidth || 1200));
        imgEl.setAttribute('height', String(cert.imageHeight || 813));
        imgEl.alt = cert.imageAlt || cert.title || '';
        imgEl.src = cert.imageSrc || '';
      }
      if (metaEl) {
        metaEl.textContent = cert.credentialId
          ? `Completed ${cert.period} \u00B7 ID: ${cert.credentialId}`
          : `Completed ${cert.period}`;
      }

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeLightbox();
    });

    dialog.addEventListener('close', () => {
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    });
  };

  const initCopyEmail = () => {
    const copyBtn = document.getElementById('copy-email-btn');
    const feedbackEl = document.getElementById('copy-feedback');
    if (!copyBtn || !feedbackEl) return;

    const iconEl = copyBtn.querySelector('i');
    let resetTimer = 0;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      if (!email) return;

      try {
        if (!navigator.clipboard) {
          throw new Error('Clipboard unavailable');
        }
        await navigator.clipboard.writeText(email);
        feedbackEl.textContent = 'Email copied to clipboard.';
        copyBtn.classList.add('is-copied');
        if (iconEl) iconEl.className = 'fa-solid fa-check';

        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (iconEl) iconEl.className = 'fa-regular fa-copy';
          feedbackEl.textContent = '';
        }, 2200);
      } catch (_error) {
        feedbackEl.textContent = `Email address: ${email}`;
      }
    });
  };

  const initLocalClock = (timezone) => {
    const clockEl = document.getElementById('contact-local-time');
    if (!clockEl) return;

    const zone = timezone || 'Asia/Manila';
    const formatter = new Intl.DateTimeFormat('en-PH', {
      timeZone: zone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const renderTime = () => {
      try {
        clockEl.textContent = `${formatter.format(new Date())} (UTC+8)`;
      } catch (_error) {
        clockEl.textContent = 'Philippine Time (UTC+8)';
      }
    };

    renderTime();
    window.setInterval(renderTime, 30000);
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

    if (typeof window.initPageStage === 'function') {
      window.initPageStage();
    }
    initProjectFilter();
    initProjectCards();
    initAuditTabs(data.auditSamples || []);
    initCertLightbox(data.certifications || []);
    initCopyEmail();
    initLocalClock(data.profile?.timezone);
    initFooterYear();
  };

  document.addEventListener('DOMContentLoaded', () => {
    void bootstrap();
  });
})();
