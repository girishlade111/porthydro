# Design System Documentation

## Editorial Architecture

The visual system pairs dark architectural hero/summary sections (`--surface-dark`) with warm alabaster content bands (`--surface-ivory`), hairline borders (`--border-subtle`), high-contrast ink tokens, and amber accent highlights (`--color-accent`). No native `<select>` elements, no one-sided colored callout borders, and no Tailwind CSS are used.

## Typography

- **Display**: `Bodoni Moda` (`--font-display`) for high-contrast editorial headings.
- **UI and Body**: `Manrope` (`--font-sans`) for Latin/Portuguese/French, `Noto Sans` for Cyrillic, and `Noto Sans JP` / `Noto Sans SC` / `Noto Sans KR` for CJK locales.
- **Technical Metadata**: `IBM Plex Mono` (`--font-mono`) for labels, stacks, and status indicators.

## CSS Architecture

Styles under `src/styles/` are organized cleanly by responsibility:

- `tokens.css` & `themes.css`: Light and dark semantic CSS custom properties (`[data-theme="light"]`, `[data-theme="dark"]`).
- `reset.css`, `typography.css`, `layout.css`, `base.css`: Mobile-first grid, container widths (`320px` up to `1440px`), and prose measures.
- `components.css`, `markdown.css`, `motion.css`, `accessibility.css`, `utilities.css`: Interactive states (hover, focus-visible, active, aria-pressed), keyboard menus, TOC styling, and `prefers-reduced-motion` fallbacks.
