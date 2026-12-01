# Local application lab

Date: 2026-12-02 (Pakistan time).

A small Python order service was run twice on loopback, with a clean variant and a deliberately faulty variant. The script exercised HTTP responses, SQLite writes and restore, calculations, state transitions, measured requests, duplicate event delivery, logging and a simulated agent response. These representative probes were chosen by the workflow author, who also knew the seeded defects. They are not blinded, independent agent trials.

28 of 30 expected outcomes matched. Fourteen clean controls passed and fourteen seeded faults were detected. Both frontend runs were blocked by the browser's localhost navigation restriction. The process exited nonzero because the two browser checks did not run. A separate diagnostic confirmed Page.goto returned net::ERR_BLOCKED_BY_ADMINISTRATOR. No attempt was made to circumvent that restriction.

| Workflow | Clean | Faulty | Evidence |
| --- | --- | --- | --- |
| [discovery-audit](../workflows/discovery-audit/SKILL.md) | Pass | Detected | Required refund route returned 404. |
| [code-architecture-review](../workflows/code-architecture-review/SKILL.md) | Pass | Detected | Web and worker prices diverged. |
| [functional-qa](../workflows/functional-qa/SKILL.md) | Pass | Detected | Out-of-range quantities were accepted. |
| [adversarial-qa](../workflows/adversarial-qa/SKILL.md) | Pass | Detected | Forbidden state transition accepted. |
| [frontend-ux-audit](../workflows/frontend-ux-audit/SKILL.md) | Blocked | Blocked | Both browser runs blocked: Page.goto net::ERR_BLOCKED_BY_ADMINISTRATOR on localhost. Browser launched, but no rendered page was verified. |
| [api-integration-audit](../workflows/api-integration-audit/SKILL.md) | Pass | Detected | Required response ID absent. |
| [application-security-audit](../workflows/application-security-audit/SKILL.md) | Pass | Detected | Synthetic tenant isolation check returned 200 rather than 403. |
| [database-integrity-audit](../workflows/database-integrity-audit/SKILL.md) | Pass | Detected | SQLite import silently dropped row 3. |
| [business-financial-audit](../workflows/business-financial-audit/SKILL.md) | Pass | Detected | One-cent reconciliation discrepancy. |
| [performance-audit](../workflows/performance-audit/SKILL.md) | Pass | Detected | Three requests per variant; median exceeded 100 ms. Not a load test. |
| [reliability-chaos-testing](../workflows/reliability-chaos-testing/SKILL.md) | Pass | Detected | Duplicate delivery recorded twice; no real infrastructure fault injected. |
| [deployment-readiness](../workflows/deployment-readiness/SKILL.md) | Pass | Detected | SQLite backup/restore reconciliation found missing row; no deployment performed. |
| [observability-audit](../workflows/observability-audit/SKILL.md) | Pass | Detected | Synthetic error log missing trace identifier. |
| [test-quality-debugging](../workflows/test-quality-debugging/SKILL.md) | Pass | Detected | Weak test allowed deliberately wrong calculation. |
| [agent-output-audit](../workflows/agent-output-audit/SKILL.md) | Pass | Detected | Simulated agent completion claim lacked evidence; no model was called. |

[Source](../tests/application-lab.py) · [Recorded output](application-results.json)

## Reproduce

Run `python tests/application-lab.py`. Python 3.10+ is required. The browser probe also needs Playwright and Chromium in an environment that permits loopback browsing. The script starts an ephemeral loopback server, uses in-memory SQLite and makes no external requests. A nonzero exit indicates unmatched or blocked checks.

The app is intentionally small and contains known defects. These probes do not establish coverage of every catalog technique, general effectiveness on unfamiliar applications, production performance, or Claude Code/Codex compliance. Independent blinded trials remain pending.
