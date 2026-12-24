/* Full-screen subpage stage controller: 2px gold hairline, bare scroll cue, wheel/key routing, and mobile sync. */

(() => {
  'use strict';

  const STAGE_QUERY = '(min-width: 901px) and (min-height: 600px)';
  const INTERACTIVE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);
  const WHEEL_THRESHOLD = 14;
  const TRANSITION_COOLDOWN_MS = 950;
  const INTERNAL_EDGE_PAUSE_MS = 280;
  const SCROLL_EDGE_TOLERANCE = 4;

  const isModalOpen = () => Boolean(document.getElementById('case-modal')?.open);

  const isTypingTarget = () => {
    const el = document.activeElement;
    if (!el) return false;
    return INTERACTIVE_TAGS.has(el.tagName) || el.isContentEditable;
  };

  window.initPageStage = () => {
    const views = Array.from(document.querySelectorAll('.page-view[data-view]'));
    if (!views.length) return;

    const stageMedia = window.matchMedia(STAGE_QUERY);
    const indexById = new Map();
    views.forEach((view, index) => {
      const id = view.dataset.view;
      if (id) indexById.set(id, index);
    });

    const progressEl = document.getElementById('stage-progress-fill');
    const cueBtn = document.getElementById('stage-cue');
    const cueTextEl = document.getElementById('stage-cue-text');

    const mobileNavLinks = Array.from(document.querySelectorAll('#site-nav a[href^="#"]'));
    const mobileNavById = new Map();
    mobileNavLinks.forEach((link) => {
      const id = (link.getAttribute('href') || '').slice(1);
      if (id) mobileNavById.set(id, link);
    });

    let activeIndex = 0;
    let lockedUntil = 0;
    let lastInternalScrollAt = 0;

    const syncChrome = (index) => {
      const activeId = views[index].dataset.view || 'top';
      const nextView = views[index + 1];

      if (progressEl) {
        progressEl.style.transform = `scaleX(${(index + 1) / views.length})`;
      }

      if (cueBtn) {
        const isLast = !nextView;
        cueBtn.classList.toggle('is-hidden', isLast);
        cueBtn.tabIndex = isLast ? -1 : 0;
        if (!isLast) {
          const nextLabel = nextView.dataset.label || 'Next';
          const prefix = index === 0 ? 'Scroll' : 'Next';
          const cueLabel = `${prefix} \u00B7 ${nextLabel}`;
          if (cueTextEl) {
            cueTextEl.textContent = cueLabel;
            cueTextEl.dataset.roll = cueLabel;
          }
          cueBtn.setAttribute('aria-label', `Go to ${nextLabel}`);
        }
      }

      const activeMobileLink = activeId === 'top' ? null : mobileNavById.get(activeId) || null;
      mobileNavLinks.forEach((link) => {
        const isCurrent = link === activeMobileLink;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const syncStageInert = () => {
      const isStage = stageMedia.matches;
      views.forEach((view, idx) => {
        const isInactive = isStage && idx !== activeIndex;
        view.inert = isInactive;
        if (isInactive) {
          view.setAttribute('aria-hidden', 'true');
        } else {
          view.removeAttribute('aria-hidden');
        }
      });
    };

    const applyViewClasses = (nextIndex) => {
      views.forEach((view, idx) => {
        view.classList.toggle('is-active', idx === nextIndex);
        view.classList.toggle('is-above', idx < nextIndex);
        view.classList.toggle('is-below', idx > nextIndex);
      });
    };

    const goToPage = (targetIndex, { syncHash = true, resetScroll = true, animate = true } = {}) => {
      const prevIndex = activeIndex;
      const nextIndex = Math.max(0, Math.min(views.length - 1, targetIndex));
      const motion = window.PORTFOLIO_MOTION;

      if (motion?.cancelPortal) motion.cancelPortal();
      activeIndex = nextIndex;

      if (resetScroll) {
        views[nextIndex].scrollTop = 0;
      }

      const canAnimateAdjacent =
        animate &&
        stageMedia.matches &&
        motion?.runPageTransition &&
        Math.abs(nextIndex - prevIndex) === 1;

      if (canAnimateAdjacent) {
        const isForward = nextIndex > prevIndex;
        const started = motion.runPageTransition(views, prevIndex, nextIndex, () => {
          applyViewClasses(activeIndex);
        });
        if (!started || isForward) {
          applyViewClasses(nextIndex);
        }
        if (started && motion.animatePageEntrance) {
          motion.animatePageEntrance(views[nextIndex], isForward ? 180 : 240);
        }
      } else {
        applyViewClasses(nextIndex);
        if (animate && stageMedia.matches && motion?.animatePageEntrance) {
          motion.animatePageEntrance(views[nextIndex], 80);
        }
      }

      syncStageInert();
      syncChrome(nextIndex);

      if (syncHash && window.history?.replaceState) {
        const activeId = views[nextIndex].dataset.view || 'top';
        const nextUrl = activeId === 'top' ? window.location.pathname + window.location.search : `#${activeId}`;
        window.history.replaceState(null, '', nextUrl);
      }
    };

    const stepPage = (direction) => {
      const now = Date.now();
      if (now < lockedUntil) return;

      const targetIndex = activeIndex + direction;
      if (targetIndex < 0 || targetIndex >= views.length) return;

      lockedUntil = now + TRANSITION_COOLDOWN_MS;
      goToPage(targetIndex);
    };

    const canLeaveViewEdge = (view, direction) => {
      const hasOverflow = view.scrollHeight > view.clientHeight + SCROLL_EDGE_TOLERANCE;
      if (!hasOverflow) return true;
      if (direction > 0) {
        return view.scrollTop + view.clientHeight >= view.scrollHeight - SCROLL_EDGE_TOLERANCE;
      }
      return view.scrollTop <= SCROLL_EDGE_TOLERANCE;
    };

    if (cueBtn) {
      cueBtn.addEventListener('click', () => {
        if (activeIndex < views.length - 1) goToPage(activeIndex + 1);
      });
    }

    window.addEventListener(
      'wheel',
      (event) => {
        if (!stageMedia.matches || isModalOpen()) return;
        if (Math.abs(event.deltaY) < WHEEL_THRESHOLD) return;

        const direction = event.deltaY > 0 ? 1 : -1;
        const currentView = views[activeIndex];
        if (!canLeaveViewEdge(currentView, direction)) {
          lastInternalScrollAt = Date.now();
          return;
        }

        event.preventDefault();
        if (Date.now() - lastInternalScrollAt < INTERNAL_EDGE_PAUSE_MS) return;
        stepPage(direction);
      },
      { passive: false }
    );

    document.addEventListener('keydown', (event) => {
      if (!stageMedia.matches || isModalOpen() || isTypingTarget()) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

      if (event.key === 'Home') {
        event.preventDefault();
        goToPage(0);
        return;
      }
      if (event.key === 'End') {
        event.preventDefault();
        goToPage(views.length - 1);
        return;
      }

      const isNext = event.key === 'ArrowDown' || event.key === 'PageDown';
      const isPrev = event.key === 'ArrowUp' || event.key === 'PageUp';
      if (!isNext && !isPrev) return;

      const direction = isNext ? 1 : -1;
      if (!canLeaveViewEdge(views[activeIndex], direction)) return;

      event.preventDefault();
      stepPage(direction);
    });

    document.addEventListener('click', (event) => {
      if (!stageMedia.matches) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const targetId = (link.getAttribute('href') || '').slice(1);
      if (!indexById.has(targetId)) return;

      event.preventDefault();
      goToPage(indexById.get(targetId));
    });

    window.addEventListener('hashchange', () => {
      if (!stageMedia.matches) return;
      const targetId = window.location.hash.slice(1) || 'top';
      if (indexById.has(targetId)) {
        goToPage(indexById.get(targetId), { syncHash: false });
      }
    });

    stageMedia.addEventListener('change', syncStageInert);

    const initialId = window.location.hash.slice(1);
    const startIndex = indexById.has(initialId) ? indexById.get(initialId) : 0;
    goToPage(startIndex, { syncHash: false, resetScroll: false, animate: false });

    if (stageMedia.matches && window.PORTFOLIO_MOTION?.animatePageEntrance) {
      window.PORTFOLIO_MOTION.animatePageEntrance(views[startIndex], 40);
    }

    if (window.PORTFOLIO_MOTION?.initTactileEffects) {
      window.PORTFOLIO_MOTION.initTactileEffects();
    }

    if (typeof IntersectionObserver !== 'undefined') {
      const mobileSections = ['top', ...mobileNavById.keys()]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      const observer = new IntersectionObserver(
        (entries) => {
          if (stageMedia.matches) return;
          const visible = entries.find((entry) => entry.isIntersecting);
          if (!visible) return;
          const idx = indexById.get(visible.target.id);
          if (typeof idx === 'number') syncChrome(idx);
        },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
      );

      mobileSections.forEach((section) => observer.observe(section));
    }
  };
})();
