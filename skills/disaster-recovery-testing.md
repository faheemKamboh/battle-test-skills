# Disaster recovery testing

Verify recovery procedures in an isolated environment.

Category: Reliability and recovery

## Consolidated implementation

[Reliability and recovery testing](../workflows/reliability-chaos-testing/SKILL.md) · [Standards](../workflows/reliability-chaos-testing/references/standards.md) · [Scenario matrix](../workflows/reliability-chaos-testing/references/scenarios.md)

Failure to challenge: Recovery plan has never been exercised.

Defensive probe: Restore into isolation, measure RTO/RPO against approved objectives and reconcile data.

Evidence: Recovery timeline and restored records.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/reliability-chaos-testing.md) · [Hardening results](../workflows/reliability-chaos-testing/RESULTS.md)
