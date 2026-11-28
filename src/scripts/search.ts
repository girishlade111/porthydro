export function initJournalSearch(): void {
  const root = document.querySelector<HTMLElement>('[data-journal-index]');
  if (!root) return;

  const searchInput = root.querySelector<HTMLInputElement>('[data-journal-search]');
  const catButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-journal-category]'));
  const sortButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-journal-sort]'));
  const listEl = root.querySelector<HTMLElement>('[data-journal-list]');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-article-card]'));
  const emptyEl = root.querySelector<HTMLElement>('[data-journal-empty]');

  let activeCategory = 'all';
  let activeSort: 'newest' | 'oldest' = 'newest';

  const normalize = (str: string) =>
    str
      .normalize('NFKC')
      .toLowerCase()
      .trim();

  const apply = () => {
    const query = normalize(searchInput?.value || '');
    let visible = 0;

    const sorted = [...cards].sort((a, b) => {
      const ta = Number(a.dataset.publishedTs || 0);
      const tb = Number(b.dataset.publishedTs || 0);
      return activeSort === 'newest' ? tb - ta : ta - tb;
    });

    sorted.forEach((card) => {
      if (listEl) listEl.appendChild(card);
      const cat = card.dataset.category || '';
      const haystack = normalize(card.dataset.searchText || '');
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (emptyEl) emptyEl.hidden = visible > 0;
  };

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.journalCategory || 'all';
      catButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    });
  });

  sortButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSort = (btn.dataset.journalSort as 'newest' | 'oldest') || 'newest';
      sortButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    });
  });

  searchInput?.addEventListener('input', apply);
}

if (typeof document !== 'undefined') {
  initJournalSearch();
}
