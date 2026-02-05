## 2024-05-21 - Accessible Interactivity
**Learning:** Static sites often use `div` elements for custom interactive components (like mood boards) but neglect keyboard accessibility. Adding `click` listeners is insufficient; `tabindex="0"`, `role="button"`, and `keydown` listeners (Enter/Space) are required.
**Action:** When auditing interactivity, always verify if `div` based buttons can be focused and activated via keyboard. Ensure visual focus indicators are present.

## 2024-05-21 - State Synchronization
**Learning:** Visual state changes (e.g., adding a `.selected` class) must be mirrored by ARIA attributes (e.g., `aria-pressed="true"`) in the same logic block. Missing this desynchronizes the screen reader experience from the visual experience.
**Action:** Always verify that state-modifying functions update both the visual class and the corresponding ARIA attribute explicitly.
