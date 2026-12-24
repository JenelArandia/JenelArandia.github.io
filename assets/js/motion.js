/* Futuristic optical portal choreography across all pages, full-page cursor light, portrait tilt, filter glide, and magnetic CTAs. */

(() => {
  'use strict';

  const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
  const COMPACT_GPU_QUERY = '(hover: none), (max-width: 900px), (max-height: 500px)';
  const EASE_OUT_EXPO = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const EASE_PORTAL_CLOSE = 'cubic-bezier(0.42, 0, 0.2, 1)';

  let activeAnims = [];
  let activeEntranceAnims = [];
  let activeCleanup = null;
  let activeSafetyTimer = 0;
  let lastPointer = null;

  const matchesQuery = (query) =>
    typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : false;
  const prefersReducedMotion = () => matchesQuery(REDUCED_MOTION_QUERY);
  const useGpuOnlyTransitions = () => matchesQuery(COMPACT_GPU_QUERY);

  const cancelEntrance = () => {
    activeEntranceAnims.forEach((anim) => anim.cancel());
    activeEntranceAnims = [];
  };

  const runElAnim = (el, keyframes, options) => {
    if (!el || typeof el.animate !== 'function') return;
    activeEntranceAnims.push(
      el.animate(keyframes, {
        easing: EASE_OUT_EXPO,
        fill: 'backwards',
        ...options,
      })
    );
  };

  /* Unique text & content entrance choreography tailored to each page. */
  const animatePageEntrance = (view, baseDelay = 160) => {
    cancelEntrance();
    if (!view || prefersReducedMotion()) return;

    const id = view.dataset.view || '';
    const gpuOnly = useGpuOnlyTransitions();
    const softRise = [
      { opacity: 0, transform: 'translate3d(0, 24px, 0)' },
      { opacity: 1, transform: 'translate3d(0, 0, 0)' },
    ];
    const maskRise = gpuOnly
      ? softRise
      : [
          { opacity: 0, transform: 'translateY(30px)', clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0% 0)' },
        ];

    if (id === 'top') {
      runElAnim(view.querySelector('.eyebrow'), softRise, { duration: 540, delay: baseDelay });
      runElAnim(view.querySelector('h1'), maskRise, { duration: 760, delay: baseDelay + 70 });
      runElAnim(view.querySelector('.hero-lead'), softRise, { duration: 640, delay: baseDelay + 170 });
      runElAnim(view.querySelector('.hero-actions'), softRise, { duration: 600, delay: baseDelay + 250 });
      view.querySelectorAll('.hero-metrics li').forEach((li, i) => {
        runElAnim(li, softRise, { duration: 540, delay: baseDelay + 310 + i * 75 });
      });
      runElAnim(
        view.querySelector('.portrait-frame'),
        [
          { opacity: 0, transform: 'translateX(28px) scale(0.94)' },
          { opacity: 1, transform: 'translateX(0) scale(1)' },
        ],
        { duration: 780, delay: baseDelay + 150 }
      );
      return;
    }

    if (id === 'work') {
      runElAnim(view.querySelector('.eyebrow'), softRise, { duration: 500, delay: baseDelay });
      runElAnim(view.querySelector('h2'), maskRise, { duration: 700, delay: baseDelay + 60 });
      runElAnim(view.querySelector('.section-intro'), softRise, { duration: 580, delay: baseDelay + 140 });
      runElAnim(view.querySelector('.filter-bar'), softRise, { duration: 540, delay: baseDelay + 170 });
      runElAnim(view.querySelector('.work-meta-bar'), softRise, { duration: 500, delay: baseDelay + 210 });
      view.querySelectorAll('.project-card:not([hidden])').forEach((card, i) => {
        runElAnim(
          card,
          [
            { opacity: 0, transform: 'translateY(42px) scale(0.96)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' },
          ],
          { duration: 680, delay: baseDelay + 220 + i * 100 }
        );
      });
      return;
    }

    if (id === 'workflow') {
      runElAnim(view.querySelector('.eyebrow'), softRise, { duration: 480, delay: baseDelay });
      runElAnim(
        view.querySelector('h2'),
        [
          { opacity: 0, letterSpacing: '0.07em', transform: 'translateY(18px)' },
          { opacity: 1, letterSpacing: '-0.02em', transform: 'translateY(0)' },
        ],
        { duration: 760, delay: baseDelay + 60 }
      );
      runElAnim(view.querySelector('.section-intro'), softRise, { duration: 560, delay: baseDelay + 150 });
      view.querySelectorAll('.workflow-card').forEach((card, i) => {
        runElAnim(
          card,
          [
            { opacity: 0, transform: 'translateX(-22px)' },
            { opacity: 1, transform: 'translateX(0)' },
          ],
          { duration: 600, delay: baseDelay + 210 + i * 95 }
        );
      });
      runElAnim(
        view.querySelector('.audit-panel'),
        [
          { opacity: 0, transform: 'translateY(34px) scale(0.98)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        { duration: 700, delay: baseDelay + 380 }
      );
      return;
    }

    if (id === 'skills') {
      runElAnim(view.querySelector('.eyebrow'), softRise, { duration: 480, delay: baseDelay });
      runElAnim(view.querySelector('h2'), maskRise, { duration: 700, delay: baseDelay + 60 });
      runElAnim(view.querySelector('.section-intro'), softRise, { duration: 540, delay: baseDelay + 140 });
      view.querySelectorAll('.skill-group').forEach((card, i) => {
        runElAnim(card, softRise, { duration: 580, delay: baseDelay + 200 + i * 90 });
      });
      view.querySelectorAll('.background-column').forEach((col, i) => {
        runElAnim(col, softRise, { duration: 640, delay: baseDelay + 320 + i * 80 });
      });
      return;
    }

    if (id === 'certifications') {
      runElAnim(view.querySelector('.eyebrow'), softRise, { duration: 480, delay: baseDelay });
      runElAnim(view.querySelector('h2'), maskRise, { duration: 700, delay: baseDelay + 60 });
      runElAnim(view.querySelector('.section-intro'), softRise, { duration: 540, delay: baseDelay + 140 });
      view.querySelectorAll('.cert-card').forEach((card, i) => {
        runElAnim(
          card,
          [
            { opacity: 0, transform: 'translate3d(0, 34px, 0) scale(0.96)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          ],
          { duration: 640, delay: baseDelay + 200 + i * 110 }
        );
      });
      return;
    }

    if (id === 'contact') {
      runElAnim(view.querySelector('.contact-status-line'), softRise, { duration: 520, delay: baseDelay + 40 });
      runElAnim(view.querySelector('.contact-headline'), maskRise, { duration: 820, delay: baseDelay + 110 });
      runElAnim(
        view.querySelector('.contact-email-stage'),
        gpuOnly
          ? softRise
          : [
              { opacity: 0, clipPath: 'inset(0 100% 0 0)', transform: 'translateX(-12px)' },
              { opacity: 1, clipPath: 'inset(0 0% 0 0)', transform: 'translateX(0)' },
            ],
        { duration: gpuOnly ? 560 : 780, delay: baseDelay + 220 }
      );
      runElAnim(view.querySelector('.contact-bar'), softRise, { duration: 600, delay: baseDelay + 340 });
      runElAnim(view.querySelector('.partner-strip'), softRise, { duration: 620, delay: baseDelay + 400 });
    }
  };

  const cancelPortal = () => {
    window.clearTimeout(activeSafetyTimer);
    activeSafetyTimer = 0;
    activeAnims.forEach((anim) => anim.cancel());
    activeAnims = [];
    if (activeCleanup) {
      const fn = activeCleanup;
      activeCleanup = null;
      fn();
    }
  };

  const setLastPointer = (x, y) => {
    if (Number.isFinite(x) && Number.isFinite(y)) {
      lastPointer = { x, y };
    }
  };

  const resolvePortalOrigin = (lowerIndex, lowerView, stageRect, totalViews) => {
    /* 1 <-> 2: Anchor strictly to the Hero hexagon portrait center when visible on screen. */
    if (lowerIndex === 0) {
      const hexEl = lowerView.querySelector('.portrait-hex');
      if (hexEl) {
        lowerView.classList.add('is-portal-underlay');
        const hexRect = hexEl.getBoundingClientRect();
        lowerView.classList.remove('is-portal-underlay');
        const isInViewport =
          hexRect.height > 0 &&
          hexRect.bottom > stageRect.top &&
          hexRect.top < stageRect.bottom;
        if (isInViewport) {
          return {
            cx: hexRect.left - stageRect.left + hexRect.width / 2,
            cy: hexRect.top - stageRect.top + hexRect.height / 2,
            startR: Math.max(20, (Math.min(hexRect.width, hexRect.height) / 2) * 0.85),
            pulseEl: hexEl,
          };
        }
      }
    }

    /* Final transition into Contact: Anchor dead-center for the centered editorial finale. */
    if (lowerIndex === totalViews - 2) {
      return {
        cx: stageRect.width / 2,
        cy: stageRect.height / 2,
        startR: 18,
        pulseEl: null,
      };
    }

    /* 2 <-> 3 and 3 <-> 4: Anchor dynamically to the visitor's live cursor (center fallback for keyboard). */
    if (lastPointer) {
      const cx = Math.max(0, Math.min(stageRect.width, lastPointer.x - stageRect.left));
      const cy = Math.max(0, Math.min(stageRect.height, lastPointer.y - stageRect.top));
      return { cx, cy, startR: 16, pulseEl: null };
    }

    return {
      cx: stageRect.width / 2,
      cy: stageRect.height / 2,
      startR: 18,
      pulseEl: null,
    };
  };

  const runPageTransition = (views, prevIndex, nextIndex, onFinish) => {
    cancelPortal();
    if (prefersReducedMotion() || Math.abs(nextIndex - prevIndex) !== 1) return false;

    const stage = document.getElementById('main-content');
    const isOpen = nextIndex > prevIndex;
    const lowerIndex = Math.min(prevIndex, nextIndex);
    const upperIndex = Math.max(prevIndex, nextIndex);
    const lowerView = views[lowerIndex];
    const upperView = views[upperIndex];
    if (!stage || !lowerView || !upperView || typeof upperView.animate !== 'function') return false;

    const stageRect = stage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return false;

    const finishTransition = () => {
      window.clearTimeout(activeSafetyTimer);
      activeSafetyTimer = 0;
      activeAnims.forEach((anim) => anim.cancel());
      activeAnims = [];
      if (activeCleanup) {
        const fn = activeCleanup;
        activeCleanup = null;
        fn();
      }
      if (typeof onFinish === 'function') onFinish();
    };

    /* Mobile & touch devices: 100% GPU-composited transitions (zero clip-path freezes on Android/iOS). */
    if (useGpuOnlyTransitions()) {
      /* 1 <-> 2: Burst Page 2 straight out of (and back into) the Hero hexagonal portrait via transform-origin + scale. */
      if (lowerIndex === 0) {
        const { cx, cy, pulseEl } = resolvePortalOrigin(0, lowerView, stageRect, views.length);
        const duration = isOpen ? 520 : 440;
        const origin = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;

        upperView.style.transformOrigin = origin;
        lowerView.classList.add('is-portal-underlay');
        upperView.classList.add('is-portal-expanding');
        if (isOpen && pulseEl) pulseEl.classList.add('is-portal-pulse');

        activeCleanup = () => {
          upperView.style.transformOrigin = '';
          lowerView.classList.remove('is-portal-underlay');
          upperView.classList.remove('is-portal-expanding');
          if (pulseEl) pulseEl.classList.remove('is-portal-pulse');
        };

        const timing = {
          duration,
          easing: isOpen ? EASE_OUT_EXPO : EASE_PORTAL_CLOSE,
          fill: 'forwards',
        };

        const overlayAnim = upperView.animate(
          isOpen
            ? [
                { opacity: 0, transform: 'translate3d(0, 0, 0) scale(0.84)' },
                { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
              ]
            : [
                { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
                { opacity: 0, transform: 'translate3d(0, 0, 0) scale(0.84)' },
              ],
          timing
        );
        const underlayAnim = lowerView.animate(
          isOpen
            ? [
                { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
                { opacity: 0.55, transform: 'translate3d(0, 0, 0) scale(1.04)' },
              ]
            : [
                { opacity: 0.55, transform: 'translate3d(0, 0, 0) scale(1.04)' },
                { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
              ],
          timing
        );

        activeAnims = [overlayAnim, underlayAnim];
        let done = false;
        const complete = () => {
          if (done) return;
          done = true;
          finishTransition();
        };
        overlayAnim.onfinish = complete;
        activeSafetyTimer = window.setTimeout(complete, duration + 180);
        return true;
      }

      const outgoingView = views[prevIndex];
      const incomingView = views[nextIndex];
      const shift = isOpen ? 44 : -44;
      const duration = 420;

      outgoingView.classList.add('is-portal-underlay');
      incomingView.classList.add('is-portal-expanding');

      activeCleanup = () => {
        outgoingView.classList.remove('is-portal-underlay');
        incomingView.classList.remove('is-portal-expanding');
      };

      const timing = { duration, easing: EASE_OUT_EXPO, fill: 'forwards' };
      const inAnim = incomingView.animate(
        [
          { opacity: 0, transform: `translate3d(0, ${shift}px, 0) scale(0.965)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        timing
      );
      const outAnim = outgoingView.animate(
        [
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          { opacity: 0, transform: `translate3d(0, ${-shift * 0.5}px, 0) scale(0.965)` },
        ],
        timing
      );

      activeAnims = [inAnim, outAnim];
      let done = false;
      const complete = () => {
        if (done) return;
        done = true;
        finishTransition();
      };
      inAnim.onfinish = complete;
      activeSafetyTimer = window.setTimeout(complete, duration + 180);
      return true;
    }

    const { cx, cy, startR, pulseEl } = resolvePortalOrigin(lowerIndex, lowerView, stageRect, views.length);
    const endR = Math.hypot(Math.max(cx, stageRect.width - cx), Math.max(cy, stageRect.height - cy)) * 1.08;

    const smallCircle = `circle(${startR.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
    const closedCircle = `circle(0px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
    const fullCircle = `circle(${endR.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;

    const underlayFrames = isOpen
      ? [
          { transform: 'scale(1)', opacity: 1 },
          { transform: 'scale(1.03)', opacity: 0.72 },
        ]
      : [
          { transform: 'scale(1.025)', opacity: 0.78 },
          { transform: 'scale(1)', opacity: 1 },
        ];

    const overlayFrames = isOpen
      ? [
          { clipPath: smallCircle, transform: 'scale(0.97)', opacity: 0.65, offset: 0 },
          { clipPath: fullCircle, transform: 'scale(1)', opacity: 1, offset: 1 },
        ]
      : [
          { clipPath: fullCircle, transform: 'scale(1)', opacity: 1, offset: 0 },
          { clipPath: closedCircle, transform: 'scale(0.97)', opacity: 0, offset: 1 },
        ];

    lowerView.classList.add('is-portal-underlay');
    upperView.classList.add('is-portal-expanding');
    if (isOpen && pulseEl) pulseEl.classList.add('is-portal-pulse');

    activeCleanup = () => {
      lowerView.classList.remove('is-portal-underlay');
      upperView.classList.remove('is-portal-expanding');
      if (pulseEl) pulseEl.classList.remove('is-portal-pulse');
    };

    const duration = isOpen ? 1020 : 620;
    const timing = {
      duration,
      easing: isOpen ? EASE_OUT_EXPO : EASE_PORTAL_CLOSE,
      fill: 'forwards',
    };

    const overlayAnim = upperView.animate(overlayFrames, timing);
    activeAnims = [overlayAnim];
    if (typeof lowerView.animate === 'function') {
      activeAnims.push(lowerView.animate(underlayFrames, timing));
    }

    let done = false;
    const complete = () => {
      if (done) return;
      done = true;
      finishTransition();
    };
    overlayAnim.onfinish = complete;
    activeSafetyTimer = window.setTimeout(complete, duration + 180);

    return true;
  };

  const animateFilterReveal = (visibleCards) => {
    if (prefersReducedMotion() || !Array.isArray(visibleCards)) return;
    visibleCards.forEach((card, index) => {
      if (typeof card.animate !== 'function') return;
      card.animate(
        [
          { opacity: 0, transform: 'translateY(16px) scale(0.98)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        {
          duration: 380,
          delay: index * 60,
          easing: EASE_OUT_EXPO,
          fill: 'backwards',
        }
      );
    });
  };

  const initKineticButtons = () => {
    const targets = document.querySelectorAll('.btn, .social-pill, #stage-cue, .back-to-top');
    targets.forEach((el) => {
      if (el.dataset.rollReady === 'true') return;

      let textSpan = el.querySelector(':scope > span:not(.tech-logo)');
      if (!textSpan) {
        const label = (el.textContent || '').trim();
        if (!label) return;
        textSpan = document.createElement('span');
        textSpan.textContent = label;
        el.textContent = '';
        el.appendChild(textSpan);
      }

      const label = (textSpan.textContent || '').trim();
      if (!label) return;

      const mask = document.createElement('span');
      mask.className = 'roll-mask';

      textSpan.classList.add('roll-track');
      textSpan.dataset.roll = label;

      textSpan.parentNode.insertBefore(mask, textSpan);
      mask.appendChild(textSpan);
      el.dataset.rollReady = 'true';
    });
  };

  const initMagneticButtons = () => {
    const buttons = document.querySelectorAll('.contact-bar .btn, .contact-bar .social-pill, .hero-actions .btn');
    buttons.forEach((btn) => {
      btn.addEventListener(
        'pointermove',
        (event) => {
          if (event.pointerType === 'touch' || prefersReducedMotion()) return;
          const rect = btn.getBoundingClientRect();
          const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
          const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        },
        { passive: true }
      );

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  };

  const initPageCursorLight = () => {
    const light = document.createElement('div');
    light.className = 'page-cursor-light';
    light.setAttribute('aria-hidden', 'true');
    document.body.appendChild(light);

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let rafId = 0;
    let hideTimer = 0;
    let hasMoved = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      light.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.hypot(targetX - currentX, targetY - currentY) < 0.5) {
        currentX = targetX;
        currentY = targetY;
        light.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const showAt = (x, y, snap = false) => {
      lastPointer = { x, y };
      window.clearTimeout(hideTimer);
      hideTimer = 0;
      if (prefersReducedMotion()) {
        light.classList.remove('is-visible');
        return;
      }
      targetX = x;
      targetY = y;
      if (!hasMoved || snap) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
        light.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      }
      light.classList.add('is-visible');
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      showAt(event.clientX, event.clientY, false);
    };

    const onTouchStart = (event) => {
      if (!event.touches.length) return;
      const touch = event.touches[0];
      showAt(touch.clientX, touch.clientY, true);
    };

    const onTouchMove = (event) => {
      if (!event.touches.length) return;
      const touch = event.touches[0];
      showAt(touch.clientX, touch.clientY, true);
    };

    const hideLight = () => {
      window.clearTimeout(hideTimer);
      hideTimer = 0;
      light.classList.remove('is-visible');
    };

    const scheduleTouchHide = () => {
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        light.classList.remove('is-visible');
        hideTimer = 0;
      }, 320);
    };

    if ('PointerEvent' in window) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    } else {
      window.addEventListener('mousemove', (event) => showAt(event.clientX, event.clientY, false), {
        passive: true,
      });
    }
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', scheduleTouchHide, { passive: true });
    window.addEventListener('touchcancel', scheduleTouchHide, { passive: true });
    document.documentElement.addEventListener('mouseleave', hideLight);
    window.addEventListener('blur', hideLight);
  };

  const initTactileEffects = () => {
    if (prefersReducedMotion()) return;

    initPageCursorLight();

    const portraitFrame = document.querySelector('.portrait-frame');
    const hexEl = document.querySelector('.portrait-hex');
    if (portraitFrame && hexEl) {
      const tiltPortrait = (clientX, clientY) => {
        if (prefersReducedMotion()) return;
        const rect = hexEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const normX = (clientX - rect.left) / rect.width - 0.5;
        const normY = (clientY - rect.top) / rect.height - 0.5;
        const tiltY = Math.max(-6, Math.min(6, normX * 10)).toFixed(2);
        const tiltX = Math.max(-6, Math.min(6, -normY * 10)).toFixed(2);
        hexEl.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      };

      const resetTilt = () => {
        hexEl.style.transform = '';
      };

      portraitFrame.addEventListener(
        'pointermove',
        (event) => {
          if (event.pointerType === 'touch') return;
          tiltPortrait(event.clientX, event.clientY);
        },
        { passive: true }
      );
      portraitFrame.addEventListener('pointerleave', resetTilt);

      portraitFrame.addEventListener(
        'touchstart',
        (event) => {
          if (event.touches.length) tiltPortrait(event.touches[0].clientX, event.touches[0].clientY);
        },
        { passive: true }
      );
      portraitFrame.addEventListener(
        'touchmove',
        (event) => {
          if (event.touches.length) tiltPortrait(event.touches[0].clientX, event.touches[0].clientY);
        },
        { passive: true }
      );
      portraitFrame.addEventListener('touchend', resetTilt, { passive: true });
      portraitFrame.addEventListener('touchcancel', resetTilt, { passive: true });
    }

    initMagneticButtons();
    initKineticButtons();
  };

  window.PORTFOLIO_MOTION = {
    runPageTransition,
    animatePageEntrance,
    cancelPortal,
    setLastPointer,
    animateFilterReveal,
    initTactileEffects,
  };
})();
