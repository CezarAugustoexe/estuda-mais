(function () {
  const key = 'estudamais-tema';
  let theme = 'claro';
  try { theme = localStorage.getItem(key) === 'escuro' ? 'escuro' : 'claro'; } catch (_) {}
  const root = document.documentElement;
  root.dataset.theme = theme;
  function sync() {
    document.querySelectorAll('.theme-toggle').forEach(button => {
      const dark = root.dataset.theme === 'escuro';
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
      button.querySelector('.theme-icon').textContent = dark ? '☀' : '☾';
      button.querySelector('.theme-label').textContent = dark ? 'Tema claro' : 'Tema escuro';
    });
  }
  function setTheme(next) {
    root.dataset.theme = next;
    try { localStorage.setItem(key, next); } catch (_) {}
    sync();
  }
  document.addEventListener('DOMContentLoaded', function () {
    sync();
    document.querySelectorAll('.theme-toggle').forEach(button => {
      button.addEventListener('click', () => setTheme(root.dataset.theme === 'escuro' ? 'claro' : 'escuro'));
    });
  });
  window.addEventListener('storage', function (event) {
    if (event.key === key) { root.dataset.theme = event.newValue === 'escuro' ? 'escuro' : 'claro'; sync(); }
  });
})();
