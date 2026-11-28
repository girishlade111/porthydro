function initDropdowns(): void {
  document.querySelectorAll<HTMLElement>('[data-lang-menu]').forEach((menu) => {
    const trigger = menu.querySelector<HTMLButtonElement>('[data-lang-trigger]');
    const list = menu.querySelector<HTMLElement>('[data-lang-list]');
    const items = Array.from(menu.querySelectorAll<HTMLAnchorElement>('[data-lang-link]'));
    if (!trigger || !list || !items.length) return;

    const close = (returnFocus = false) => {
      trigger.setAttribute('aria-expanded', 'false');
      list.hidden = true;
      if (returnFocus) trigger.focus();
    };

    const open = () => {
      trigger.setAttribute('aria-expanded', 'true');
      list.hidden = false;
      const current = items.find((i) => i.getAttribute('aria-current') === 'true') || items[0];
      current?.focus();
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      if (isOpen) close(false);
      else open();
    });

    items.forEach((link, idx) => {
      link.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          close(true);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          items[(idx + 1) % items.length]?.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          items[(idx - 1 + items.length) % items.length]?.focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          items[0]?.focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          items[items.length - 1]?.focus();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target as Node)) close(false);
    });
  });
}

function initMobileDrawer(): void {
  const openBtn = document.querySelector<HTMLButtonElement>('[data-mobile-open]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-mobile-close]');
  if (!openBtn || !drawer || !closeBtn) return;

  const setExpanded = (open: boolean) => {
    openBtn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      closeBtn.focus();
    } else {
      openBtn.focus();
    }
  };

  openBtn.addEventListener('click', () => setExpanded(true));
  closeBtn.addEventListener('click', () => setExpanded(false));

  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setExpanded(false);
    }
  });
}

function initHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

if (typeof document !== 'undefined') {
  initDropdowns();
  initMobileDrawer();
  initHeaderScroll();
}
