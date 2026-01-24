## 2026-01-24 - Accessibility Injection for Legacy Code
**Learning:** The codebase heavily utilizes `div` elements for interactive "buttons" without semantic markup. Retrofitting accessibility via a centralized `initAccessibility` function proved effective and less invasive than rewriting HTML structure.
**Action:** When retrofitting accessibility in static sites, check for `div` based interactions first and consider a unified injection strategy for `role`, `tabindex`, and `keydown` listeners to avoid cluttering HTML. Also, watch out for CRLF line endings in legacy JS files.
