/* Parallel HTML partial loader for static hosting (GitHub Pages / localhost). */

(() => {
  'use strict';

  const SAFE_PARTIAL_PATTERN = /^sections\/[a-z0-9-]+\.html$/;

  const fetchPartial = async (slot) => {
    const path = slot.dataset.include || '';
    if (!SAFE_PARTIAL_PATTERN.test(path)) {
      throw new Error(`Blocked invalid partial path: ${path}`);
    }

    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Failed to load ${path} (HTTP ${response.status})`);
    }

    const html = await response.text();
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    slot.replaceWith(template.content);
  };

  window.loadHtmlSections = async () => {
    const slots = Array.from(document.querySelectorAll('[data-include]'));
    if (!slots.length) return;
    await Promise.all(slots.map(fetchPartial));
  };
})();
