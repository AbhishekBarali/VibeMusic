# Palette's Journal

## 2025-01-10 - Project Initiation
**Learning:** This project is a static site without a build system or package manager (no package.json).
**Action:** All verification must be manual or via custom scripts. Standard `pnpm` commands are not available. Focus on Vanilla JS/CSS solutions.

## 2024-05-21 - Dynamic Accessibility Injection
**Learning:** In Vanilla JS apps where content is replaced via `innerHTML`, accessibility attributes (`tabindex`, `role`) and event listeners are lost.
**Action:** Created a centralized `initAccessibility()` function that is called immediately after any DOM injection to restore keyboard navigability.
