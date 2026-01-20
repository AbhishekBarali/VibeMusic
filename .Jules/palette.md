## 2024-10-24 - Custom Interactive Elements
**Learning:** Custom interactive elements (like `div`s used as buttons) must have `role="button"`, `tabindex="0"`, and proper `keydown` handlers (Enter/Space) to be accessible. Visual-only "buttons" exclude keyboard and screen reader users completely.
**Action:** Always verify keyboard navigability for any custom UI component. Use native `<button>` where possible, or inject accessibility attributes via JS if design requires non-standard elements.
