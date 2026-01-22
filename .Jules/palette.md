## 2024-05-23 - Accessibility Injection for Static Legacy Code
**Learning:** Static site interactive elements often lack semantic HTML (`<button>`), requiring manual ARIA and keyboard handling injection if refactoring to proper elements isn't feasible/allowed.
**Action:** Inject `role="button"`, `tabindex="0"`, and keydown handlers via a utility function for legacy/static codebases.
