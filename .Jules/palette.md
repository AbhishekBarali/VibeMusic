## 2024-05-22 - Keyboard Accessibility for Interactive Divs
**Learning:** Custom interactive elements (like divs used as buttons) must have `tabindex="0"`, `role="button"`, and keyboard event listeners (Enter/Space) to be accessible. Visual focus indicators are also required.
**Action:** When creating custom selection UI, always pair `click` listeners with `keydown` listeners and ensure semantic attributes are present.
