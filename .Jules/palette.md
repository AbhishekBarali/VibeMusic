## 2024-05-23 - Keyboard Accessibility for Interactive Divs
**Learning:** Legacy apps using `div`s for selection often miss keyboard support completely. Adding `tabindex="0"`, `role="button"`, and a global `keydown` listener for Enter/Space is a robust pattern to retroactively fix this without refactoring HTML structure.
**Action:** Always verify "clickable" `div` elements are also "focusable" and "activatable" via keyboard. Ensure `aria-pressed` or similar state attributes are synced with visual classes.
