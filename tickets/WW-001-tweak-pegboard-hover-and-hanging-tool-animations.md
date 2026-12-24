---
id: WW-001
type: task
title: Tweak pegboard hover and hanging-tool animations
feature: launch-polish
parent:
status: done
model: Gemini 4 Helium (Low)
touches: [site/styles.css, site/index.html]
owner: Gemini 4 Neon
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
- [x] Hovering or keyboard-focusing each hanging app icon produces a subtle, tactile hanging-tool motion anchored at the peg hook.
- [x] Active/click state feels responsive and smoothly scrolls to the corresponding app blurb.
- [x] `prefers-reduced-motion: reduce` disables all sway/transform motion cleanly.
- [x] Deployed and verified on `https://waitworkshop.com` and `https://wait-workshop.bobber205.workers.dev`.

## Verification
- Anchored `.tool-tile` at `transform-origin: 50% 13px` (eyelet center) while keeping `.tool-hook` stationary, added damped `tool-pendulum` sway on hover/focus, tactile press-in `:active` state, and subtle `:target` glow on the linked blurb.
- Deployed live and verified HTTPS response.


## Notes


## Log
- 2026-12-24 (Gemini 4 Neon) Created.
- 2026-12-24 (Gemini 4 Neon) Added eyelet-pivoted pendulum hover sway, tactile active press, and :target blurb glow (respecting prefers-reduced-motion)
