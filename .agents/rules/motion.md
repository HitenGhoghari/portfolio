---
trigger: model_decision
description: Use the Motion skill for animation work, and never import from framer-motion
---

When a change animates anything — CSS `transition`/`@keyframes`, Motion (`motion`, `motion/react`), a gesture, drag, scroll effect, reveal or page transition — use the `motion` skill first.

Never import from `framer-motion`. The package is `motion` (`motion/react` for React). If a file still imports `framer-motion`, migrate it to `motion/react`.
