(() => {
  const storageKey = 'dwatson-apps-theme';
  const root = document.documentElement;
  const isTheme = (value) => ['system', 'light', 'dark'].includes(value);

  function readTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (isTheme(saved)) return saved;
    } catch {
      // The page still follows the system theme if storage is disabled.
    }
    return 'system';
  }

  function applyTheme(theme) {
    if (theme === 'system') {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = theme;
    }
  }

  applyTheme(readTheme());

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('#theme');
    select.value = readTheme();
    select.parentElement.hidden = false;

    select.addEventListener('change', () => {
      applyTheme(select.value);
      try {
        localStorage.setItem(storageKey, select.value);
      } catch {
        // Keep the selected theme for the current page.
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key === storageKey || event.key === null) {
        select.value = readTheme();
        applyTheme(select.value);
      }
    });
  });
})();
