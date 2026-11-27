(function () {
  'use strict';

  const root = document.documentElement;
  const button = document.getElementById('themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (!button) return;

  const labels = {
    ru: { toDark: 'Включить тёмную тему', toLight: 'Включить светлую тему' },
    en: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
    ar: { toDark: 'تفعيل الوضع الداكن', toLight: 'تفعيل الوضع الفاتح' }
  };

  function getLanguage() {
    const lang = (root.lang || 'ru').slice(0, 2);
    return labels[lang] ? lang : 'en';
  }

  function applyTheme(theme, persist) {
    const nextTheme = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = nextTheme;
    const isDark = nextTheme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    const text = labels[getLanguage()][isDark ? 'toLight' : 'toDark'];
    button.setAttribute('aria-label', text);
    button.setAttribute('title', text);
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#101a2a' : '#f6f9fd');
    if (persist) {
      try { localStorage.setItem('uniguide-theme', nextTheme); } catch (error) { /* Theme still works for this session. */ }
    }
  }

  let initialTheme = 'light';
  try {
    const stored = localStorage.getItem('uniguide-theme');
    if (stored === 'dark' || stored === 'light') initialTheme = stored;
  } catch (error) { /* Use the light default when storage is unavailable. */ }

  applyTheme(initialTheme, false);

  button.addEventListener('click', function () {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  // Keep the accessible label in the selected language when users switch languages.
  document.querySelectorAll('.lang-btn').forEach(function (languageButton) {
    languageButton.addEventListener('click', function () {
      window.requestAnimationFrame(function () {
        applyTheme(root.dataset.theme, false);
      });
    });
  });

  // Synchronize the selected appearance if the same site is open in another tab.
  window.addEventListener('storage', function (event) {
    if (event.key === 'uniguide-theme' && (event.newValue === 'dark' || event.newValue === 'light')) {
      applyTheme(event.newValue, false);
    }
  });
})();
