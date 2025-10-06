# Theming Strategy

This project uses PrimeNG Lara presets for both light and dark modes to ensure a consistent enterprise look.

## Active Themes
- Light: `lara-light-blue`
- Dark: `lara-dark-blue`

Older themes like `vela-blue` are not mixed in to avoid visual inconsistencies (different token structures and surface scaling).

## Theme Switching
`ThemeService` swaps the stylesheet under `assets/themes/<theme>/theme.css` and toggles an optional `app-dark` class on `<html>` (currently only for custom future tweaks; not required for Lara itself).

## Tailwind Usage Guidelines
- Use Tailwind utilities for layout (flex, grid, spacing, sizing, typography, responsive) only.
- Avoid Tailwind color classes for backgrounds/text on PrimeNG component surfaces; rely on Prime tokens instead.
- If a custom accent is needed, create a small utility class that maps to Prime tokens (e.g. `.badge-primary`).

## Helper Classes
- `.app-surface`: Light -> `--p-surface-0`; Dark -> `--p-surface-900` (background container).
- `.text-secondary`: Uses `--p-text-color-secondary`.
- `.badge-primary`: Uses `--p-primary-color` / `--p-primary-contrast-color`.

## Adding a New Accent Color
Use Prime token utilities instead of hard-coded hex:
```scss
.my-accent { background: var(--p-indigo-500); }
```
Or redefine primary palette via a custom preset with `definePreset` when needed.

## Optional Vela Fallback
If you *must* revert to the older dark theme:
1. Change `darkTheme` in `ThemeService` to `vela-blue`.
2. Ensure `vela-blue` folder is still copied to `assets/themes/` (glob already does this).
3. Expect slight differences in surface depths and spacing.

## Future Customization
For deeper branding:
- Create `mypreset.ts` using `definePreset(Lara, { semantic: { primary: { ... }}})`.
- Provide it via `providePrimeNG({ theme: { preset: MyPreset }})` in the Angular bootstrap (`main.ts` or standalone config).

## Troubleshooting
- MIME type errors usually mean a stylesheet path points into `node_modules` instead of the copied `assets/themes`.
- If colors look inconsistent, check that no legacy `bg-neutral-*` or `text-neutral-*` classes remain on surface containers.

