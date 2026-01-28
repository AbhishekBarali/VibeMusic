# Palette's Journal

## 2024-10-24 - Accessibility for Custom Interactive Elements
**Learning:** Interactive elements implemented as `div`s are invisible to keyboard users and screen readers unless explicitly patched.
**Action:** When using custom elements, always inject `tabindex="0"`, `role="button"`, and keyboard listeners (Enter/Space) to match native button behavior.

## 2024-10-24 - State Synchronization for ARIA Attributes
**Learning:** Modifying visual classes (e.g., `.selected`) without updating corresponding ARIA attributes (e.g., `aria-pressed`) creates a misleading experience for screen reader users.
**Action:** Always couple visual state changes with semantic attribute updates in the same function.
