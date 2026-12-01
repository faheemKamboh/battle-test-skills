# Alert testing

Trigger controlled conditions and check alert delivery.

Category: Observability

## Consolidated implementation

[Observability and operations review](../workflows/observability-audit/SKILL.md) · [Standards](../workflows/observability-audit/references/standards.md) · [Scenario matrix](../workflows/observability-audit/references/scenarios.md)

Failure to challenge: Alert configured but not delivered.

Defensive probe: Trigger synthetic threshold and confirm recipient, timing and recovery signal.

Evidence: Alert event and delivery record.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/observability-audit.md) · [Hardening results](../workflows/observability-audit/RESULTS.md)
