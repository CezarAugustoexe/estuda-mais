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
    setupScrollMotion();
    document.querySelectorAll('.theme-toggle').forEach(button => {
      button.addEventListener('click', () => setTheme(root.dataset.theme === 'escuro' ? 'claro' : 'escuro'));
    });
  });
  function setupScrollMotion() {
    if (!('IntersectionObserver' in window) || !window.matchMedia ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll(
      '.start-head, .paths details, .proposta, .features .card, .entry, ' +
      '.section-heading, .summary-card, .home-panel, .resource-card, ' +
      '.two > .panel, .focus-history, .saved-panel'
    );
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (typeof entry.target.animate === 'function') {
          entry.target.animate(
            [{ opacity: 0.65, transform: 'translateY(18px)' },
             { opacity: 1, transform: 'translateY(0)' }],
            { duration: 560, easing: 'cubic-bezier(.2,.7,.25,1)' }
          );
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (target) {
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.top >= window.innerHeight) observer.observe(target);
    });
  }
  window.addEventListener('storage', function (event) {
    if (event.key === key) { root.dataset.theme = event.newValue === 'escuro' ? 'escuro' : 'claro'; sync(); }
  });
})();
