# Design tokens (default: dark slate + indigo/cyan)

Swap the values in `:root` to change the theme while keeping component styles unchanged.

```css
:root {
  --bg: #0f172a;
  --surface: #1e293b;
  --surface-hover: #334155;
  --border: #475569;
  --text: #f8fafc;
  --text-muted: #94a3b8;
  --accent: #6366f1;
  --accent-hover: #818cf8;
  --x: #38bdf8;
  --o: #fb7185;
  --win: #34d399;
  --win-glow: rgb(52 211 153 / 0.25);
  --radius: 12px;
  --gap: 8px;
  --shadow: 0 10px 30px rgb(0 0 0 / 0.3);
  --focus-ring: 0 0 0 3px rgb(99 102 241 / 0.6);
  --transition: 150ms ease;

  color-scheme: dark;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
```

## Guidelines

- Center the app in the viewport with a max-width card (`min(90vw, 480px)`) and generous padding; size the board with `grid-template-columns: repeat(3, 1fr)`, `grid-template-rows: repeat(3, 1fr)` on a square aspect-ratio container so it scales on mobile and cells never change size when a glyph appears.
- Use `--x` / `--o` for symbol text and a tinted square background on hover; give the winning line a `--win` outline or background.
- Style the status/turn card as a `--surface` panel with a small `--accent` chip for the active player and `aria-live="polite"`; switch its border to `--win` when there is a winner.
- Highlight the winning line's squares with `--win` border/background and a soft `--win-glow` box-shadow. Keep cell size and position constant at all times (no scale/expand on click or hover); animate only color, border, and glow.
- Distinguish primary ("Checkmate") and secondary ("Reset") buttons via `--accent` vs `--surface`, with `:hover`, `:active`, and `:focus-visible` states.
- Animate only transform, background-color, border-color, and box-shadow; disable transitions under `@media (prefers-reduced-motion: reduce)`.
- Existing assets available if useful: `public/favicon.svg`, `public/icons.svg`, `src/assets/hero.png`.
