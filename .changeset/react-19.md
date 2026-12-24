---
"@intavia/ui": minor
---

Support React 19, and update all dependencies.

- `react-dom` is now an explicit peer dependency.
- The tailwind preset no longer includes `@tailwindcss/line-clamp`, because `line-clamp-*` utilities are built into `tailwindcss` since v3.3.
- `ComboBox` only emits `null` when the input is cleared if `nullable` is set, same as before.
