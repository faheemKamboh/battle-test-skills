# Query performance audit

Inspect expensive queries and execution plans.

Category: Performance

## Consolidated implementation

[Performance and capacity testing](../workflows/performance-audit/SKILL.md) · [Standards](../workflows/performance-audit/references/standards.md) · [Scenario matrix](../workflows/performance-audit/references/scenarios.md)

Failure to challenge: Query plan changes with realistic data skew.

Defensive probe: Measure actual representative query plans, rows and timing.

Evidence: Plans and distributions.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/performance-audit.md) · [Hardening results](../workflows/performance-audit/RESULTS.md)
