# Dark Mode PRD

## Scope

Add dark mode support to the Jekyll site using CSS custom properties, a `<head>` blocking script to prevent FOUC, and a toggle button in the nav. This is the **last** PRD to implement, after `main_prd.md` and `post_prd.md`.

## Approach

- All color tokens from `main_prd.md` become CSS custom properties on `:root`
- Dark overrides live under `[data-theme="dark"]`
- System preference respected by default; `localStorage` overrides on toggle
- SVG sun/moon icons for the toggle (no emoji)

---

## Dark Mode Color Map

| Token | Light | Dark |
|-------|-------|------|
| `--primary` | `#004532` | `#8bd6b6` |
| `--background` | `#f7f9fb` | `#121416` |
| `--on-surface` | `#191c1e` | `#e4e6e8` |
| `--on-surface-variant` | `#3f4944` | `#bfc9c2` |
| `--secondary` | `#496458` | `#afcdbe` |
| `--tertiary` | `#652925` | `#ffb3ac` |
| `--surface-container-low` | `#f2f4f6` | `#1a1d1f` |
| `--surface-container-highest` | `#e0e3e5` | `#2a2d2f` |
| `--surface-container-lowest` | `#ffffff` | `#141719` |
| `--outline-variant` | `#bec9c2` | `#444944` |

---

## Implementation Checklist

| # | File | What it does |
|---|------|-------------|
| 1 | `assets/css/style.css` | Replace all hardcoded colors with `var(--token)`. Add `[data-theme="dark"]` block with dark tokens. |
| 2 | `_includes/fouc-prevent.html` | Inline `<script>` in `<head>` — reads `localStorage` or `prefers-color-scheme`, sets `data-theme` before paint |
| 3 | `assets/js/dark-mode.js` | Toggle click handler: swaps `data-theme`, saves to `localStorage`, updates SVG icon |
| 4 | `_layouts/default.html` | Include `fouc-prevent.html` in `<head>`. Add toggle button in nav. Load `dark-mode.js` before `</body>`. |
| 5 | `assets/css/syntax.css` | Regenerate or override Rouge theme for dark mode (or use a theme that works on both) |
| 6 | Test | Toggle light/dark, refresh page (no flash), test on all pages (home, about, blog, post) |

---

## Layout Impact (Nav Toggle)

```
┌──────────────────────────────────────────────┐
│  Home | About | Blog            [🌙 toggle] │
└──────────────────────────────────────────────┘
```

Toggle sits at the far right of the existing nav. SVG sun/moon icon. Space Grotesk label styling on hover.

### Toggle Button HTML

```html
<button id="dark-mode-toggle" aria-label="Toggle dark mode">
  <!-- Sun icon (shown in dark mode) -->
  <svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
  <!-- Moon icon (shown in light mode) -->
  <svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
</button>
```

---

## Updated File Structure

```text
assets/
├─ css/
│  ├─ style.css            ← UPDATED (CSS variables)
│  └─ syntax.css           ← UPDATED (dark overrides)
└─ js/
   └─ dark-mode.js         ← NEW

_includes/
└─ fouc-prevent.html       ← NEW
```

---

## Acceptance Criteria

- [ ] All colors use CSS custom properties (no hardcoded values)
- [ ] Dark mode tokens applied under `[data-theme="dark"]`
- [ ] Toggle button in nav switches themes
- [ ] `localStorage` persists choice across sessions
- [ ] System `prefers-color-scheme` respected on first visit
- [ ] No FOUC (flash of unstyled content) on page load
- [ ] Dark mode works on all pages: home, about, blog, post
- [ ] Code syntax highlighting readable in dark mode
- [ ] Design maintains editorial aesthetic in both themes
