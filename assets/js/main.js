/* Portfolio interactivity: partial bootstrap, navigation, project filtering, card details, and email copy. */

(() => {
  'use strict';

  const showLoadError = (message) => {
    const errorEl = document.getElementById('app-error');
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = false;
  };

  const initProjectFilter = (onFilterChange = null) => {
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

      if (typeof onFilterChange === 'function') {
        onFilterChange(visibleCards);
      }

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

  const initWorkCarousel = () => {
    const grid = document.getElementById('project-grid');
    const viewport = grid ? grid.closest('.project-viewport') : null;
    const nav = document.getElementById('work-carousel-nav');
    const dotsEl = document.getElementById('work-carousel-dots');
    const prevBtn = document.getElementById('work-prev-btn');
    const nextBtn = document.getElementById('work-next-btn');
    const workSection = document.getElementById('work');
    const workView = workSection ? workSection.closest('.page-view') : null;
    if (!grid || !nav || !prevBtn || !nextBtn) {
      return { sync: () => {}, bringToFront: () => {} };
    }

    const DESKTOP_QUERY = '(min-width: 901px)';
    const GLIDE_SPEED_PX_SEC = 42;
    const INTERACTION_PAUSE_MS = 450;
    const HOVER_IDLE_RESUME_MS = 900;
    const STEP_ANIM_MS = 460;
    const SLIDE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const originalCards = Array.from(grid.querySelectorAll('.project-card'));

    let rafId = 0;
    let lastFrameAt = 0;
    let offset = 0;
    let velocity = 0;
    let pausedUntil = 0;
    let lastHoverMoveAt = 0;
    let isPointerInside = false;
    let isManualAnimating = false;
    let safetyTimer = 0;
    let dotsBuiltFor = 0;

    const getVisibleCards = () =>
      Array.from(grid.querySelectorAll('.project-card:not([hidden])'));

    const isDesktop = () =>
      typeof window.matchMedia === 'function' && window.matchMedia(DESKTOP_QUERY).matches;

    const getReducedMotion = () =>
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canLoop = () => isDesktop() && getVisibleCards().length > 3;

    const getStepWidth = () => {
      const first = getVisibleCards()[0];
      const gap = parseFloat(window.getComputedStyle(grid).gap || '24') || 24;
      return first ? first.getBoundingClientRect().width + gap : 360;
    };

    const getActiveIndex = () => {
      const visible = getVisibleCards();
      const firstVisible = visible[0];
      const idx = originalCards.indexOf(firstVisible);
      return idx >= 0 ? idx : 0;
    };

    const syncActiveDot = () => {
      if (!dotsEl) return;
      const activeIdx = getActiveIndex();
      dotsEl.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
        const isActive = idx === activeIdx;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });
    };

    const resetTransform = () => {
      window.clearTimeout(safetyTimer);
      safetyTimer = 0;
      isManualAnimating = false;
      offset = 0;
      velocity = 0;
      grid.style.transition = 'none';
      grid.style.transform = '';
    };

    const restoreOriginalOrder = () => {
      resetTransform();
      originalCards.forEach((card) => grid.appendChild(card));
    };

    const pauseBriefly = (ms = INTERACTION_PAUSE_MS) => {
      pausedUntil = Math.max(pausedUntil, Date.now() + ms);
    };

    const rebuildDots = (count) => {
      if (!dotsEl) return;
      dotsEl.textContent = '';
      for (let i = 0; i < count; i += 1) {
        const card = originalCards[i];
        const title = card?.querySelector('h3')?.textContent?.trim() || `Project ${i + 1}`;
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Bring ${title} to front`);
        dot.addEventListener('click', () => {
          bringToFront(card);
          pauseBriefly();
        });
        dotsEl.appendChild(dot);
      }
      dotsBuiltFor = count;
      syncActiveDot();
    };

    const stepManual = (direction) => {
      if (isManualAnimating || !canLoop()) return;
      const visible = getVisibleCards();
      if (visible.length <= 3) return;

      const stepPx = getStepWidth();
      velocity = 0;
      pauseBriefly();

      if (getReducedMotion()) {
        offset = 0;
        if (direction > 0) {
          grid.appendChild(visible[0]);
        } else {
          grid.prepend(visible[visible.length - 1]);
        }
        grid.style.transform = '';
        syncActiveDot();
        return;
      }

      isManualAnimating = true;

      if (direction > 0) {
        const movingCard = visible[0];
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          grid.removeEventListener('transitionend', onEnd);
          window.clearTimeout(safetyTimer);
          safetyTimer = 0;
          grid.style.transition = 'none';
          grid.appendChild(movingCard);
          offset = 0;
          grid.style.transform = 'translate3d(0, 0, 0)';
          void grid.offsetWidth;
          isManualAnimating = false;
          syncActiveDot();
        };
        const onEnd = (event) => {
          if (event.target === grid && event.propertyName === 'transform') finish();
        };
        grid.addEventListener('transitionend', onEnd);
        grid.style.transition = `transform ${STEP_ANIM_MS}ms ${SLIDE_EASE}`;
        grid.style.transform = `translate3d(-${stepPx.toFixed(1)}px, 0, 0)`;
        safetyTimer = window.setTimeout(finish, STEP_ANIM_MS + 100);
        return;
      }

      const movingCard = visible[visible.length - 1];
      const startOffset = offset + stepPx;
      grid.style.transition = 'none';
      grid.prepend(movingCard);
      grid.style.transform = `translate3d(-${startOffset.toFixed(1)}px, 0, 0)`;
      void grid.offsetWidth;

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        grid.removeEventListener('transitionend', onEnd);
        window.clearTimeout(safetyTimer);
        safetyTimer = 0;
        grid.style.transition = 'none';
        offset = 0;
        grid.style.transform = 'translate3d(0, 0, 0)';
        isManualAnimating = false;
        syncActiveDot();
      };
      const onEnd = (event) => {
        if (event.target === grid && event.propertyName === 'transform') finish();
      };
      grid.addEventListener('transitionend', onEnd);
      grid.style.transition = `transform ${STEP_ANIM_MS}ms ${SLIDE_EASE}`;
      grid.style.transform = 'translate3d(0, 0, 0)';
      safetyTimer = window.setTimeout(finish, STEP_ANIM_MS + 100);
    };

    const bringToFront = (targetCard) => {
      if (!targetCard || !canLoop()) return;
      resetTransform();
      const visible = getVisibleCards();
      const idx = visible.indexOf(targetCard);
      if (idx > 0) {
        for (let i = 0; i < idx; i += 1) {
          grid.appendChild(visible[i]);
        }
      }
      syncActiveDot();
      pauseBriefly();
    };

    const shouldGlide = (now) => {
      if (getReducedMotion() || isManualAnimating || !canLoop()) return false;
      if (workView && !workView.classList.contains('is-active')) return false;
      if (grid.querySelector('.project-card.is-open')) return false;
      if (now < pausedUntil) return false;
      if (isPointerInside && now - lastHoverMoveAt < HOVER_IDLE_RESUME_MS) return false;
      return true;
    };

    const tick = (timestamp) => {
      if (!lastFrameAt) lastFrameAt = timestamp;
      const dt = Math.min(0.05, Math.max(0, (timestamp - lastFrameAt) / 1000));
      lastFrameAt = timestamp;

      if (canLoop() && !isManualAnimating) {
        const now = Date.now();
        const targetSpeed = shouldGlide(now) ? GLIDE_SPEED_PX_SEC : 0;
        velocity += (targetSpeed - velocity) * (targetSpeed > velocity ? 0.14 : 0.2);
        if (Math.abs(velocity) < 0.25 && targetSpeed === 0) velocity = 0;

        if (velocity > 0) {
          const stepPx = getStepWidth();
          offset += velocity * dt;
          while (offset >= stepPx && stepPx > 0) {
            const firstVisible = getVisibleCards()[0];
            if (!firstVisible) break;
            offset -= stepPx;
            grid.appendChild(firstVisible);
            syncActiveDot();
          }
          grid.style.transition = 'none';
          grid.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncCarousel = () => {
      const loopActive = canLoop();
      nav.hidden = !loopActive;
      prevBtn.disabled = !loopActive;
      nextBtn.disabled = !loopActive;
      if (viewport) viewport.classList.toggle('is-looping', loopActive);

      if (!loopActive) {
        restoreOriginalOrder();
        return;
      }

      if (dotsBuiltFor !== originalCards.length) {
        rebuildDots(originalCards.length);
      } else {
        syncActiveDot();
      }
    };

    prevBtn.addEventListener('click', () => stepManual(-1));
    nextBtn.addEventListener('click', () => stepManual(1));

    grid.addEventListener(
      'pointerenter',
      () => {
        isPointerInside = true;
        lastHoverMoveAt = Date.now();
      },
      { passive: true }
    );
    grid.addEventListener(
      'pointermove',
      () => {
        isPointerInside = true;
        lastHoverMoveAt = Date.now();
      },
      { passive: true }
    );
    grid.addEventListener(
      'pointerleave',
      () => {
        isPointerInside = false;
        pausedUntil = 0;
      },
      { passive: true }
    );

    window.addEventListener('resize', syncCarousel, { passive: true });
    window.requestAnimationFrame(() => {
      syncCarousel();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    });

    return { sync: syncCarousel, bringToFront };
  };

  const initCardPreviewCarousels = () => {
    const workView = document.getElementById('work')?.closest('.page-view') || null;
    const cards = Array.from(document.querySelectorAll('.project-card')).filter(
      (card) => card.querySelectorAll('.project-media-slide').length > 1
    );
    if (!cards.length) return;

    const INTERVAL_MS = 3200;
    const isReduced = () =>
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    cards.forEach((card) => {
      const slides = Array.from(card.querySelectorAll('.project-media-slide'));
      const dots = Array.from(card.querySelectorAll('.project-slide-dot'));
      let index = 0;

      window.setInterval(() => {
        if (isReduced() || card.hidden || card.classList.contains('is-open')) return;
        if (workView && !workView.classList.contains('is-active')) return;
        if (document.getElementById('cert-lightbox')?.open) return;

        index = (index + 1) % slides.length;
        slides.forEach((img, i) => img.classList.toggle('is-current', i === index));
        dots.forEach((dot, i) => dot.classList.toggle('is-current', i === index));
      }, INTERVAL_MS);
    });
  };

  const initProjectCards = (onProjectJump = null) => {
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

      if (typeof onProjectJump === 'function') {
        onProjectJump(targetCard);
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

  const initCertLightbox = (certifications, projects = []) => {
    const dialog = document.getElementById('cert-lightbox');
    const closeBtn = document.getElementById('cert-lightbox-close');
    const titleEl = document.getElementById('cert-lightbox-title');
    const captionEl = document.getElementById('cert-lightbox-caption');
    const issuerEl = document.getElementById('cert-lightbox-issuer');
    const imgEl = document.getElementById('cert-lightbox-img');
    const metaEl = document.getElementById('cert-lightbox-meta');
    const navEl = document.getElementById('cert-lightbox-nav');
    const prevBtn = document.getElementById('cert-lightbox-prev');
    const nextBtn = document.getElementById('cert-lightbox-next');
    if (!dialog) return;

    const projectById = new Map((projects || []).map((proj) => [proj.id, proj]));
    let lastTrigger = null;
    let activeSlides = [];
    let activeSlideIndex = 0;

    const renderSlide = (index) => {
      if (!activeSlides.length) return;
      activeSlideIndex = ((index % activeSlides.length) + activeSlides.length) % activeSlides.length;
      const slide = activeSlides[activeSlideIndex];

      if (titleEl) titleEl.textContent = slide.title || '';
      if (captionEl) {
        captionEl.textContent = slide.caption || '';
        captionEl.hidden = !slide.caption;
      }
      if (issuerEl) issuerEl.textContent = slide.kicker || '';
      if (imgEl) {
        imgEl.setAttribute('width', String(slide.width || 1200));
        imgEl.setAttribute('height', String(slide.height || 813));
        imgEl.alt = slide.alt || slide.title || '';
        imgEl.src = slide.src || '';
      }
      if (metaEl) metaEl.textContent = slide.meta || '';
      if (navEl) navEl.hidden = activeSlides.length <= 1;
    };

    const openSlides = (slides, startIndex, trigger) => {
      if (!slides.length) return;
      lastTrigger = trigger || null;
      activeSlides = slides;
      renderSlide(startIndex);
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    };

    const closeLightbox = () => {
      if (dialog.open) dialog.close();
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    };

    document.addEventListener('click', (event) => {
      const certTrigger = event.target.closest('.cert-media-trigger[data-cert-id]');
      if (certTrigger) {
        const certList = Array.isArray(certifications) ? certifications : [];
        const clickedId = certTrigger.dataset.certId || '';
        const startIndex = certList.findIndex((item) => item.id === clickedId);
        if (startIndex < 0) return;

        const slides = certList.map((cert, idx) => ({
          kicker: cert.issuer || '',
          title: cert.title || '',
          caption: '',
          src: cert.imageSrc || '',
          width: cert.imageWidth || 1200,
          height: cert.imageHeight || 813,
          alt: cert.imageAlt || cert.title || '',
          meta: cert.credentialId
            ? `${idx + 1} of ${certList.length} \u00B7 Completed ${cert.period} \u00B7 ID: ${cert.credentialId}`
            : `${idx + 1} of ${certList.length} \u00B7 Completed ${cert.period}`,
        }));
        openSlides(slides, startIndex, certTrigger);
        return;
      }

      const galleryTrigger = event.target.closest('.project-gallery-thumb[data-gallery-project]');
      if (!galleryTrigger) return;

      const project = projectById.get(galleryTrigger.dataset.galleryProject || '');
      if (!project || !Array.isArray(project.gallery) || !project.gallery.length) return;

      const startIndex = Number.parseInt(galleryTrigger.dataset.galleryIndex || '0', 10) || 0;
      const slides = project.gallery.map((shot, idx) => ({
        kicker: `${project.title} \u00B7 Feature Preview`,
        title: shot.label || project.title,
        caption: shot.caption || '',
        src: shot.src || '',
        width: shot.width || 1200,
        height: shot.height || 675,
        alt: shot.alt || shot.label || '',
        meta: `Preview ${idx + 1} of ${project.gallery.length}${project.domain ? ` \u00B7 ${project.domain}` : ''}`,
      }));
      openSlides(slides, startIndex, galleryTrigger);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(activeSlideIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(activeSlideIndex + 1));
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    dialog.addEventListener('keydown', (event) => {
      if (activeSlides.length <= 1) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderSlide(activeSlideIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderSlide(activeSlideIndex + 1);
      }
    });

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

  const initThemeToggle = () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const iconEl = toggleBtn ? toggleBtn.querySelector('i') : null;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const STORAGE_KEY = 'portfolio_theme';

    const applyTheme = (mode) => {
      const isLight = mode === 'light';
      if (isLight) {
        document.documentElement.dataset.theme = 'light';
      } else {
        delete document.documentElement.dataset.theme;
      }

      if (themeMeta) {
        themeMeta.setAttribute('content', isLight ? '#ebe4d6' : '#0b0c0e');
      }

      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(isLight));
        toggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
        toggleBtn.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
      }

      if (iconEl) {
        iconEl.classList.toggle('fa-sun', !isLight);
        iconEl.classList.toggle('fa-moon', isLight);
      }
    };

    let saved = 'dark';
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') saved = stored;
    } catch (_error) {
      saved = 'dark';
    }
    applyTheme(saved);

    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (_error) {
        // Ignore storage write errors in restricted browsing modes.
      }
    });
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
    initThemeToggle();
    const workCarousel = initWorkCarousel();
    initProjectFilter(() => workCarousel.sync());
    initProjectCards((card) => workCarousel.bringToFront(card));
    initCardPreviewCarousels();
    initAuditTabs(data.auditSamples || []);
    initCertLightbox(data.certifications || [], data.projects || []);
    initCopyEmail();
    initLocalClock(data.profile?.timezone);
    initFooterYear();
  };

  document.addEventListener('DOMContentLoaded', () => {
    void bootstrap();
  });
})();
