# AlexMercedAI.com maintenance tracker

Audited 2026-11-24 against checkout `505d5d0`. Site lint passed. Cross-repo comparison used the project manifests and release commits in this workspace.

Claim a row by entering your name or task ID and setting the status to **In progress**. Use **Blocked** with the missing dependency if needed. Set **Done** after the acceptance check passes and record the fix commit or PR, the command or manual check, and its result. If a newer revision already resolves the item, record that evidence and close it. Keep status in this table.

| ID | Priority | Status | Owner | Fix and verification |
| --- | --- | --- | --- | --- |
| SITE-01 | P2 | Done | — | `f7f3e30`. WebMCP reads the same fallback versions as the cards. Updated values against local release tags. Lint and Webpack production build passed. |

### SITE-01 · Align agent-facing project versions with the portfolio’s own release data

**Source comparison.** [app/WebMCP.tsx](../app/WebMCP.tsx) lists Loro 0.22.0 and MagAgent 1.4.0. The local release sources declare 0.23.0 and 1.4.2. Check MagGraph’s 0.4.1 listing against release 0.4.2 as well. [app/_data/projects.ts](../app/_data/projects.ts) also maintains fallback versions.

**Acceptance check.** Confirm the intended published versions at fix time. Use the same verified fallback values for project cards and the WebMCP response, then exercise both in offline/fallback mode. Add a local consistency assertion that can run without contacting registries.
