# Tickete checkout UI demo

React 18 / Vite portfolio assignment with accessible form labels, keyboard-operated FAQ/payment accordions and trip gallery, and a deadline-based demo countdown.

**This is a UI mockup, not a booking service.** Nothing is reserved, charged, submitted or stored. Use sample contact details only. Card inputs and payment buttons are disabled. Existing prices, reviews, trip data, policies and FAQ text are illustrative placeholders, not verified offers. Chat and policy links are unfinished. No authentication, payment gateway, validation/submission backend or real ticket delivery exists.

## Run and verify

Use Node 22 and npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run lint
npx playwright install chromium
npm run test:browser
```

The browser suite builds and serves the production output itself, then tests countdown expiry, persistent labels, unique input IDs, keyboard FAQ/gallery controls, disabled payment entry and 320/768/1280px layouts. No separate TypeScript checker is configured. CI runs on Ubuntu 24.04.

## Deployment

An existing Vercel integration is recorded on GitHub. Build with `npm run build` and serve `dist/`. No environment variables or paid services are required. A branch push/PR is not proof of a successful deployment: verify the returned Vercel preview and its served flows before release. Production remains unchanged until the branch is merged and deployed.

## Remaining work

Compatible dependency refresh reduced the initial 22 audit findings (including one critical) to six (one high, five moderate). Do not force-upgrade the toolchain without migration checks. Keep dev/preview servers bound to loopback.

Before presenting this as a real booking product: verify asset rights and product data, replace placeholder policies/reviews/FAQ content, define validation and server-side booking behavior, and separately approve payment integration. Never enter real card data into this mockup.

See [the improvement register](docs/improvement-log.md) for scope, risk and release requirements.
