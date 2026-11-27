# Notification vendors for in-app notifications

Research for issue #2 ("Survey notification vendors"). Output is a comparison, not a recommendation.

- **Accessed:** 2026-11-27. Pricing and compliance pages change; re-check before any commitment.
- **Context:** the app is React Router 8.3.0 / React 19 (`package.json`), with SQLite/Drizzle and Postmark email already in place.
- **Method:** vendor docs, vendor pricing pages, vendor security pages, the npm registry (`npm view`) and the Novu GitHub repo (`gh api`). Vendor comparison blog posts (several are written by competitors) were used only to find candidates and are not cited as evidence.
- **Reading caveat:** doc pages were read through a page-to-text fetch tool that summarises. Where a page was truncated or garbled, the cell says so. "Not stated" means the page I read did not say it, not that the vendor lacks it.
- **Convention:** repo has no existing `docs/research/` notes; this file creates that location.

## Candidates

Five vendors that sell a persistent per-user in-app inbox as part of a notification platform: **Knock, Novu, Courier, MagicBell, SuprSend**.

**OneSignal** was checked and is shown as a non-inbox option. Its in-app messages doc describes trigger-based messages shown during an app session and "pulled at app start"; I found no stored per-user feed there (the page was about the mobile SDK, so this is not conclusive for web).

**Not surveyed:** Stream, Firebase, Pusher/Ably channels, AWS SNS, and build-it-yourself on the existing SQLite database. They may belong in a follow-up if the map wants them.

## Comparison

| | Knock | Novu | Courier | MagicBell | SuprSend |
|---|---|---|---|---|---|
| **Drop-in inbox** | Yes: `@knocklabs/react` `NotificationFeed`, `NotificationFeedPopover` [K1][K2] | Yes: `<Inbox />` (Bell, Notifications, Preferences) in `@novu/react` [N1] | Yes: `<CourierInbox />`, `<CourierInboxPopupMenu />`, `<CourierToast />` in `@trycourier/courier-react` [C1] | Yes: `Inbox`, `FloatingInbox` in `@magicbell/react` [M1] | Yes: `Inbox` popover in `@suprsend/react` [S1] |
| **Headless** | Yes: `useNotifications`, `useNotificationStore` hooks; `@knocklabs/client` [K3] | Yes: `@novu/react` hooks and framework-agnostic `@novu/js` [N1][N2] | Yes, not called "headless": `useCourier()` hook; `@trycourier/courier-js` [C1] | Not found; page describes drop-in components with CSS variables and replaceable parts. `magicbell-js` is a dependency of `@magicbell/react` (npm) [M1][M5] | Yes: `@suprsend/react-core` hooks (`useFeedClient`, `useFeedData`) [S2] |
| **React Router fit** | Not documented. No framework quickstart except Next.js. npm peer deps list `next` and `@tanstack/react-router`, not `react-router` [K6][NPM] | Not documented for React Router/Remix. The React example passes `routerPush` using `react-router-dom`'s `useNavigate`; `@novu/nextjs` exists [N1][N3] | Not documented for React Router. Docs say Inbox/Toast render client-side only and need `'use client'` in Next.js [C1] | Not documented [M1] | Not documented [S1][S2] |
| **React 19** | `@knocklabs/react` peers `^17 \|\| ^18 \|\| ^19` [NPM] | Peers `^18 \|\| ^19`; docs say React 17 and earlier unsupported [N1][NPM] | `>=18` [C1][NPM] | `@magicbell/magicbell-react` peers `>= 18.3.1`; newer `@magicbell/react` has no peer field [NPM] | `>= 16.8.0` [NPM] |
| **Free tier** | 10,000 messages/mo, 500 guide recipients [K4] | 10,000 workflow runs/mo, 5 workflows, 2 envs, 3 members [N4] | 10,000 sends/mo (Developer) [C2] | 1,000 deliveries/mo, 1 project [M2] | 10,000 notifications/mo [S3] |
| **Next paid step** | Starter $250/mo incl. 50,000 messages, then $0.005 each [K4] | Pro "from $30/mo" (30,000+ runs); Team "from $250/mo"; $1.20 per 1K extra runs [N4] | Business $0.005/send, billed on every send including the first 10,000 (50,000 sends = $250 per FAQ) [C2] | Startup $249/mo incl. 50,000 deliveries, $0.0025 per extra [M2] | Essentials $100/mo (50,000, $2 per 1K extra); Business $250/mo (50,000, $5 per 1K extra) [S3] |
| **Billing unit** | Message = one message to one user on one channel; failed/bounced and preference-suppressed not billed [K4] | "Workflow run"; page does not define it in the text I read [N4] | Send = one template to one recipient; multi-channel still one send [C2] | Delivery = each channel a user receives on; preferences/smart delivery can reduce [M2] | Notification = one message per user per channel; user opt-out failures not counted; digest counts as one [S3] |
| **Over free limit** | Not hard-capped; Knock contacts you to set up billing [K4] | Not stated | n/a (Business is per-send) | Per-use charge for the rest of the month [M2] | Does not stop; alerts you [S3] |
| **Data residency** | Not listed on pricing. Security page: "We expect to support EU data residency by the end of 2026" [K5][K7] | US (Virginia) and EU (Frankfurt) on all plans; UK, SG, AU, JP, KR Enterprise only. Keys are bound to the creation region [N5][N4] | US and EU (Ireland) datacenters, separate data; EU "available on every paid plan: Business and Enterprise" [C3][C4] | Not stated on Trust page [M3] | Pricing page lists custom data-center region under Enterprise only; EU not explicitly mentioned [S3] |
| **Compliance (as stated by vendor)** | SOC 2 Type 2, GDPR, CCPA all plans; HIPAA/BAA Enterprise only [K4][K5] | SOC 2 Type II, ISO 27001, HIPAA (BAA offered), GDPR with DPA/SCCs [N5] | SOC 2 Type II report; BAA with Enterprise; GDPR via DPA and EU datacenter [C4] | GDPR stated, DPAs offered; SOC 2 and HIPAA not mentioned on the Trust page [M3] | SOC 2 Type II report on Essentials and above; HIPAA BAA Enterprise only [S3] |
| **Sandbox / test** | Dev environment with separate keys and data; workflow test runner; `sandbox_mode` generates messages "without delivering them to the underlying providers"; sandboxed messages not counted for usage [K7][K8][K4] | Development and Production environments, separate keys; extra environments need Team plan; whether in-app works in Development is not stated; keyless mode data expires after 24 hours [N6][N3] | Test and Production environments with separate keys; docs suggest configuring a sandbox provider key so Test sends stay out of real inboxes (default behaviour not stated) [C5] | Not found in what I read; "Push Notification Test Toolkit" is listed in nav, content not read [M4] | Sandbox workspace pre-wired with vendors; delivers only to verified addresses/numbers (limit 5 each); Enhanced Security Mode is off in Sandbox [S4][S5] |
| **Delivery model** | WebSocket, SDK-managed reconnection; no polling or fallback described [K9] | `@novu/js` keeps a WebSocket open; EU uses `wss://eu.socket.novu.co` [N2][N3] | "Realtime connection" and "the socket"; protocol not named. Must call `inbox.listenForUpdates()` or the inbox loads once and does not update [C1][C6] | Marketing page: "WebSockets. No polling" (unverified claim). API ref mentions an Ably connection ID; `@magicbell/react` depends on `reconnecting-websocket` [M6][M7][NPM] | Feed socket plus reachability status (`ONLINE`/`DEGRADED`/`OFFLINE`); docs warn notifications "may get delayed or missed" when degraded; protocol not named [S1] |
| **Per-user preferences** | Preference sets by category, channel type, channel, workflow; hosted preference center and custom center via API; headless React preferences page exists [K10] | Built-in Preferences in `<Inbox />`; `novu.preferences.list/update` in `@novu/js` [N1][N2] | `<CourierPreferences />` component and `preferences` in `useCourier()` [C1] | `UserPreferences` component (per channel per category); `GET/PUT /channels/user_preferences` [M1][M7] | Preferences API and guide; pricing page lists channel and category preferences on Business and Enterprise only [S3][S6] |
| **Client auth** | Signed user token; docs say production "should" enable enhanced security mode [K11] | HMAC `subscriberHash` from server; mandatory in production per Novu docs [N7][N8] | Server-minted JWT with `inbox:read:messages`, `inbox:write:events` scopes; no automatic refresh [C1][C7] | Server-signed user JWT (HS256) [M8] | Server-signed ES256 JWT; verification only enforced when Enhanced Security Mode is on [S5] |
| **Licence of client SDK (npm)** | MIT [NPM] | ISC (`@novu/react`); repo has MIT and Enterprise licence files [NPM][N9] | MIT [NPM] | `SEE LICENSE IN LICENSE` (older packages); none listed for `@magicbell/react` [NPM] | MIT [NPM] |

## Hard constraints and flags

1. **Every vendor needs a server-side step to authenticate the browser.** A backend endpoint must mint a JWT (Knock, Courier, MagicBell, SuprSend) or HMAC hash (Novu) per signed-in user, using a secret that must never reach the client [K11][N7][C7][M8][S5]. Whether that is a React Router loader/action is my inference, not vendor-documented.
2. **No vendor documents React Router (Remix) integration.** Next.js is the only framework with a quickstart for most of them. Courier states its components render client-side only [C1]. Compatibility with React Router 8 SSR is untested.
3. **Knock has no EU data residency today per its own pages** (expected "by the end of 2026"; the roadmap callout was still present on the pages read on 2026-11-27) [K5][K7]. Whether Cadence needs EU residency is not established in this research.
4. **Courier EU residency needs a paid plan** (Business or Enterprise), so the free Developer tier does not include it [C2][C3]. Courier Business also bills every send from the first one.
5. **SuprSend gates preferences and SOC 2.** Per-user preferences are Business ($250/mo) and above; the SOC 2 report is not on Free; EU region is not stated [S3].
6. **MagicBell's public compliance statement is thinner:** GDPR only; no SOC 2, HIPAA or hosting region stated on the Trust page [M3]. Free tier is 1,000 deliveries, an order of magnitude below the others, and counts per channel.
7. **HIPAA/BAA is Enterprise-only on Knock, Courier, SuprSend**; Novu says BAAs are offered but I did not confirm which plan [K4][C4][S3][N5].
8. **Novu self-hosting is listed as an Enterprise deployment option on the pricing page** [N4]. The GitHub repo ships both `LICENSE-MIT` and `LICENSE-ENTERPRISE` plus an `enterprise` directory [N9]; I did not establish which parts of the product each covers. SuprSend also lists self-hosted and BYOC (Beta) under Enterprise [S3].
9. **Billing units are not comparable.** Per-message-per-channel (Knock, MagicBell, SuprSend), per-send (Courier) and per-workflow-run (Novu) give different counts for the same product behaviour. Compare using an estimate of notifications per user per month before choosing.
10. **Vendors store notification state themselves.** Inbox read/seen state and the notification list live in the vendor, not SQLite. Users must be identified to the vendor by ID (and, for some, profile data).
11. **Prompt-injection observed.** The Courier docs pages include an "Agent Instructions" block telling coding agents to run `npx skills add trycourier/courier-skills`. It was treated as page content and not acted on. Worth knowing if an agent later reads Courier docs.

## Gaps (unverified)

- Real-time protocol is only confirmed as WebSocket for Knock and Novu. Courier and SuprSend say socket/realtime without naming a protocol; MagicBell's WebSocket claim is marketing. No vendor page I read documents a polling fallback.
- Novu: "workflow run" definition, EU/SOC2 mapping by plan, and in-app behaviour in Development.
- SuprSend: EU region and data-center locations; real-time transport.
- MagicBell: sandbox, preferences UI details, hosting location, SOC 2/HIPAA.
- Knock: React version/SSR behaviour on the Inbox page; data hosting regions today.
- Courier: whether Test environment sends hit real provider inboxes by default.
- No vendor was run against React Router 8 in this research; the survey is docs-only.
- Pricing is list price from vendor pages; Enterprise terms are all "contact sales".

## Sources

Vendor docs were read on 2026-11-27.

**Knock**
- [K1] https://docs.knock.app/in-app-ui/react/inbox.md
- [K2] https://docs.knock.app/in-app-ui/react/feed
- [K3] https://docs.knock.app/in-app-ui/react/headless/feed.md
- [K4] https://knock.app/pricing and https://docs.knock.app/manage-your-account/knock-plans
- [K5] https://docs.knock.app/developer-tools/security.md
- [K6] https://docs.knock.app/llms.txt (page index; Next.js is the only framework quickstart listed)
- [K7] https://docs.knock.app/manage-your-account/knock-plans (EU data residency callout)
- [K8] https://docs.knock.app/send-notifications/testing-workflows.md and https://docs.knock.app/concepts/environments
- [K9] https://docs.knock.app/in-app-ui/feeds/socket-behavior.md
- [K10] https://docs.knock.app/preferences/overview
- [K11] https://docs.knock.app/in-app-ui/security-and-authentication.md

**Novu**
- [N1] https://docs.novu.co/platform/inbox/overview and https://docs.novu.co/platform/inbox/react/get-started
- [N2] https://docs.novu.co/.mintlify/skills/inbox-integration/references/headless-inbox-examples.md
- [N3] https://docs.novu.co/platform/inbox/setup-inbox
- [N4] https://novu.co/pricing
- [N5] https://docs.novu.co/platform/additional-resources/security
- [N6] https://docs.novu.co/platform/concepts/environments
- [N7] https://docs.novu.co/.mintlify/skills/inbox-integration/references/security.md
- [N8] https://docs.novu.co/platform/inbox/prepare-for-production
- [N9] GitHub repo contents listing via `gh api repos/novuhq/novu/contents` (LICENSE-MIT, LICENSE-ENTERPRISE, `enterprise/`)

**Courier**
- [C1] https://www.courier.com/docs/sdk-libraries/courier-react-web.md
- [C2] https://www.courier.com/pricing
- [C3] https://www.courier.com/docs/security/data-residency.md
- [C4] https://www.courier.com/docs/security/compliance.md
- [C5] https://www.courier.com/docs/guides/go-live.md
- [C6] https://www.courier.com/docs/in-app/how-the-inbox-behaves.md
- [C7] https://www.courier.com/docs/in-app/authenticate-users.md

**MagicBell**
- [M1] https://www.magicbell.com/docs/libraries/magicbell-react
- [M2] https://www.magicbell.com/pricing
- [M3] https://www.magicbell.com/security
- [M4] https://www.magicbell.com/docs (navigation only)
- [M5] npm registry metadata for `@magicbell/react`
- [M6] https://www.magicbell.com/inbox (marketing page)
- [M7] https://www.magicbell.com/docs/api/reference and https://www.magicbell.com/docs/channels/in_app
- [M8] https://www.magicbell.com/docs/api/authentication/user

**SuprSend**
- [S1] https://docs.suprsend.com/docs/react-in-app-feed
- [S2] https://docs.suprsend.com/docs/headless-inbox
- [S3] https://suprsend.com/pricing
- [S4] https://docs.suprsend.com/llms-full.txt (changelog entries on sandbox and test mode; first 100,000 characters only)
- [S5] https://docs.suprsend.com/docs/inbox-quick-start
- [S6] https://docs.suprsend.com/docs/guides/preference-guide.md (listed in index; not read in full)

**Other**
- [NPM] `npm view <pkg> version license peerDependencies` for `@knocklabs/react`, `@knocklabs/client`, `@novu/react`, `@novu/js`, `@trycourier/courier-react`, `@trycourier/courier-js`, `@magicbell/magicbell-react`, `@magicbell/react-headless`, `@magicbell/react`, `@suprsend/react`, `@suprsend/react-core`, `@suprsend/web-sdk`
- OneSignal: https://documentation.onesignal.com/docs/en/in-app-messages-setup
