# Palette's Journal

## 2024-05-22 - Keyboard Accessibility in Static Apps
**Learning:** Static sites often rely on `div` click handlers, completely ignoring keyboard users. Injecting accessibility attributes via JS is a cleaner pattern than cluttering HTML when you can't use a component framework.
**Action:** Always check `tabindex` on "clickable" divs. If it's missing, the element is invisible to keyboard users.
