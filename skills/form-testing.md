# Form testing

Exercise forms, validation and submission behavior.

Category: Frontend and UX

## Consolidated implementation

[Frontend and UX testing](../workflows/frontend-ux-audit/SKILL.md) · [Standards](../workflows/frontend-ux-audit/references/standards.md) · [Scenario matrix](../workflows/frontend-ux-audit/references/scenarios.md)

Failure to challenge: Double submit or server error loses data.

Defensive probe: Submit invalid, repeated and interrupted forms; verify validation, state and retry.

Evidence: Form trace and persisted effects.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/frontend-ux-audit.md) · [Hardening results](../workflows/frontend-ux-audit/RESULTS.md)
