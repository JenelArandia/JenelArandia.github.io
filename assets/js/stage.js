/* Universal full-screen subpage stage controller: 2px gold hairline, cue, wheel/key/touch routing. */

(() => {
  'use strict';

  const TOUCH_QUERY = '(hover: none)';
  const COMPACT_GPU_QUERY = '(hover: none), (max-width: 900px), (max-height: 500px)';
  const INTERACTIVE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);
  const WHEEL_THRESHOLD = 14;
  const SWIPE_THRESHOLD = 40;
  const PULL_REFRESH_THRESHOLD = 78;
  const SWIPE_MAX_DURATION_MS = 700;
  const FORWARD_COOLDOWN_MS = 950;
  const BACKWARD_COOLDOWN_MS = 650;
  const COMPACT_COOLDOWN_MS = 460;
  const INTERNAL_EDGE_PAUSE_MS = 280;
  const SCROLL_EDGE_TOLERANCE = 4;

  const matchesQuery = (query) =>
    typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : false;

  const isLightboxOpen = () => Boolean(document.getElementById('cert-lightbox')?.open);

  const isTypingTarget = () => {
    const el = document.activeElement;
    if (!el) return false;
    return INTERACTIVE_TAGS.has(el.tagName) || el.isContentEditable;
  };

  const isInsideInnerScroller = (target) => {
    if (!target || typeof target.closest !== 'function') return false;
    return Boolean(target.closest('.project-sheet, .audit-code'));
  };

  window.initPageStage = () => {
    const views = Array.from(document.querySelectorAll('.page-view[data-view]'));
    if (!views.length) return;

    const touchMedia = typeof window.matchMedia === 'function' ? window.matchMedia(TOUCH_QUERY) : null;
    const indexById = new Map();
    views.forEach((view, index) => {
      const id = view.dataset.view;
      if (id) indexById.set(id, index);
    });

    const progressEl = document.getElementById('stage-progress-fill');
    const pullRefreshEl = document.getElementById('pull-refresh');
    const pullRefreshIcon = pullRefreshEl ? pullRefreshEl.querySelector('i') : null;
    const cueBtn = document.getElementById('stage-cue');
    const cueTextEl = document.getElementById('stage-cue-text');

    let activeIndex = 0;
    let lockedUntil = 0;
    let lastInternalScrollAt = 0;

    const syncChrome = (index, progressTiming = null) => {
      const nextView = views[index + 1];

      if (progressEl) {
        const reduced = matchesQuery('(prefers-reduced-motion: reduce)');
        if (reduced || !progressTiming) {
          progressEl.style.transition = 'none';
        } else {
          progressEl.style.transition = `transform ${progressTiming.duration}ms ${progressTiming.easing}`;
        }
        progressEl.style.transform = `scaleX(${(index + 1) / views.length})`;
      }

      if (cueBtn) {
        const isLast = !nextView;
        cueBtn.classList.toggle('is-hidden', isLast);
        cueBtn.tabIndex = isLast ? -1 : 0;
        if (!isLast) {
          const nextLabel = nextView.dataset.label || 'Next';
          const firstPrefix = touchMedia?.matches ? 'Swipe' : 'Scroll';
          const prefix = index === 0 ? firstPrefix : 'Next';
          const cueLabel = `${prefix} \u00B7 ${nextLabel}`;
          if (cueTextEl) {
            cueTextEl.textContent = cueLabel;
            cueTextEl.dataset.roll = cueLabel;
          }
          cueBtn.setAttribute('aria-label', `Go to ${nextLabel}`);
        }
      }
    };

    const syncStageInert = () => {
      const focused = document.activeElement;
      views.forEach((view, idx) => {
        const isInactive = idx !== activeIndex;
        if (isInactive && focused && view.contains(focused) && typeof focused.blur === 'function') {
          focused.blur();
        }
        view.inert = isInactive;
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
        motion?.runPageTransition &&
        Math.abs(nextIndex - prevIndex) === 1;

      let progressTiming = null;

      if (canAnimateAdjacent) {
        const isForward = nextIndex > prevIndex;
        const isCompact = matchesQuery(COMPACT_GPU_QUERY);
        const isPortraitPortal = Math.min(prevIndex, nextIndex) === 0;
        progressTiming = isCompact
          ? isPortraitPortal
            ? { duration: isForward ? 520 : 440, easing: isForward ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'cubic-bezier(0.42, 0, 0.2, 1)' }
            : { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          : isForward
            ? { duration: 1020, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            : { duration: 620, easing: 'cubic-bezier(0.42, 0, 0.2, 1)' };
        const started = motion.runPageTransition(views, prevIndex, nextIndex, () => {
          applyViewClasses(activeIndex);
        });
        const keepOutgoingOnTop = !isForward && (!isCompact || isPortraitPortal);
        if (!started || !keepOutgoingOnTop) {
          applyViewClasses(nextIndex);
        }
        if (started && motion.animatePageEntrance) {
          motion.animatePageEntrance(views[nextIndex], isCompact ? 80 : isForward ? 180 : 120);
        }
      } else {
        applyViewClasses(nextIndex);
        if (animate && nextIndex !== prevIndex) {
          progressTiming = { duration: 720, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };
        }
        if (animate && motion?.animatePageEntrance) {
          motion.animatePageEntrance(views[nextIndex], 80);
        }
      }

      syncStageInert();
      syncChrome(nextIndex, progressTiming);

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

      const isCompact = matchesQuery(COMPACT_GPU_QUERY);
      const cooldown = isCompact
        ? COMPACT_COOLDOWN_MS
        : direction > 0
          ? FORWARD_COOLDOWN_MS
          : BACKWARD_COOLDOWN_MS;
      lockedUntil = now + cooldown;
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
      cueBtn.addEventListener('click', (event) => {
        if (activeIndex >= views.length - 1) return;
        const motion = window.PORTFOLIO_MOTION;
        if (motion?.setLastPointer && event.clientX && event.clientY) {
          motion.setLastPointer(event.clientX, event.clientY);
        }
        goToPage(activeIndex + 1);
      });
    }

    window.addEventListener(
      'wheel',
      (event) => {
        if (isLightboxOpen() || isInsideInnerScroller(event.target)) return;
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

    let touchGesture = null;

    const resetPullRefresh = () => {
      if (!pullRefreshEl) return;
      pullRefreshEl.classList.remove('is-pulling', 'is-ready');
      pullRefreshEl.style.opacity = '';
      pullRefreshEl.style.transform = '';
      if (pullRefreshIcon) pullRefreshIcon.style.transform = '';
    };

    const updatePullRefresh = (dy) => {
      if (!pullRefreshEl) return;
      const pull = Math.max(0, Math.min(110, dy * 0.65));
      const progress = Math.min(1, dy / PULL_REFRESH_THRESHOLD);
      pullRefreshEl.classList.add('is-pulling');
      pullRefreshEl.classList.toggle('is-ready', dy >= PULL_REFRESH_THRESHOLD);
      pullRefreshEl.style.opacity = String(Math.min(1, progress * 1.15));
      pullRefreshEl.style.transform = `translate3d(0, ${Math.round(pull - 20)}px, 0)`;
      if (pullRefreshIcon) {
        pullRefreshIcon.style.transform = `rotate(${Math.round(progress * 270)}deg)`;
      }
    };

    const tryCompleteTouchSwipe = (clientX, clientY, gesture) => {
      if (!gesture || gesture.triggered) return false;
      const dx = clientX - gesture.startX;
      const dy = clientY - gesture.startY;
      const elapsed = Date.now() - gesture.startTime;

      if (elapsed > SWIPE_MAX_DURATION_MS) return false;
      if (Math.abs(dy) < SWIPE_THRESHOLD) return false;
      if (Math.abs(dy) <= Math.abs(dx) * 1.35) return false;

      const direction = dy < 0 ? 1 : -1;
      const startedAtEdge = direction > 0 ? gesture.wasAtBottom : gesture.wasAtTop;
      const currentView = views[activeIndex];
      if (!startedAtEdge || !canLeaveViewEdge(currentView, direction)) return false;

      gesture.triggered = true;
      const motion = window.PORTFOLIO_MOTION;
      if (motion?.setLastPointer) {
        motion.setLastPointer(clientX, clientY);
      }
      stepPage(direction);
      return true;
    };

    window.addEventListener(
      'touchstart',
      (event) => {
        if (isLightboxOpen() || event.touches.length !== 1 || isInsideInnerScroller(event.target)) {
          touchGesture = null;
          return;
        }
        const touch = event.touches[0];
        const currentView = views[activeIndex];
        touchGesture = {
          startX: touch.clientX,
          startY: touch.clientY,
          lastX: touch.clientX,
          lastY: touch.clientY,
          startTime: Date.now(),
          wasAtTop: canLeaveViewEdge(currentView, -1),
          wasAtBottom: canLeaveViewEdge(currentView, 1),
          pullingRefresh: false,
          triggered: false,
        };
      },
      { passive: true }
    );

    window.addEventListener(
      'touchmove',
      (event) => {
        if (!touchGesture || touchGesture.triggered || event.touches.length !== 1) return;
        const touch = event.touches[0];
        touchGesture.lastX = touch.clientX;
        touchGesture.lastY = touch.clientY;

        const dx = touch.clientX - touchGesture.startX;
        const dy = touch.clientY - touchGesture.startY;

        /* Pull-to-refresh on Page 1 top edge (works on both iOS & Android without unlocking body). */
        if (activeIndex === 0 && touchGesture.wasAtTop && dy > 14 && dy > Math.abs(dx) * 1.35) {
          touchGesture.pullingRefresh = true;
          updatePullRefresh(dy);
          return;
        }

        if (touchGesture.pullingRefresh) {
          touchGesture.pullingRefresh = false;
          resetPullRefresh();
        }

        tryCompleteTouchSwipe(touch.clientX, touch.clientY, touchGesture);
      },
      { passive: true }
    );

    window.addEventListener(
      'touchend',
      (event) => {
        if (!touchGesture) return;
        const gesture = touchGesture;
        touchGesture = null;

        if (gesture.pullingRefresh) {
          const endY = event.changedTouches.length ? event.changedTouches[0].clientY : gesture.lastY;
          const dy = endY - gesture.startY;
          if (dy >= PULL_REFRESH_THRESHOLD && pullRefreshEl) {
            pullRefreshEl.classList.remove('is-pulling');
            pullRefreshEl.classList.add('is-refreshing');
            pullRefreshEl.style.opacity = '1';
            pullRefreshEl.style.transform = 'translate3d(0, 26px, 0)';
            if (pullRefreshIcon) pullRefreshIcon.style.transform = '';
            window.setTimeout(() => window.location.reload(), 180);
          } else {
            resetPullRefresh();
          }
          return;
        }

        if (gesture.triggered || !event.changedTouches.length) return;
        const touch = event.changedTouches[0];
        tryCompleteTouchSwipe(touch.clientX, touch.clientY, gesture);
      },
      { passive: true }
    );

    window.addEventListener(
      'touchcancel',
      () => {
        if (!touchGesture) return;
        const gesture = touchGesture;
        touchGesture = null;
        if (gesture.pullingRefresh) {
          resetPullRefresh();
          return;
        }
        if (!gesture.triggered) {
          tryCompleteTouchSwipe(gesture.lastX, gesture.lastY, gesture);
        }
      },
      { passive: true }
    );

    document.addEventListener('keydown', (event) => {
      if (isLightboxOpen() || isTypingTarget()) return;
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
      const currentView = views[activeIndex];
      event.preventDefault();

      if (!canLeaveViewEdge(currentView, direction)) {
        const stepPx =
          event.key === 'PageDown' || event.key === 'PageUp'
            ? Math.round(currentView.clientHeight * 0.85)
            : 140;
        const reduced = matchesQuery('(prefers-reduced-motion: reduce)');
        const delta = direction * stepPx;
        try {
          currentView.scrollBy({ top: delta, behavior: reduced ? 'auto' : 'smooth' });
        } catch (_error) {
          currentView.scrollTop += delta;
        }
        return;
      }

      stepPage(direction);
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const targetId = (link.getAttribute('href') || '').slice(1);
      if (!indexById.has(targetId)) return;

      event.preventDefault();
      goToPage(indexById.get(targetId));
    });

    window.addEventListener('hashchange', () => {
      const targetId = window.location.hash.slice(1) || 'top';
      if (indexById.has(targetId)) {
        goToPage(indexById.get(targetId), { syncHash: false });
      }
    });

    if (touchMedia && typeof touchMedia.addEventListener === 'function') {
      touchMedia.addEventListener('change', () => syncChrome(activeIndex));
    }

    const initialId = window.location.hash.slice(1);
    const startIndex = indexById.has(initialId) ? indexById.get(initialId) : 0;
    goToPage(startIndex, { syncHash: false, resetScroll: false, animate: false });

    if (window.PORTFOLIO_MOTION?.animatePageEntrance) {
      window.PORTFOLIO_MOTION.animatePageEntrance(views[startIndex], 40);
    }

    if (window.PORTFOLIO_MOTION?.initTactileEffects) {
      window.PORTFOLIO_MOTION.initTactileEffects();
    }
  };
})();
