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

  const buildProjectCard = (project) => {
    const card = createEl('article', 'project-card');
    card.dataset.category = project.category;

    const media = createEl('div', 'project-media');
    const img = document.createElement('img');
    img.src = project.imageSrc;
    img.alt = project.imageAlt;
    img.width = 640;
    img.height = 400;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);

    const body = createEl('div', 'project-body');
    const meta = createEl('div', 'project-meta');
    meta.appendChild(createEl('span', 'mono-tag', project.categoryLabel));
    meta.appendChild(createEl('span', 'mono-tag', project.domain));

    const techList = createEl('ul', 'project-tech');
    techList.setAttribute('aria-label', `${project.title} technologies`);
    (project.tech || []).forEach((tech) => techList.appendChild(createEl('li', '', tech)));

    const actions = createEl('div', 'project-actions');
    const liveLink = createEl('a', 'btn btn-secondary btn-sm');
    liveLink.href = project.url;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.appendChild(createEl('span', '', 'Visit Live'));
    const icon = createEl('i', 'fa-solid fa-arrow-up-right-from-square');
    icon.setAttribute('aria-hidden', 'true');
    liveLink.appendChild(icon);

    const breakdownBtn = createEl('button', 'btn btn-ghost btn-sm');
    breakdownBtn.type = 'button';
    breakdownBtn.dataset.caseStudy = project.id;
    breakdownBtn.appendChild(createEl('span', '', 'Breakdown'));

    actions.append(liveLink, breakdownBtn);
    body.append(meta, createEl('h3', '', project.title), createEl('p', '', project.summary));
    if ((project.tech || []).length) body.appendChild(techList);
    body.appendChild(actions);
    card.append(media, body);
    return card;
  };

  const renderProjects = (projects) => {
    const grid = document.getElementById('project-grid');
    const status = document.getElementById('filter-status');
    if (!grid) return;

    projects.forEach((project) => grid.appendChild(buildProjectCard(project)));
    if (status) status.textContent = `Showing ${projects.length} of ${projects.length} projects`;
  };

  const renderWorkflow = (steps) => {
    const grid = document.getElementById('workflow-grid');
    if (!grid) return;

    steps.forEach((step) => {
      const item = createEl('li', 'workflow-card');
      item.append(
        createEl('span', 'step-num', step.num),
        createEl('h3', '', step.title),
        createEl('p', '', step.summary)
      );
      grid.appendChild(item);
    });
  };

  const renderSkills = (groups) => {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    groups.forEach((group) => {
      const card = createEl('div', 'skill-group');
      const list = createEl('ul', 'tag-list');
      group.items.forEach((item) => list.appendChild(createEl('li', '', item)));
      card.append(createEl('h3', '', group.group), list);
      grid.appendChild(card);
    });
  };

  const renderTimeline = (listId, items, titleKey, orgKey) => {
    const list = document.getElementById(listId);
    if (!list) return;

    items.forEach((entry) => {
      const item = createEl('li', 'timeline-item');
      const header = createEl('div', 'timeline-header');
      header.append(
        createEl('h3', '', entry[titleKey] || ''),
        createEl('span', 'mono-tag timeline-period', entry.period || '')
      );
      item.append(
        header,
        createEl('p', 'timeline-org', entry[orgKey] || ''),
        createEl('p', '', entry.summary || '')
      );
      list.appendChild(item);
    });
  };

  const renderProfile = (profile) => {
    if (!profile) return;

    const locationEl = document.getElementById('contact-location-text');
    if (locationEl && (profile.location || profile.availability)) {
      locationEl.textContent = [profile.location, profile.availability].filter(Boolean).join(' \u00B7 ');
    }

    const emailLink = document.getElementById('contact-email-link');
    const copyBtn = document.getElementById('copy-email-btn');
    if (profile.email) {
      if (emailLink) emailLink.setAttribute('href', `mailto:${profile.email}`);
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
        const link = createEl('a', 'social-link');
        link.href = social.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const icon = createEl('i', social.icon || 'fa-solid fa-arrow-up-right-from-square');
        icon.setAttribute('aria-hidden', 'true');
        link.append(icon, createEl('span', '', social.label));
        li.appendChild(link);
        socialsList.appendChild(li);
      });
    }
  };

  window.renderPortfolioSections = (data) => {
    if (!data) return;
    renderFilters(data.filters || []);
    renderProjects(data.projects || []);
    renderWorkflow(data.workflow || []);
    renderSkills(data.skills || []);
    renderTimeline('experience-list', data.experience || [], 'role', 'org');
    renderTimeline('education-list', data.education || [], 'degree', 'school');
    renderProfile(data.profile);
  };
})();
