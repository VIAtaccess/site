import './styles.css';
import { initI18n } from './i18n.js';

const THEME_KEY = 'taccess-theme';

function syncThemeButton() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const dark = root.getAttribute('data-theme') === 'dark';
  const i18n = window.__taccessI18n;
  btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  if (i18n?.t) {
    btn.textContent = dark ? i18n.t('themeLight') : i18n.t('themeDark');
    btn.setAttribute(
      'aria-label',
      dark ? i18n.t('themeToLight') : i18n.t('themeToDark'),
    );
  } else {
    btn.textContent = dark ? 'Claro' : 'Escuro';
  }
}

function initTheme() {
  const root = document.documentElement;
  const stored = localStorage.getItem(THEME_KEY);
  const theme = stored === 'dark' || stored === 'light' ? stored : 'light';
  root.setAttribute('data-theme', theme);

  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  syncThemeButton();
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    syncThemeButton();
  });

  document.addEventListener('taccess:langchange', syncThemeButton);
}

function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', close);
  });
}

async function initBelowFold() {
  const [{ initContactForm }, { loadVLibras }] = await Promise.all([
    import('./contact.js'),
    import('./vlibras.js'),
  ]);
  initContactForm();
  loadVLibras();
}

function boot() {
  initI18n();
  initTheme();
  initNav();

  const start = () => {
    initBelowFold().catch(() => {});
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(start, { timeout: 2500 });
  } else {
    setTimeout(start, 1);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
