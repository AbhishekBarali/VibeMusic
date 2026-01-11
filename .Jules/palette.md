## 2026-01-11 - Custom Animations & Vestibular Issues
**Learning:** Custom CSS keyframe animations (like `pulse`, `wave`) bypass OS-level reduced motion preferences if not explicitly handled, causing accessibility issues for users with vestibular disorders.
**Action:** Always wrap custom movement animations in a `prefers-reduced-motion: no-preference` query or provide a override in a `reduce` query.
