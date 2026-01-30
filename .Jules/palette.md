## 2024-05-23 - Keyboard Accessibility in Custom Interactive Elements
**Learning:** Custom interactive elements (like divs used as buttons) must have `tabindex="0"`, `role="button"`, and `keydown` listeners for Enter/Space to be accessible. Relying solely on `click` handlers excludes keyboard users.
**Action:** Always verify keyboard navigability for custom components and implement ARIA attributes and keyboard event handlers alongside mouse events.
