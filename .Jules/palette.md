## 2024-05-22 - Interactive Div Accessibility
**Learning:** The application frequently uses `div` elements with `.selectable` classes as buttons but lacks native button semantics (`role="button"`, `tabindex="0"`) and keyboard support.
**Action:** When working on interactive components in this repo, always check for and inject `role="button"`, `tabindex="0"`, and `keydown` listeners if they are missing, or convert them to `<button>` elements if feasible.
