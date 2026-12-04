(() => {
  const storageKey = 'saha-color-theme';
  const root = document.documentElement;
  try {
    if (localStorage.getItem(storageKey) === 'dark') root.dataset.theme = 'dark';
  } catch {
    // The theme can still be changed for the current page.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;

    function updateLabel() {
      toggle.textContent = root.dataset.theme === 'dark' ? '화이트 모드로 전환' : '다크 모드로 전환';
    }

    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      updateLabel();
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // Keep the selected theme for this page when storage is unavailable.
      }
    });

    updateLabel();
    toggle.hidden = false;
  });
})();
