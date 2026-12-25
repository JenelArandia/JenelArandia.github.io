/* Safe DOM builders for repeated portfolio sections (no innerHTML interpolation). */

(() => {
  'use strict';

  const createEl = (tag, className = '', text = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };

  const renderFilters = (filters) => {
    const bar = document.getElementById('filter-bar');
    if (!bar) return;

    filters.forEach((filter, index) => {
      const isActive = index === 0;
      const btn = createEl('button', `filter-pill${isActive ? ' is-active' : ''}`, filter.label);
      btn.type = 'button';
      btn.dataset.filter = filter.key;
      btn.setAttribute('aria-pressed', String(isActive));
      bar.appendChild(btn);
    });
  };

  const buildProjectSheet = (project) => {
    const sheet = createEl('div', 'project-sheet');
    sheet.inert = true;

    const head = createEl('div', 'project-sheet-head');
    const titleWrap = document.createElement('div');
    titleWrap.append(
      createEl('span', 'mono-tag project-cat', project.modalCategory || project.categoryLabel),
      createEl('h3', '', project.title)
    );

    const closeBtn = createEl('button', 'project-sheet-close');
    closeBtn.type = 'button';
    closeBtn.dataset.cardClose = '';
    closeBtn.setAttribute('aria-label', `Close ${project.title} details`);
    const closeIcon = createEl('i', 'fa-solid fa-xmark');
    closeIcon.setAttribute('aria-hidden', 'true');
    closeBtn.appendChild(closeIcon);
    head.append(titleWrap, closeBtn);

    const summary = createEl('p', 'project-sheet-summary', project.summary);

    const details = createEl('div', 'project-sheet-details');
    if (project.solution) {
      const cap = createEl('div', 'project-sheet-block');
      cap.append(
        createEl('span', 'project-sheet-label', 'Capabilities'),
        createEl('p', '', project.solution)
      );
      details.appendChild(cap);
    }
    if (project.ai) {
      const focus = createEl('div', 'project-sheet-block');
      focus.append(
        createEl('span', 'project-sheet-label', 'Engineering Focus'),
        createEl('p', '', project.ai)
      );
      details.appendChild(focus);
    }

    const techList = createEl('ul', 'project-tech');
    techList.setAttribute('aria-label', `${project.title} technologies`);
    (project.tech || []).forEach((tech) => techList.appendChild(createEl('li', '', tech)));

    let galleryBlock = null;
    if (Array.isArray(project.gallery) && project.gallery.length) {
      galleryBlock = createEl('div', 'project-gallery');
      galleryBlock.appendChild(createEl('span', 'project-sheet-label', 'Feature Previews'));
      const galleryGrid = createEl('div', 'project-gallery-grid');
      project.gallery.forEach((shot, index) => {
        const thumbBtn = createEl('button', 'project-gallery-thumb');
        thumbBtn.type = 'button';
        thumbBtn.dataset.galleryProject = project.id || '';
        thumbBtn.dataset.galleryIndex = String(index);
        thumbBtn.setAttribute('aria-label', `Inspect ${project.title}: ${shot.label}`);

        const thumbImg = document.createElement('img');
        thumbImg.setAttribute('width', String(shot.width || 1200));
        thumbImg.setAttribute('height', String(shot.height || 675));
        thumbImg.decoding = 'async';
        thumbImg.alt = shot.alt || shot.label || '';
        thumbImg.src = shot.src || '';

        thumbBtn.append(thumbImg, createEl('span', 'project-gallery-caption', shot.label || ''));
        galleryGrid.appendChild(thumbBtn);
      });
      galleryBlock.appendChild(galleryGrid);
    }

    const sheetFoot = createEl('div', 'project-sheet-foot');
    if (project.url) {
      const domainFootLink = createEl('a', 'mono-tag project-domain-link', project.domain);
      domainFootLink.href = project.url;
      domainFootLink.target = '_blank';
      domainFootLink.rel = 'noopener noreferrer';
      sheetFoot.appendChild(domainFootLink);
    } else if (project.domain) {
      sheetFoot.appendChild(createEl('span', 'mono-tag', project.domain));
    }

    const actions = createEl('div', 'project-sheet-actions');
    if (project.repoUrl) {
      const repoLink = createEl('a', 'btn btn-ghost btn-sm');
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.appendChild(createEl('span', '', 'Source'));
      actions.appendChild(repoLink);
    }

    if (project.url) {
      const visitLink = createEl('a', 'btn btn-primary btn-sm');
      visitLink.href = project.url;
      visitLink.target = '_blank';
      visitLink.rel = 'noopener noreferrer';
      visitLink.appendChild(createEl('span', '', 'Visit Live'));
      const visitIcon = createEl('i', 'fa-solid fa-arrow-up-right-from-square');
      visitIcon.setAttribute('aria-hidden', 'true');
      visitLink.appendChild(visitIcon);
      actions.appendChild(visitLink);
    }

    if (actions.childNodes.length) {
      sheetFoot.appendChild(actions);
    }
    sheet.append(head, summary);
    if (details.childNodes.length) sheet.appendChild(details);
    if (galleryBlock) sheet.appendChild(galleryBlock);
    if ((project.tech || []).length) sheet.appendChild(techList);
    sheet.appendChild(sheetFoot);
    return sheet;
  };

  const buildProjectCard = (project) => {
    const card = createEl('article', 'project-card');
    card.dataset.category = project.category;
    card.dataset.projectId = project.id;

    const mediaBtn = createEl('button', 'project-media-trigger');
    mediaBtn.type = 'button';
    mediaBtn.dataset.cardToggle = '';
    mediaBtn.setAttribute('aria-expanded', 'false');
    mediaBtn.setAttribute('aria-label', `Show ${project.title} details`);

    const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;

    const img = document.createElement('img');
    img.className = hasGallery ? 'project-media-slide is-current' : '';
    img.setAttribute('width', String(project.imageWidth || 1200));
    img.setAttribute('height', String(project.imageHeight || 620));
    img.decoding = 'async';
    img.alt = project.imageAlt;
    img.src = project.imageSrc;
    if (project.imagePosition) {
      img.style.objectPosition = project.imagePosition;
    }
    mediaBtn.appendChild(img);

    if (hasGallery) {
      const dotsWrap = createEl('span', 'project-slide-dots');
      dotsWrap.setAttribute('aria-hidden', 'true');
      dotsWrap.appendChild(createEl('span', 'project-slide-dot is-current'));

      project.gallery.forEach((shot) => {
        const slideImg = document.createElement('img');
        slideImg.className = `project-media-slide${shot.fit === 'contain' ? ' is-contain' : ''}`;
        slideImg.setAttribute('width', String(shot.width || 1200));
        slideImg.setAttribute('height', String(shot.height || 675));
        slideImg.decoding = 'async';
        slideImg.alt = '';
        slideImg.setAttribute('aria-hidden', 'true');
        slideImg.src = shot.src || '';
        mediaBtn.appendChild(slideImg);
        dotsWrap.appendChild(createEl('span', 'project-slide-dot'));
      });

      mediaBtn.appendChild(dotsWrap);
    }

    const hint = createEl('span', 'project-hint', 'View Details');
    hint.setAttribute('aria-hidden', 'true');
    mediaBtn.appendChild(hint);

    const footer = createEl('div', 'project-footer');
    const footerTop = createEl('div', 'project-footer-top');
    footerTop.appendChild(createEl('span', 'mono-tag project-cat', project.categoryLabel));
    if (project.url) {
      const domainLink = createEl('a', 'mono-tag project-domain-link', project.domain);
      domainLink.href = project.url;
      domainLink.target = '_blank';
      domainLink.rel = 'noopener noreferrer';
      footerTop.appendChild(domainLink);
    } else if (project.domain) {
      footerTop.appendChild(createEl('span', 'mono-tag', project.domain));
    }

    const titleHeading = document.createElement('h3');
    if (project.url) {
      const titleLink = createEl('a', 'project-title-link');
      titleLink.href = project.url;
      titleLink.target = '_blank';
      titleLink.rel = 'noopener noreferrer';
      titleLink.appendChild(createEl('span', '', project.title));
      const icon = createEl('i', 'fa-solid fa-arrow-up-right-from-square');
      icon.setAttribute('aria-hidden', 'true');
      titleLink.appendChild(icon);
      titleHeading.appendChild(titleLink);
    } else {
      const titleBtn = createEl('button', 'project-title-link project-title-btn');
      titleBtn.type = 'button';
      titleBtn.dataset.cardToggle = '';
      titleBtn.setAttribute('aria-expanded', 'false');
      titleBtn.appendChild(createEl('span', '', project.title));
      titleHeading.appendChild(titleBtn);
    }

    footer.append(footerTop, titleHeading);
    if (project.tagline) {
      footer.appendChild(createEl('p', 'project-tagline', project.tagline));
    }
    if ((project.tech || []).length) {
      const stackSummary = project.tech.slice(0, 3).join(' \u00B7 ');
      footer.appendChild(createEl('p', 'project-stack-line', stackSummary));
    }
    card.append(mediaBtn, footer, buildProjectSheet(project));
    return card;
  };

  const renderProjects = (projects) => {
    const grid = document.getElementById('project-grid');
    const status = document.getElementById('filter-status');
    if (!grid) return;

    projects.forEach((project) => grid.appendChild(buildProjectCard(project)));
    if (status) status.textContent = `Showing ${projects.length} of ${projects.length} projects`;
  };

  const renderWorkflow = (steps, auditSamples) => {
    const grid = document.getElementById('workflow-grid');
    if (grid) {
      steps.forEach((step) => {
        const item = createEl('li', 'workflow-card');
        const top = createEl('div', 'workflow-card-top');
        top.appendChild(createEl('span', 'step-num', step.num));

        if (step.icon) {
          const iconBox = createEl('span', 'workflow-icon');
          iconBox.setAttribute('aria-hidden', 'true');
          iconBox.appendChild(createEl('i', step.icon));
          top.appendChild(iconBox);
        }

        item.append(top, createEl('h3', '', step.title), createEl('p', '', step.summary));
        grid.appendChild(item);
      });
    }

    const tabsEl = document.getElementById('audit-tabs');
    if (tabsEl && Array.isArray(auditSamples) && auditSamples.length) {
      tabsEl.textContent = '';
      auditSamples.forEach((sample, index) => {
        const isCurrent = index === 0;
        const tab = createEl('button', `audit-tab${isCurrent ? ' is-active' : ''}`, sample.label);
        tab.type = 'button';
        tab.role = 'tab';
        tab.dataset.auditKey = sample.key;
        tab.setAttribute('aria-selected', String(isCurrent));
        tabsEl.appendChild(tab);
      });
    }
  };

  const renderSkills = (groups) => {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    groups.forEach((group) => {
      const card = createEl('div', 'skill-group');
      const head = createEl('div', 'skill-head');

      if (group.icon) {
        const iconBox = createEl('span', 'workflow-icon');
        iconBox.setAttribute('aria-hidden', 'true');
        iconBox.appendChild(createEl('i', group.icon));
        head.appendChild(iconBox);
      }
      head.appendChild(createEl('h3', '', group.group));
      card.appendChild(head);

      const coreItems = group.core || group.items || [];
      if (coreItems.length) {
        const list = createEl('ul', 'tag-list');
        coreItems.forEach((entry) => {
          const li = document.createElement('li');
          const item = typeof entry === 'string' ? { name: entry } : entry;
          const el = item.url ? createEl('a', 'tech-pill') : createEl('span', 'tech-pill');
          if (item.url) {
            el.href = item.url;
            el.target = '_blank';
            el.rel = 'noopener noreferrer';
          }
          if (item.color) {
            el.style.setProperty('--brand-color', item.color);
          }

          if (item.logo) {
            const logo = createEl('span', 'tech-logo');
            logo.setAttribute('aria-hidden', 'true');
            const maskUrl = `url("${item.logo}")`;
            logo.style.webkitMaskImage = maskUrl;
            logo.style.maskImage = maskUrl;
            el.appendChild(logo);
          } else if (item.icon) {
            const icon = createEl('i', `${item.icon} tech-fa-icon`);
            icon.setAttribute('aria-hidden', 'true');
            el.appendChild(icon);
          }

          el.appendChild(createEl('span', '', item.name || ''));
          li.appendChild(el);
          list.appendChild(li);
        });
        card.appendChild(list);
      }

      if (Array.isArray(group.capabilities) && group.capabilities.length) {
        const capList = createEl('ul', 'capability-list');
        group.capabilities.forEach((point) => {
          const li = document.createElement('li');
          const icon = createEl('i', 'fa-solid fa-check');
          icon.setAttribute('aria-hidden', 'true');
          li.append(icon, createEl('span', '', point));
          capList.appendChild(li);
        });
        card.appendChild(capList);
      }

      grid.appendChild(card);
    });
  };

  const renderTimeline = (listId, items, titleKey, orgKey) => {
    const list = document.getElementById(listId);
    if (!list) return;

    items.forEach((entry) => {
      const item = createEl('li', 'timeline-item');
      const header = createEl('div', 'timeline-header');
      const periodClass = `mono-tag timeline-period${entry.isCurrent ? ' is-current' : ''}`;
      header.append(
        createEl('h3', '', entry[titleKey] || ''),
        createEl('span', periodClass, entry.period || '')
      );
      item.append(header, createEl('p', 'timeline-org', entry[orgKey] || ''));
      if (entry.summary) {
        item.appendChild(createEl('p', 'timeline-summary', entry.summary));
      }

      if (Array.isArray(entry.projects) && entry.projects.length) {
        const projList = createEl('ul', 'timeline-projects');
        projList.setAttribute('aria-label', 'Shipped projects');
        entry.projects.forEach((proj) => {
          const li = document.createElement('li');
          const link = createEl('a', 'timeline-project-pill', proj.label);
          link.href = proj.href || '#work';
          if (proj.projectId) link.dataset.projectJump = proj.projectId;
          li.appendChild(link);
          projList.appendChild(li);
        });
        item.appendChild(projList);
      } else if (Array.isArray(entry.highlights) && entry.highlights.length) {
        const focusList = createEl('ul', 'timeline-projects');
        focusList.setAttribute('aria-label', 'Key focus areas');
        entry.highlights.forEach((tag) => {
          const li = document.createElement('li');
          li.appendChild(createEl('span', 'timeline-project-pill', tag));
          focusList.appendChild(li);
        });
        item.appendChild(focusList);
      }

      list.appendChild(item);
    });
  };

  const renderCertifications = (certifications) => {
    const grid = document.getElementById('certifications-grid');
    if (!grid) return;

    certifications.forEach((cert) => {
      const card = createEl('article', 'cert-card');

      const mediaBtn = createEl('button', 'cert-media-trigger');
      mediaBtn.type = 'button';
      mediaBtn.dataset.certId = cert.id || '';
      mediaBtn.setAttribute('aria-label', `View ${cert.title} certificate full size`);

      const img = document.createElement('img');
      img.setAttribute('width', String(cert.imageWidth || 1200));
      img.setAttribute('height', String(cert.imageHeight || 813));
      img.decoding = 'async';
      img.alt = cert.imageAlt || cert.title || '';
      img.src = cert.imageSrc || '';

      const hint = createEl('span', 'project-hint', 'View Full');
      hint.setAttribute('aria-hidden', 'true');
      mediaBtn.append(img, hint);

      const footer = createEl('div', 'cert-footer');
      const top = createEl('div', 'project-footer-top');
      top.append(
        createEl('span', 'mono-tag project-cat', cert.issuer || ''),
        createEl('span', 'mono-tag', cert.period || '')
      );
      footer.append(top, createEl('h3', '', cert.title || ''));
      if (cert.credentialId) {
        footer.appendChild(createEl('p', 'cert-id-line', `Cert ID: ${cert.credentialId}`));
      }

      card.append(mediaBtn, footer);
      grid.appendChild(card);
    });
  };

  const renderProfile = (profile) => {
    if (!profile) return;

    const badgeEl = document.getElementById('contact-availability-badge');
    if (badgeEl && profile.availabilityBadge) {
      badgeEl.textContent = profile.availabilityBadge;
    }

    const locationEl = document.getElementById('contact-location-value');
    if (locationEl && profile.location) {
      locationEl.textContent = profile.location;
    }

    const availEl = document.getElementById('contact-availability-value');
    if (availEl && profile.availabilityShort) {
      availEl.textContent = profile.availabilityShort;
    }

    const emailLink = document.getElementById('contact-email-link');
    const emailHero = document.getElementById('contact-email-hero');
    const emailDisplay = document.getElementById('contact-email-display');
    const copyBtn = document.getElementById('copy-email-btn');
    if (profile.email) {
      if (emailLink) emailLink.setAttribute('href', `mailto:${profile.email}`);
      if (emailHero) emailHero.setAttribute('href', `mailto:${profile.email}`);
      if (emailDisplay) emailDisplay.textContent = profile.email;
      if (copyBtn) copyBtn.dataset.email = profile.email;
    }

    const cvLink = document.getElementById('contact-cv-link');
    if (cvLink) {
      const hasCv = Boolean(profile.cvUrl);
      cvLink.hidden = !hasCv;
      if (hasCv) cvLink.setAttribute('href', profile.cvUrl);
    }

    const socialsList = document.getElementById('contact-socials');
    if (socialsList && Array.isArray(profile.socials)) {
      socialsList.textContent = '';
      profile.socials.forEach((social) => {
        if (!social.url) return;
        const li = document.createElement('li');
        const link = createEl('a', 'tech-pill social-pill');
        link.href = social.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        if (social.color) {
          link.style.setProperty('--brand-color', social.color);
        }

        if (social.logo) {
          const logo = createEl('span', 'tech-logo');
          logo.setAttribute('aria-hidden', 'true');
          const maskUrl = `url("${social.logo}")`;
          logo.style.webkitMaskImage = maskUrl;
          logo.style.maskImage = maskUrl;
          link.appendChild(logo);
        } else {
          const icon = createEl('i', `${social.icon || 'fa-solid fa-arrow-up-right-from-square'} tech-fa-icon`);
          icon.setAttribute('aria-hidden', 'true');
          link.appendChild(icon);
        }

        link.appendChild(createEl('span', '', social.label));
        const ext = createEl('i', 'fa-solid fa-arrow-up-right-from-square social-ext');
        ext.setAttribute('aria-hidden', 'true');
        link.appendChild(ext);
        li.appendChild(link);
        socialsList.appendChild(li);
      });
    }
  };

  window.renderPortfolioSections = (data) => {
    if (!data) return;
    renderFilters(data.filters || []);
    renderProjects(data.projects || []);
    renderWorkflow(data.workflow || [], data.auditSamples || []);
    renderSkills(data.skills || []);
    renderTimeline('experience-list', data.experience || [], 'role', 'org');
    renderTimeline('security-list', data.securityPractice || [], 'title', 'scope');
    renderTimeline('education-list', data.education || [], 'degree', 'school');
    renderCertifications(data.certifications || []);
    renderProfile(data.profile);
  };
})();
