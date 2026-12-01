# Memory leak detection

Check memory usage over repeated workloads.

Category: Performance

## Consolidated implementation

[Performance and capacity testing](../workflows/performance-audit/SKILL.md) · [Standards](../workflows/performance-audit/references/standards.md) · [Scenario matrix](../workflows/performance-audit/references/scenarios.md)

Failure to challenge: Memory growth confused with normal caching.

Defensive probe: Repeat workload and distinguish retained memory from warm-up and GC.

Evidence: Memory time series and baseline.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/performance-audit.md) · [Hardening results](../workflows/performance-audit/RESULTS.md)
