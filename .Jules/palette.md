# Palette's Journal - Critical UX/A11y Learnings

## 2024-05-23 - Keyboard Accessibility in Interactive Lists
**Learning:** Interactive div-based lists (like quiz options) often lack native keyboard support, requiring manual `tabindex="0"`, `role="button"`, and `keydown` listeners for Enter/Space.
**Action:** When creating custom selectable lists, always implement a reusable accessibility initializer that adds these attributes and listeners dynamically to avoid repetitive HTML attributes.

## 2024-05-24 - Semantic State Synchronization
**Learning:** Visual state (CSS classes) and Semantic state (ARIA attributes) can easily drift apart in vanilla JS if not updated atomically.
**Action:** Encapsulate state changes (visual + semantic) in a single helper function rather than toggling classes and attributes separately in event handlers.
