## 2024-05-23 - Accessibility First for Custom Interactions
**Learning:** Custom interactive elements (divs acting as buttons) often get implemented without keyboard support, excluding users who rely on tab navigation.
**Action:** Always check for `tabindex` and `role="button"` on non-native interactive elements. Add `keydown` listeners for Enter/Space to mirror click behavior.
