function initCopyButtons(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copyText || '';
      const copiedLabel = btn.dataset.copiedLabel || 'Copied';
      const originalLabel = btn.dataset.originalLabel || btn.textContent || 'Copy';
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = copiedLabel;
        window.setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1800);
      } catch {
        // Fallback ignored cleanly when clipboard permissions are unavailable
      }
    });
  });
}

function initCodeBlockCopy(): void {
  const prose = document.querySelector<HTMLElement>('[data-article-body]');
  if (!prose) return;
  const copyLabel = prose.dataset.copyLabel || 'Copy';
  const copiedLabel = prose.dataset.copiedLabel || 'Copied';

  prose.querySelectorAll('pre').forEach((pre) => {
    if (pre.parentElement?.classList.contains('code-block-wrapper')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';
    pre.parentNode?.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = copyLabel;
    btn.setAttribute('aria-label', copyLabel);

    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code')?.textContent || pre.textContent || '';
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = copiedLabel;
        window.setTimeout(() => {
          btn.textContent = copyLabel;
        }, 1800);
      } catch {
        // Clipboard access failed
      }
    });

    wrapper.appendChild(btn);
  });

  // Add accessible heading anchor links
  prose.querySelectorAll('h2[id], h3[id], h4[id]').forEach((heading) => {
    if (heading.querySelector('.heading-anchor')) return;
    const anchor = document.createElement('a');
    anchor.className = 'heading-anchor';
    anchor.href = `#${heading.id}`;
    anchor.textContent = '#';
    anchor.setAttribute('aria-label', heading.textContent || heading.id);
    heading.appendChild(anchor);
  });

  // Wrap tables for horizontal mobile scrolling
  prose.querySelectorAll('table').forEach((table) => {
    if (table.parentElement?.classList.contains('table-scroll')) return;
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    table.parentNode?.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
}

if (typeof document !== 'undefined') {
  initCopyButtons();
  initCodeBlockCopy();
}
