## 2024-05-23 - Keyboard Accessibility for Custom Interactive Elements
**Learning:** Custom `div`-based interactive elements (like the genre cards) were completely inaccessible to keyboard users. Adding `tabindex="0"`, `role="button"`, and a global `keydown` listener for Enter/Space was necessary to restore basic accessibility. ARIA states (`aria-pressed`) must be managed in sync with visual classes.
**Action:** When creating custom interactive components, always include `initAccessibility` logic or similar to inject semantic attributes and keyboard handlers if they are not native buttons.
