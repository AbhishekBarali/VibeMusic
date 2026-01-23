## 2024-05-22 - Retrofitting Keyboard Accessibility
**Learning:** Adding keyboard accessibility (Enter/Space support) to custom `div`-based interactive elements requires handling the `Space` scroll prevention explicitly. Also, ensure `aria-pressed` state is synced in both selection and deselection logic, especially when "radio-button" like behavior is implemented manually.
**Action:** When retrofitting legacy code, look for "selection clearing" logic loops and ensure ARIA states are reset there too, not just on the newly selected element.
