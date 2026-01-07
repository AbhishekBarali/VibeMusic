## 2024-05-23 - Dynamic Accessibility Injection
**Learning:** For static sites with heavy DOM manipulation and no framework, injecting accessibility attributes (roles, tabindex, aria) via a central init function and using MutationObservers is cleaner and more robust than sprinkling `setAttribute` calls throughout the logic.
**Action:** Use `initAccessibility()` pattern with `MutationObserver` for adding a11y to legacy/vanilla JS codebases to keep logic centralized and ensuring state sync.
