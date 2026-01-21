# Palette's Journal

## 2026-01-21 - Non-Semantic Interactive Elements
**Learning:** This application heavily relies on `div` elements for interactive choices (classes `.selectable`, `.selectable-option`, `.abstract-shape`) without native keyboard support or semantics.
**Action:** When adding new interactive elements, ensure `role="button"`, `tabindex="0"`, and `aria-pressed` are injected, along with proper `keydown` listeners for Enter/Space, as `script.js` manages this manually.
