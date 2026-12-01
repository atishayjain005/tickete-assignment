# Improvement log — 2 December 2026 IST

Repository: atishayjain005/tickete-assignment. Baseline b3930fd, inactive since February 2024. No prior issues or PRs. Existing Vercel integration; production changes require deployment and served-flow verification.

| Problem | Proposed improvement | Reason / expected impact | Complexity | Risk | Recommendation | Deployment |
|---|---|---|---|---|---|---|
| 52 lint errors, no regression gate | Declare component contracts and add production smoke test | Restore useful checks before behavior edits | Small | Low | Implement | CI only |
| Countdown sets state in render and resets at zero | Deadline-based timer with explicit demo expiry | Prevent crash and misleading ticket hold | Small | Low | Implement | Existing Vercel |
| Labels disappear and do not match input IDs | Persistent unique labels and appropriate text inputs | Keyboard/screen-reader usability and stable values | Small | Low | Implement | Existing Vercel |
| Accordion headers only respond to clicks | Native buttons, expanded state and associated panels | Keyboard access to FAQ/payment sections | Small | Low | Implement | Existing Vercel |
| Gallery navigation only responds to clicks | Named keyboard buttons and image alternatives | Accessible trip-image browsing | Small | Low | Implement | Existing Vercel |
| Mock checkout looks payable and lacks release docs | Clearly disclose demo, disable payment, document limitations and add CI | Avoid collecting payment details or claiming real bookings | Small | Low | Implement | Existing Vercel |
| Legacy dependency audit findings | Scope maintained toolchain update after current fixes | Reduce development supply-chain risk | Medium | Compatibility | Backlog; inspect exact advisories | Rebuild and reverify |
| Placeholder prices, policies, repeated FAQ answers and no backend | Obtain real product data and scope checkout integration | Prerequisite for genuine booking product | Large | Payments / data / product scope | Backlog; requires explicit proposal before implementation | Backend/payment infrastructure needed |

No disruptive proposal, approval deadline or auto-approval this run. Preserve mock layout and assets; do not invent products, prices, reviews or policies.

## Validation and disposition

Implemented the six small ideas on codex/daily-tickete-accessibility. Compatible npm audit fix also addressed the dependency backlog in part: 22 findings (1 critical) became 6 (1 high, 5 moderate); breaking Vite migration remains deferred. Every implementation commit passed lint, production build and its expanded Chromium suite before commit. Final suite: 10 cases, including countdown expiry, label persistence, keyboard controls, disabled card/payment entry and 320/768/1280px overflow. Mobile full-page screenshot inspected. Test assumptions corrected for unavailable wallet names and carousel loop clones; reruns passed. No TypeScript checker exists.

Preserve the original mockup's data rather than fabricate replacement product facts. The prominent demo notice identifies placeholders. This remains a portfolio UI demo, not production booking software. No paid service, credentials or real customer data introduced. Review and deployment evidence are recorded in the PR and GitHub Project.

## Evidenced hosting repair

Vercel deployment 3XCU44nEBUgULu1ftN6wqXX8zwYq failed before build because the existing project selects discontinued Node 18. New idea: pin package.json engines.node to 22.x, matching CI and local validation. Reason/impact: restore existing free preview without dashboard-wide settings changes. Complexity small, risk low, recommendation implement, deployment existing Vercel rebuild. Vercel documents package engines overriding project Node settings: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions . This is an observed runtime-configuration repair, not a new infrastructure or product proposal.
