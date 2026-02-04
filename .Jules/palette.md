# Palette's Journal

## 2024-05-21 - Keyboard Accessibility in Interactive Divs
**Learning:** Custom interactive elements (like mood cards and option selectors) built with `div`s often lack native keyboard accessibility, making the app unusable for keyboard-only users.
**Action:** Always inject `role="button"`, `tabindex="0"`, and `keydown` listeners (Enter/Space) when upgrading static elements to interactive ones. Use `aria-pressed` to communicate state.

## 2024-05-21 - State Reset Synchronization
**Learning:** When resetting the visual state of a component (e.g., removing `selected` classes on a "Retake Quiz" action), it is easy to forget to reset the corresponding ARIA attributes (`aria-pressed`), leaving the accessibility tree out of sync with the visual UI.
**Action:** Always bundle visual class removals with ARIA attribute resets in the same logic block.
