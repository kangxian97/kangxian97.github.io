(() => {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem('academic-theme'); } catch {}
  let dark = saved === 'dark' || (saved !== 'light' && preference.matches);
  const render = () => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').content = dark ? '#1c1c1d' : '#ffffff';
  };
  render();
  button.hidden = false;
  button.addEventListener('click', () => {
    dark = !dark;
    saved = dark ? 'dark' : 'light';
    render();
    try { localStorage.setItem('academic-theme', saved); } catch {}
  });
  preference.addEventListener('change', event => { if (saved !== 'dark' && saved !== 'light') { dark = event.matches; render(); } });
})();
