# Palette's Journal - Critical Learnings


## 2024-05-23 - Retrofitting Accessibility
**Learning:** Adding keyboard accessibility to mouse-only `div` buttons is most efficiently done by injecting attributes (`tabindex="0"`, `role="button"`) and delegating `keydown` listeners in a centralized `initAccessibility` function rather than modifying every HTML element. This keeps the HTML clean and ensures consistency.
**Action:** Use centralized JS initialization for accessibility attributes on custom interactive lists.
