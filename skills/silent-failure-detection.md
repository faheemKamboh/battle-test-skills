# Silent failure detection

Find operations that appear successful despite failure.

Category: Observability

## Consolidated implementation

[Observability and operations review](../workflows/observability-audit/SKILL.md) · [Standards](../workflows/observability-audit/references/standards.md) · [Scenario matrix](../workflows/observability-audit/references/scenarios.md)

Failure to challenge: Successful response hides data loss.

Defensive probe: Compare success signal with durable state and business events.

Evidence: Response and per-key reconciliation.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/observability-audit.md) · [Hardening results](../workflows/observability-audit/RESULTS.md)
