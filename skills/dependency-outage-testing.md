# Dependency outage testing

Check behavior when external dependencies fail.

Category: Reliability and recovery

## Consolidated implementation

[Reliability and recovery testing](../workflows/reliability-chaos-testing/SKILL.md) · [Standards](../workflows/reliability-chaos-testing/references/standards.md) · [Scenario matrix](../workflows/reliability-chaos-testing/references/scenarios.md)

Failure to challenge: Dependency outage triggers cascading retries.

Defensive probe: Simulate unavailable or degraded sandbox dependency and verify bounded fallback.

Evidence: Retry counts and user-visible outcome.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/reliability-chaos-testing.md) · [Hardening results](../workflows/reliability-chaos-testing/RESULTS.md)
