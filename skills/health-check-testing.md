# Health check testing

Check that health endpoints reflect actual service state.

Category: Observability

## Consolidated implementation

[Observability and operations review](../workflows/observability-audit/SKILL.md) · [Standards](../workflows/observability-audit/references/standards.md) · [Scenario matrix](../workflows/observability-audit/references/scenarios.md)

Failure to challenge: Health check says ready despite failed dependency.

Defensive probe: Use controlled test outage; distinguish liveness and readiness and recover.

Evidence: Health responses and dependency state.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/observability-audit.md) · [Hardening results](../workflows/observability-audit/RESULTS.md)
