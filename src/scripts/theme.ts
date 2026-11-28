export type ThemePreference = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'gl-theme-preference';

function resolveEffectiveTheme(pref: ThemePreference): 'light' | 'dark' {
  if (pref === 'light' || pref === 'dark') return pref;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(pref: ThemePreference): void {
  const effective = resolveEffectiveTheme(pref);
  document.documentElement.dataset.theme = effective;
  document.documentElement.dataset.themePref = pref;

  document.querySelectorAll<HTMLElement>('[data-theme-menu]').forEach((menu) => {
    const labelEl = menu.querySelector<HTMLElement>('[data-theme-current-label]');
    const options = menu.querySelectorAll<HTMLButtonElement>('[data-theme-option]');
    options.forEach((opt) => {
      const selected = opt.dataset.themeOption === pref;
      opt.setAttribute('aria-checked', String(selected));
      if (selected && labelEl && opt.dataset.themeLabel) {
        labelEl.textContent = opt.dataset.themeLabel;
      }
    });
  });
}

export function initThemeControls(): void {
  const stored = (localStorage.getItem(STORAGE_KEY) as ThemePreference | null) || 'system';
  applyTheme(stored);

  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemChange = () => {
    const current = (localStorage.getItem(STORAGE_KEY) as ThemePreference | null) || 'system';
    if (current === 'system') applyTheme('system');
  };
  mq.addEventListener('change', onSystemChange);

  document.querySelectorAll<HTMLElement>('[data-theme-menu]').forEach((menu) => {
    const trigger = menu.querySelector<HTMLButtonElement>('[data-theme-trigger]');
    const listbox = menu.querySelector<HTMLElement>('[data-theme-listbox]');
    const options = Array.from(menu.querySelectorAll<HTMLButtonElement>('[data-theme-option]'));
    if (!trigger || !listbox || !options.length) return;

    const close = (returnFocus = false) => {
      trigger.setAttribute('aria-expanded', 'false');
      listbox.hidden = true;
      if (returnFocus) trigger.focus();
    };

    const open = () => {
      trigger.setAttribute('aria-expanded', 'true');
      listbox.hidden = false;
      const active = options.find((o) => o.getAttribute('aria-checked') === 'true') || options[0];
      active?.focus();
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      if (isOpen) close(false);
      else open();
    });

    options.forEach((opt, idx) => {
      opt.addEventListener('click', () => {
        const next = (opt.dataset.themeOption as ThemePreference) || 'system';
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
        close(true);
      });

      opt.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          close(true);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          options[(idx + 1) % options.length]?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          options[(idx - 1 + options.length) % options.length]?.focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          options[0]?.focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          options[options.length - 1]?.focus();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target as Node)) close(false);
    });
  });
}

if (typeof document !== 'undefined') {
  initThemeControls();
}
