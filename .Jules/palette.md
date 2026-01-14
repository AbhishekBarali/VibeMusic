## 2024-05-21 - The "Div Button" Trap
**Learning:** Complex selectable cards built with `div`s are invisible to keyboard users. While visually appealing, they break the core accessibility promise.
**Action:** When component complexity precludes a simple `<button>`, rigorously apply the "ARIA Button Pattern": `role="button"`, `tabindex="0"`, `aria-pressed`, and Space/Enter key handlers. Better yet, wrap the content in a real `<button>` if layout permits.
