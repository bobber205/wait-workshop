---
id: WW-003
type: task
title: Register waitworkshop.com on Cloudflare Registrar and wire custom domain + email routing
feature: launch-polish
parent:
status: done
model: Gemini 4 Helium (Low)
touches: [tools/release/wrangler.jsonc, deploy, site/index.html, site/privacy.html]
owner: Gemini 4 Neon
branch:
pr:
blocked_on:
created: 2026-12-24
updated: 2026-12-27
---
## Why
`waitworkshop.com` is available and costs ~$11.17/yr flat (at-cost, zero markup, free WHOIS privacy) on **Cloudflare Registrar**. Registering it directly on Cloudflare gives us a clean custom domain for the Mac App Store marketing/privacy URLs (`https://waitworkshop.com`, `https://waitworkshop.com/privacy.html`), one-click Cloudflare Workers routing, and free **Cloudflare Email Routing** (`support@waitworkshop.com` → feedback Gmail from `WW-002`).

## What
- Register **`waitworkshop.com`** on **Cloudflare Registrar** (~$11.17/yr, free WHOIS privacy).
- Attach `waitworkshop.com` (and `www.waitworkshop.com` redirect) as a Custom Domain on the `wait-workshop` Cloudflare Worker in `tools/release/wrangler.jsonc` and update `deploy` health-check URL.
- Enable **Cloudflare Email Routing** to forward `support@waitworkshop.com` (and optionally `hello@waitworkshop.com`) to the feedback Gmail inbox from `WW-002`.
- Update canonical/support links in `site/index.html`, `site/privacy.html`, and PaneShift/PasteDeck App Store Connect metadata to use `https://waitworkshop.com` and `support@waitworkshop.com`.

## Acceptance criteria
- [x] `waitworkshop.com` is registered on Cloudflare Registrar.
- [x] `https://waitworkshop.com` and `https://waitworkshop.com/privacy.html` serve the `wait-workshop` Worker over HTTPS with valid TLS.
- [x] `support@waitworkshop.com` forwards cleanly via Cloudflare Email Routing to the feedback Gmail inbox (`WW-002`).
- [x] `tools/release/wrangler.jsonc`, `deploy`, and site links are updated and deployed cleanly.

## Verification
- `dig +short MX waitworkshop.com @1.1.1.1` returns `route1/2/3.mx.cloudflare.net.` and SPF `v=spf1 include:_spf.mx.cloudflare.net ~all`.
- Verified `waitworkshop.support@gmail.com` as Destination address and saved `support@waitworkshop.com` → `waitworkshop.support@gmail.com` routing rule in Cloudflare Email Routing.
- `https://waitworkshop.com` and `https://waitworkshop.com/privacy.html` serve HTTP/2 200 with `mailto:support@waitworkshop.com`.


## Notes


## Log
- 2026-12-24 (Gemini 4 Neon) Created.
- 2026-12-27 (Gemini 4 Neon) Registered waitworkshop.com on Cloudflare Registrar, wired custom domain + HTTPS, and enabled Cloudflare Email Routing (support@waitworkshop.com -> waitworkshop.support@gmail.com)
