## 2026-01-18 - Retrofitting Accessibility on Interactive Divs
**Learning:** Adding `role="button"` and `tabindex="0"` dynamically allows retrofitting accessibility onto existing `div`-based interactive elements without altering HTML structure or CSS significantly. Ensuring `aria-pressed` state is synchronized with visual selection provides critical feedback for screen readers.
**Action:** When working with legacy codebases using `div` for buttons, prefer injecting accessibility attributes via script to minimize regression risks while maximizing impact.
