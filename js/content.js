(function () {
  'use strict';
  const api = globalThis.browser ?? globalThis.chrome;
  const root = document.documentElement;
  let settings = { ...HG_DEFAULTS };

  // CSS rules are written as html:not(.hg-off-<key>) ..., so a feature
  // is active unless its "off" class is present.
  function applyClasses() {
    for (const key of Object.keys(HG_DEFAULTS)) {
      root.classList.toggle('hg-off-' + key, !settings[key]);
    }
  }

  // ---- Menu text matching (Docs / Sheets / Slides only) ----
  const isWorkspaceEditor = location.hostname === 'docs.google.com';

  function hide(el) {
    el.dataset.hgHidden = '1';
    el.style.setProperty('display', 'none', 'important');
  }

  function restore() {
    document.querySelectorAll('[data-hg-hidden]').forEach(el => {
      el.style.removeProperty('display');
      delete el.dataset.hgHidden;
    });
  }

  // Add new menu-item labels here. Tested against the item's label text.
  const HIDE_MENU_TEXT = [
    /^Gemini\b/i,
    /^Help me write/i,
    /\bwith Gemini\b/i,     // Sheets: "Fill column with Gemini", "Analyze with Gemini"
    /^Help me visualize/i,  // Slides > Insert
    /^Create a slide/i,     // Slides > Insert and Slide menus
    /^Beautify as image/i   // Slides > Slide
  ];

  function sweep() {
    if (!settings.menus) return;
    const bar = document.getElementById('docs-menubar');
    if (bar) {
      bar.querySelectorAll('.menu-button, [role="menuitem"]').forEach(el => {
        const label = (el.getAttribute('aria-label') || el.textContent || '').trim();
        if (label === 'Gemini') hide(el);
      });
    }
    document.querySelectorAll('.goog-menuitem, [role="menuitem"]').forEach(el => {
      if (bar && bar.contains(el) && el.closest('.menu-button')) return;
      if (el.closest('.appsElementsSidekickRoot, .appsElementsSidekickBarkickPromptBoxContainer')) return;
      // Read the label from the first span so "New" badges are ignored
      const span = el.querySelector('.goog-menuitem-content span');
      const label = (span ? span.textContent : el.textContent).trim();
      if (HIDE_MENU_TEXT.some(re => re.test(label))) hide(el);
    });
  }

  function refresh() {
    applyClasses();
    if (isWorkspaceEditor) {
      if (settings.menus) sweep(); else restore();
    }
  }

  if (isWorkspaceEditor) {
    let timer;
    new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(sweep, 50);
    }).observe(root, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', sweep);
  }

  // ---- Load and watch settings ----
  applyClasses(); // defaults apply immediately, before storage answers
  api.storage.sync.get(HG_DEFAULTS).then(s => {
    settings = { ...HG_DEFAULTS, ...s };
    refresh();
  }).catch(() => {});

  api.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    for (const [key, { newValue }] of Object.entries(changes)) {
      if (key in HG_DEFAULTS) settings[key] = newValue;
    }
    refresh();
  });
})();
