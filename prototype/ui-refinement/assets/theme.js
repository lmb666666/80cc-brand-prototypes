(function () {
  try {
    if (new URLSearchParams(location.search).get('theme') === 'dark') {
      document.documentElement.classList.add('dark')
    }
  } catch (_) {
    /* ignore */
  }
})();
