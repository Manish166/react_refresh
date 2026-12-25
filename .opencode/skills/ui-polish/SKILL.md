---
name: UI Polish
description: Enhance the tic_tac_toe UI look and feel, visual design, layout, and styling
---

## Scope

Use for visual/UX improvements to this React + TypeScript + Vite+ app. Confirmed direction: **dark modern** (slate + indigo/cyan tokens in `references/design-tokens.md`), with a winning-line highlight, color/border/glow transitions only, a status/turn card, and a responsive mobile layout. Cell geometry must stay fixed throughout its lifecycle — no scale, expand, or position animation on click or hover. Game state and rules in `src/App.tsx` stay presentation-only unless the user asks for behavior changes (win detection is currently manual via the "Checkmate" button).

## Workflow

1. Read `src/index.css`, `src/App.tsx`, `src/components/Square.tsx`, and `index.html` before editing. `src/index.css` is the only stylesheet; no CSS framework or component library is installed, so use plain CSS and custom properties.
2. Read `references/design-tokens.md` for the palette, type, spacing, and motion defaults. Swap token values there to change the visual direction without rewriting component styles.
3. Keep visual enhancements derived from existing state: compute the winning line purely for styling from `squares` + `winnerSymbol`, and do not add auto-win or draw logic without approval.
4. Clean up the tutorial-era `.square` CSS: `float: left`, negative margins, and fixed `60px` sizes conflict with the `.board` grid. Use grid gap and a responsive square container. Set both `grid-template-columns` and `grid-template-rows` to `repeat(3, 1fr)` and give `.square` `height: 100%`, `padding: 0`, `line-height: 1`, `min-height: 0` — otherwise implicit `auto` rows grow when the first X/O glyph appears, which looks like the cell expanding on click.
5. Preserve or improve keyboard and accessibility basics: visible `:focus-visible` ring, distinct X/O colors plus text, `aria-live` on the next-player/winner status card, sufficient contrast, and `@media (prefers-reduced-motion: reduce)` for transitions.
6. Verify from `tic_tac_toe/`:
   - `vp check --fix` — oxfmt/Oxlint config lives in `vite.config.ts`; type-aware linting and `react/only-export-components` warn are enabled.
   - `vp run build` — runs `tsc -b && vp build` (plain `vp build` skips typechecking).
   - `vp dev` for a visual check. There are no test files yet, so `vp test` exits 1 with "No test files found".

Keep new components in `src/components/`, import `defineConfig` from `vite-plus` in `vite.config.ts`, and never import from `vitest` or `vite` directly (`vite-plus/prefer-vite-plus-imports` is an error).
