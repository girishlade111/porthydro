export function initProjectFilters(): void {
  const root = document.querySelector<HTMLElement>('[data-project-directory]');
  if (!root) return;

  const searchInput = root.querySelector<HTMLInputElement>('[data-project-search]');
  const catButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-category]'));
  const statusButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-status]'));
  const clearBtn = root.querySelector<HTMLButtonElement>('[data-filter-clear]');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-project-card]'));
  const countEl = root.querySelector<HTMLElement>('[data-project-count]');
  const emptyEl = root.querySelector<HTMLElement>('[data-project-empty]');

  let activeCategory = 'all';
  let activeStatus = 'all';

  const normalize = (val: string) => val.toLowerCase().trim();

  const apply = () => {
    const query = normalize(searchInput?.value || '');
    let visible = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category || '';
      const status = card.dataset.status || '';
      const text = normalize(card.dataset.searchText || '');

      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesStatus = activeStatus === 'all' || status === activeStatus;
      const matchesQuery = !query || text.includes(query);

      const show = matchesCat && matchesStatus && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countEl) countEl.textContent = String(visible);
    if (emptyEl) emptyEl.hidden = visible > 0;
  };

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filterCategory || 'all';
      catButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    });
  });

  statusButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStatus = btn.dataset.filterStatus || 'all';
      statusButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    });
  });

  searchInput?.addEventListener('input', apply);

  clearBtn?.addEventListener('click', () => {
    activeCategory = 'all';
    activeStatus = 'all';
    if (searchInput) searchInput.value = '';
    catButtons.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.filterCategory === 'all')),
    );
    statusButtons.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.filterStatus === 'all')),
    );
    apply();
  });
}

if (typeof document !== 'undefined') {
  initProjectFilters();
}
