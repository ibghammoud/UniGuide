(function () {
  'use strict';

  const contactSource = 'https://int.unn.ru/kontakty/';

  const cp = (values) => String.fromCodePoint(...values);
  UI.ru.startTitle = cp([1055,1077,1088,1074,1099,1077,32,1096,1072,1075,1080]);
  UI.en.startTitle = 'Your first steps';
  UI.ar.startTitle = cp([0x062E,0x0637,0x0648,0x0627,0x062A,0x0643,32,0x0627,0x0644,0x0623,0x0648,0x0644,0x0649]);
  UI.ru.startDescription = UI.ru.categorySubtitle;
  UI.en.startDescription = UI.en.categorySubtitle;
  UI.ar.startDescription = UI.ar.categorySubtitle;
  UI.ru.studentPortal = cp([1055,1086,1088,1090,1072,1083,32,1089,1090,1091,1076,1077,1085,1090,1072]);
  UI.en.studentPortal = 'Student portal';
  UI.ar.studentPortal = cp([0x0628,0x0648,0x0627,0x0628,0x0629,32,0x0627,0x0644,0x0637,0x0627,0x0644,0x0628]);
  UI.ru.scheduleLabel = cp([1056,1072,1089,1087,1080,1089,1072,1085,1080,1077,32,1079,1072,1085,1103,1090,1080,1081]);
  UI.en.scheduleLabel = 'Class schedule';
  UI.ar.scheduleLabel = cp([0x062C,0x062F,0x0648,0x0644,32,0x0627,0x0644,0x0645,0x062D,0x0627,0x0636,0x0631,0x0627,0x062A]);
  UI.ru.shareAction = cp([1055,1086,1076,1077,1083,1080,1090,1100,1089,1103]);
  UI.en.shareAction = 'Share';
  UI.ar.shareAction = cp([0x0645,0x0634,0x0627,0x0631,0x0643,0x0629]);
  UI.ru.printAction = cp([1055,1077,1095,1072,1090,1100]);
  UI.en.printAction = 'Print';
  UI.ar.printAction = cp([0x0637,0x0628,0x0627,0x0639,0x0629]);
  UI.ru.footerMeta = cp([1053,1077,1079,1072,1074,1080,1089,1080,1084,1099,1081,32,1089,1090,1091,1076,1077,1085,1090,1095,1077,1089,1082,1080,1081,32,1087,1088,1086,1077,1082,1090,32,124,32,50,48,50,54]);
  UI.en.footerMeta = 'Independent student information project | 2026';
  UI.ar.footerMeta = cp([0x0645,0x0634,0x0631,0x0648,0x0639,32,0x0637,0x0644,0x0627,0x0628,0x064A,32,0x0645,0x0633,0x062A,0x0642,0x0644,32,0x0644,0x0644,0x0645,0x0639,0x0644,0x0648,0x0645,0x0627,0x062A,32,0x2022,32,50,48,50,54]);
  const recognitionCard = cards.find((card) => card.id === 'education-recognition');
  const examCard = cards.find((card) => card.id === 'entrance-exams');

  contacts.push({
    id: 'recognition',
    title: recognitionCard.title,
    desc: recognitionCard.summary,
    office: '306',
    phone: '+7 (831) 462 34 32',
    email: 'centerexp@unn.ru',
    url: contactSource
  });
  contacts.push({
    id: 'testing',
    title: examCard.title,
    desc: examCard.summary,
    office: '203, корпус 8',
    phone: '+7 (831) 462 34 50',
    email: 'rustest@unn.ru',
    url: contactSource
  });

  contacts.forEach((contact) => {
    cards.push({
      id: `support-${contact.id}`,
      cat: 'support',
      icon: '?',
      title: contact.title,
      summary: contact.desc,
      body: contact.desc,
      url: contact.url,
      source: contact.title
    });
  });

  const starterIds = [
    'admission-route',
    'before-arrival',
    'dormitory-info',
    'migration-registration',
    'academic-support'
  ];
  const checklistKey = 'uniguide-checklist-v2';
  const checklistState = readChecklist();
  const baseGetVisibleCards = getVisibleCards;
  const baseOpenArticle = openArticle;

  function readChecklist() {
    try {
      const value = JSON.parse(localStorage.getItem(checklistKey) || '[]');
      return new Set(Array.isArray(value) ? value : []);
    } catch (error) {
      return new Set();
    }
  }

  function writeChecklist() {
    try {
      localStorage.setItem(checklistKey, JSON.stringify([...checklistState]));
    } catch (error) {
      // The checklist still works for the current session if storage is unavailable.
    }
  }

  function getCard(id) {
    return cards.find((card) => card.id === id);
  }


  function updateMeta() {
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (description) description.content = UI[state.lang].heroDescription;
    if (ogTitle) ogTitle.content = document.title;
    if (ogDescription) ogDescription.content = UI[state.lang].heroDescription;
    const search = $('#searchInput');
    if (search) search.setAttribute('aria-label', UI[state.lang].searchPlaceholder);
  }

  function renderJourney() {
    const root = $('#categoryGrid');
    if (!root) return;
    const groups = [
      ['admissions', '&#8599;'],
      ['study', '&#9638;'],
      ['documents', '&#9635;'],
      ['housing', '&#8962;'],
      ['support', '?']
    ];
    root.innerHTML = groups.map(([category, icon]) => {
      const count = cards.filter((card) => card.cat === category).length;
      return `<button class="category-tile" type="button" data-category="${category}">
        <span class="tile-icon" aria-hidden="true">${icon}</span>
        <span class="tile-text">${escapeHtml(categoryLabel(category))}</span>
        <span class="tile-count">${count}</span>
      </button>`;
    }).join('');
  }

  function renderQuickLinks() {
    const root = $('#quickLinks');
    if (!root) return;
    const links = [
      { label: UI[state.lang].navAdmissions, url: 'https://enter.unn.ru/', icon: 'A' },
      { label: UI[state.lang].studentPortal, url: 'https://portal.unn.ru/', icon: 'P' },
      { label: UI[state.lang].scheduleLabel, url: 'https://rasp.unn.ru/', icon: 'S' },
      { label: UI[state.lang].allContacts, url: contactSource, icon: '+' }
    ];
    root.innerHTML = links.map((item) => `<a class="quick-link" href="${item.url}" target="_blank" rel="noopener noreferrer">
      <span class="quick-icon" aria-hidden="true">${item.icon}</span><span>${escapeHtml(item.label)}</span><span aria-hidden="true">&#8599;</span>
    </a>`).join('');
  }

  function renderChecklist() {
    const root = $('#starterChecklist');
    if (!root) return;
    const items = starterIds.map(getCard).filter(Boolean);
    root.innerHTML = items.map((card) => {
      const checked = checklistState.has(card.id);
      return `<label class="checklist-item ${checked ? 'done' : ''}">
        <input type="checkbox" data-check="${card.id}" ${checked ? 'checked' : ''}>
        <span class="checklist-copy"><strong>${escapeHtml(tr(card.title))}</strong><small>${escapeHtml(tr(card.summary))}</small></span>
      </label>`;
    }).join('');
    const completed = items.filter((card) => checklistState.has(card.id)).length;
    const progress = items.length ? Math.round((completed / items.length) * 100) : 0;
    const bar = $('#progressBar');
    if (bar) bar.style.width = `${progress}%`;
    const caption = $('#progressCaption');
    if (caption) caption.textContent = `${completed} / ${items.length}`;
  }

  getVisibleCards = function () {
    const list = baseGetVisibleCards();
    return list;
  };

  renderCards = function () {
    const grid = $('#cardsGrid');
    if (!grid) return;
    const list = getVisibleCards();
    grid.innerHTML = list.map((card) => {
      const saved = state.saved.has(card.id);
      const source = card.source ? tr(card.source) : UI[state.lang].sourceLabel;
      return `<article class="info-card" data-id="${card.id}">
        <div class="card-top">
          <span class="card-icon" aria-hidden="true">${escapeHtml(card.icon || 'i')}</span>
          <span class="card-category">${escapeHtml(categoryLabel(card.cat))}</span>
          <button class="bookmark-btn ${saved ? 'saved' : ''}" data-save="${card.id}" aria-label="${saved ? escapeHtml(UI[state.lang].removeSaved) : escapeHtml(UI[state.lang].saveArticle)}" aria-pressed="${saved}">${saved ? '&#9733;' : '&#9734;'}</button>
        </div>
        <h3>${escapeHtml(tr(card.title))}</h3>
        <p>${escapeHtml(tr(card.summary))}</p>
        <div class="card-bottom">
          <span class="card-date">${escapeHtml(source)}</span>
          <button class="card-open" data-open="${card.id}" type="button">${escapeHtml(UI[state.lang].readMore)} <span aria-hidden="true">&#8599;</span></button>
        </div>
      </article>`;
    }).join('');
    $('#emptyState').hidden = list.length > 0;
    grid.hidden = list.length === 0;
    $('#savedCount').textContent = state.saved.size;
    $('#savedToggle').setAttribute('aria-pressed', String(state.savedOnly));
    $('#savedToggle').classList.toggle('active', state.savedOnly);
    $('#clearFilter').hidden = state.category === 'all' && !state.query && !state.savedOnly;
    $('#resultsCaption').textContent = state.savedOnly
      ? UI[state.lang].savedOnly
      : `${UI[state.lang].resultCount}: ${list.length}`;
    $$('.filter-chip').forEach((button) => button.classList.toggle('active', button.dataset.category === state.category));
    $$('.nav-link').forEach((button) => button.classList.toggle('active', button.dataset.category === state.category));
  };

  renderContacts = function () {
    const root = $('#contactsGrid');
    if (!root) return;
    root.innerHTML = contacts.map((contact) => `
      <article class="contact-card">
        <h3>${escapeHtml(tr(contact.title))}</h3>
        <p>${escapeHtml(tr(contact.desc))}</p>
        <div class="contact-line"><span class="contact-symbol" aria-hidden="true">&#8962;</span><span>${escapeHtml(UI[state.lang].office)} ${escapeHtml(String(contact.office).split(',')[0])}</span></div>
        ${String(contact.office).includes('корпус 8') ? '' : `<div class="contact-line"><span class="contact-symbol" aria-hidden="true">&#9906;</span><span>${escapeHtml(UI[state.lang].supportAddress)}</span></div>`}
        <a class="contact-line" href="tel:${contact.phone.replace(/[^+\d]/g, '')}"><span class="contact-symbol" aria-hidden="true">&#9742;</span><span>${escapeHtml(contact.phone)}</span></a>
        <a class="contact-line" href="mailto:${escapeHtml(contact.email)}"><span class="contact-symbol" aria-hidden="true">&#9993;</span><span>${escapeHtml(contact.email)}</span></a>
        <a class="contact-line" href="${contact.url}" target="_blank" rel="noopener noreferrer"><span class="contact-symbol" aria-hidden="true">&#8599;</span><span>${escapeHtml(UI[state.lang].allContacts)}</span></a>
      </article>`).join('');
  };

  openArticle = function (id, show = true) {
    baseOpenArticle(id, show);
    const card = getCard(id);
    if (!card) return;
    const sourceName = $('#dialogSourceName');
    if (sourceName) sourceName.textContent = card.source ? tr(card.source) : UI[state.lang].sourceLabel;
    const source = $('#dialogSource');
    if (source) {
      source.href = card.url;
      source.rel = 'noopener noreferrer';
      source.target = '_blank';
    }
    if (show) {
      try { history.replaceState(null, '', `#topic=${encodeURIComponent(id)}`); } catch (error) { /* ignore */ }
    }
  };

  setCategory = function (category) {
    state.category = category;
    state.savedOnly = false;
    state.query = '';
    const input = $('#searchInput');
    if (input) input.value = '';
    renderCards();
    $('#library').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('#mainNav').classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  };

  applyLanguage();
  updateMeta();
  renderJourney();
  renderQuickLinks();
  renderChecklist();
  renderCards();
  renderContacts();
  $('#topicCount').textContent = cards.length;

  $('#categoryGrid').addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (button) setCategory(button.dataset.category);
  });

  $('#starterChecklist').addEventListener('change', (event) => {
    const input = event.target.closest('[data-check]');
    if (!input) return;
    if (input.checked) checklistState.add(input.dataset.check);
    else checklistState.delete(input.dataset.check);
    writeChecklist();
    renderChecklist();
  });

  $('#starterChecklist').addEventListener('click', (event) => {
    if (event.target.matches('input')) return;
    const label = event.target.closest('.checklist-item');
    if (!label) return;
    const input = label.querySelector('input');
    if (input) {
      event.preventDefault();
      openArticle(input.dataset.check);
    }
  });

  $('#resetChecklist').addEventListener('click', () => {
    checklistState.clear();
    writeChecklist();
    renderChecklist();
  });

  $$('.lang-btn').forEach((button) => button.addEventListener('click', () => {
    updateMeta();
    renderJourney();
    renderQuickLinks();
    renderChecklist();
    renderCards();
    renderContacts();
  }));

  $('#dialogShare').addEventListener('click', async () => {
    const card = getCard(state.selected);
    if (!card) return;
    const url = `${location.origin}${location.pathname}#topic=${encodeURIComponent(card.id)}`;
    try {
      if (navigator.share) await navigator.share({ title: tr(card.title), text: tr(card.summary), url });
      else if (navigator.clipboard) await navigator.clipboard.writeText(url);
      else window.prompt('Copy this link', url);
    } catch (error) {
      if (error.name !== 'AbortError') window.prompt('Copy this link', url);
    }
  });

  $('#dialogPrint').addEventListener('click', () => window.print());
  $('#articleDialog').addEventListener('close', () => {
    if (location.hash.startsWith('#topic=')) history.replaceState(null, '', `${location.pathname}${location.search}`);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      $('#searchInput').focus();
    }
  });

  const deepLink = new URLSearchParams(location.hash.replace(/^#/, '')).get('topic');
  if (deepLink && getCard(deepLink)) openArticle(deepLink, true);

  window.addEventListener('online', () => document.body.classList.remove('is-offline'));
  window.addEventListener('offline', () => document.body.classList.add('is-offline'));
  if (!navigator.onLine) document.body.classList.add('is-offline');
})();
