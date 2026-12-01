# Performance profiling

Identify slow execution paths using measurements.

Category: Performance

## Consolidated implementation

[Performance and capacity testing](../workflows/performance-audit/SKILL.md) · [Standards](../workflows/performance-audit/references/standards.md) · [Scenario matrix](../workflows/performance-audit/references/scenarios.md)

Failure to challenge: Profiler reports hot code but misses wait time.

Defensive probe: Profile representative end-to-end request and distinguish CPU, I/O, locks and queue wait.

Evidence: Profile and workload.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/performance-audit.md) · [Hardening results](../workflows/performance-audit/RESULTS.md)
