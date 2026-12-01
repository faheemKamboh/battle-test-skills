# Background job reliability

Check job failures, retries and duplicate execution.

Category: Reliability and recovery

## Consolidated implementation

[Reliability and recovery testing](../workflows/reliability-chaos-testing/SKILL.md) · [Standards](../workflows/reliability-chaos-testing/references/standards.md) · [Scenario matrix](../workflows/reliability-chaos-testing/references/scenarios.md)

Failure to challenge: Job retry duplicates effect or loses work.

Defensive probe: Use repeated delivery, interrupted job and retry exhaustion in isolated queue.

Evidence: Job IDs, attempts and durable state.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/reliability-chaos-testing.md) · [Hardening results](../workflows/reliability-chaos-testing/RESULTS.md)
