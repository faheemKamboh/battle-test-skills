# Retry behavior testing

Check retry limits, delays and side effects.

Category: API and integrations

## Consolidated implementation

[API and integration testing](../workflows/api-integration-audit/SKILL.md) · [Standards](../workflows/api-integration-audit/references/standards.md) · [Scenario matrix](../workflows/api-integration-audit/references/scenarios.md)

Failure to challenge: Retry storm amplifies failure.

Defensive probe: Simulate transient failure, then check limits, timing, jitter and cancellation.

Evidence: Attempt timestamps and count.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/api-integration-audit.md) · [Hardening results](../workflows/api-integration-audit/RESULTS.md)
