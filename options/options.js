(function () {
  'use strict';
  const api = globalThis.browser ?? globalThis.chrome;

  const GROUPS = [
    { title: 'Docs, Sheets and Slides', items: [
      ['panel', 'Gemini side panel', 'The large sidebar (also applies in Drive, Gmail and Search).'],
      ['askbutton', 'Gemini toolbar button', 'Hides Ask Gemini and Try Gemini in Docs, Sheets, Slides, Drive and Gmail.'],
      ['bottombar', 'Bottom bar (Docs)', 'The floating prompt bar with "Match doc format" chips.'],
      ['refine', '"Refine" in selection popup', 'The Gemini button that appears when you select text.'],
      ['menus', 'Menu entries', 'The "Gemini" menubar item, Gemini/AI items in menus (Tools, Insert, Slide, cell right-click) and the Slides "Create a slide" toolbar button.'],
      ['listen', '"Listen to this tab"', 'The text-to-speech button in the toolbar.'],
      ['sidetools', 'Slides side-rail AI buttons', '"Generate an image" and "Turn into video" in the right-hand sidebar.']
    ]},
    { title: 'Google Drive', items: [
      ['drivechip', '"Ask Gemini" chip', 'The chip above the file list.'],
      ['drivemenu', 'Right-click menu entry', 'Gemini items in the file context menu.']
    ]},
    { title: 'Gmail', items: [
      ['compose', '"Help me write"', 'The button in the compose toolbar.']
    ]},
    { title: 'Google Search', items: [
      ['overview', 'AI Overview', 'The AI answer block above results.'],
      ['aimode', 'AI Mode button, tab and shortcuts', 'Hides the homepage button, AI shortcuts under search and the results tab.']
    ]},
    { title: 'YouTube', items: [
      ['youtubeask', 'Ask YouTube', 'Hides the AI search button and question suggestions.']
    ]},
    { title: 'Promotions', items: [
      ['upgrade', 'Upgrade button', 'The top-right Upgrade button in Gmail, Drive, Sheets and Calendar.']
    ]}
  ];

  const status = document.getElementById('status');
  let timer;
  function flash(msg) {
    status.textContent = msg;
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 1500);
  }

  api.storage.sync.get(HG_DEFAULTS).then(stored => {
    const settings = { ...HG_DEFAULTS, ...stored };
    const container = document.getElementById('groups');

    for (const group of GROUPS) {
      const section = document.createElement('section');
      section.className = 'group';
      const h2 = document.createElement('h2');
      h2.textContent = group.title;
      section.appendChild(h2);

      for (const [key, name, desc] of group.items) {
        const label = document.createElement('label');
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = !!settings[key];
        box.addEventListener('change', () => {
          api.storage.sync.set({ [key]: box.checked }).then(() => flash('Saved'));
        });
        const text = document.createElement('span');
        const n = document.createElement('span');
        n.className = 'name'; n.textContent = name;
        const d = document.createElement('span');
        d.className = 'desc'; d.textContent = desc;
        text.append(n, d);
        label.append(box, text);
        section.appendChild(label);
      }
      container.appendChild(section);
    }
  });
})();
