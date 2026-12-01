# Frontend state testing

Check consistency between interface and server state.

Category: Frontend and UX

## Consolidated implementation

[Frontend and UX testing](../workflows/frontend-ux-audit/SKILL.md) · [Standards](../workflows/frontend-ux-audit/references/standards.md) · [Scenario matrix](../workflows/frontend-ux-audit/references/scenarios.md)

Failure to challenge: Optimistic UI claims success after failure.

Defensive probe: Force safe server rejection and check UI rollback and authoritative state.

Evidence: UI and API state.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/frontend-ux-audit.md) · [Hardening results](../workflows/frontend-ux-audit/RESULTS.md)
