---
id: WW-001
type: task
title: Tweak pegboard hover and hanging-tool animations
feature: launch-polish
parent:
status: todo
model: Gemini 4 Helium (Low)
touches: [site/styles.css, site/index.html]
owner:
branch:
pr:
blocked_on:
created: 2026-12-24
updated: 2026-12-24
---
## Why
Right now hovering a hanging app icon on the Matte Charcoal pegboard does a simple `translateY(-4px)`. Because each icon hangs from a steel top hook with an eyelet, a subtle physical pendulum sway / tactile unhook-and-settle animation will make the pegboard feel genuinely crafted and alive without being cartoony or distracting.

## What
- Refine `.tool-link` / `.tool-tile` hover, focus, and active states in `site/styles.css`:
  - Anchor `transform-origin` right at the top eyelet (`50% 12px`) so hovering triggers a gentle, damped physical swing/tilt (`rotate`) + subtle lift & deepened cast shadow.
  - Keep transitions crisp and understated (zero bouncy cartoon exaggeration).
  - Preserve full `@media (prefers-reduced-motion: reduce)` override so motion-sensitive users get static focus/hover styling.

## Acceptance criteria
- [ ] Hovering or keyboard-focusing each hanging app icon produces a subtle, tactile hanging-tool motion anchored at the peg hook.
- [ ] Active/click state feels responsive and smoothly scrolls to the corresponding app blurb.
- [ ] `prefers-reduced-motion: reduce` disables all sway/transform motion cleanly.
- [ ] Deployed and verified on `https://wait-workshop.bobber205.workers.dev`.

## Verification


## Notes


## Log
- 2026-12-24 (Gemini 4 Neon) Created.
