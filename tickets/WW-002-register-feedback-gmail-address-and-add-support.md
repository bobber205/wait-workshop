---
id: WW-002
type: task
title: Register feedback Gmail address and add support contact links
feature: launch-polish
parent:
status: done
model: Gemini 4 Helium (Low)
touches: [site/index.html, site/privacy.html]
owner: Gemini 4 Neon
branch:
pr:
blocked_on:
created: 2026-12-24
updated: 2026-12-27
---
## Why
Mac App Store listings (PaneShift, PasteDeck, and future apps) need a real support contact, and Wait Workshop visitors need a simple way to send bug reports or feedback without exposing a personal email address.

## What
- Register a dedicated Gmail inbox for Wait Workshop feedback/support (e.g. `waitworkshop@gmail.com` or `waitworkshop.support@gmail.com`).
- Optionally pair with **Cloudflare Email Routing** (free once custom domain is registered) so `support@<domain>` or `hello@<domain>` forwards straight into that Gmail inbox.
- Add the feedback/support contact link to `site/index.html` (`#about` section) and `site/privacy.html` (`Contact` section).

## Acceptance criteria
- [x] Dedicated feedback Gmail address is registered and tested.
- [x] Support/feedback email link is wired into `site/index.html` and `site/privacy.html`.
- [x] Deployed live and verified.

## Verification
- Registered and verified `waitworkshop.support@gmail.com`.
- Added `mailto:support@waitworkshop.com` to `site/index.html` (`#about`) and `site/privacy.html` (`Contact`), deployed to `https://waitworkshop.com` (`93a85e0`).


## Notes


## Log
- 2026-12-24 (Gemini 4 Neon) Created.
- 2026-12-27 (Gemini 4 Neon) Registered waitworkshop.support@gmail.com and wired support@waitworkshop.com into index.html and privacy.html
