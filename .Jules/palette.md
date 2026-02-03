## 2024-05-22 - Dynamic A11y Injection Pattern
**Learning:** In legacy static sites using non-semantic divs for interactivity, rewriting HTML can be high-friction. Injecting `role="button"`, `tabindex="0"`, and event listeners via a centralized `initAccessibility()` function is a robust, low-impact pattern.
**Action:** Default to programmatic A11y retrofitting for vanilla JS apps to maintain separation of concerns.
