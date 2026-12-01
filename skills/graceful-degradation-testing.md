# Graceful degradation testing

Check which functions remain available during partial failures.

Category: Reliability and recovery

## Consolidated implementation

[Reliability and recovery testing](../workflows/reliability-chaos-testing/SKILL.md) · [Standards](../workflows/reliability-chaos-testing/references/standards.md) · [Scenario matrix](../workflows/reliability-chaos-testing/references/scenarios.md)

Failure to challenge: Fallback returns misleading stale data.

Defensive probe: Verify allowed degradation, freshness indication and restoration.

Evidence: User-visible behavior and source freshness.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/reliability-chaos-testing.md) · [Hardening results](../workflows/reliability-chaos-testing/RESULTS.md)
