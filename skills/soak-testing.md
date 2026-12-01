# Soak testing

Measure behavior under sustained traffic.

Category: Performance

## Consolidated implementation

[Performance and capacity testing](../workflows/performance-audit/SKILL.md) · [Standards](../workflows/performance-audit/references/standards.md) · [Scenario matrix](../workflows/performance-audit/references/scenarios.md)

Failure to challenge: Short test misses slow degradation.

Defensive probe: Run bounded soak with warm-up and trend resource use and errors.

Evidence: Duration and trends.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/performance-audit.md) · [Hardening results](../workflows/performance-audit/RESULTS.md)
