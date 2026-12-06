(function () {
  try {
    var saved = JSON.parse(localStorage.getItem('cck.preferences.v1') || '{}');
    var theme = ['light', 'dark'].includes(saved.theme) ? saved.theme : 'system';
    document.documentElement.dataset.theme =
      theme === 'system'
        ? matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : theme;
    if (saved.largeText === true) document.documentElement.dataset.largeText = 'true';
    if (saved.reduceMotion === true) document.documentElement.dataset.reduceMotion = 'true';
  } catch {
    /* Browser preference remains the fallback when storage is unavailable. */
  }
})();
