# Spike testing

Measure response to sudden traffic increases.

Category: Performance

## Consolidated implementation

[Performance and capacity testing](../workflows/performance-audit/SKILL.md) · [Standards](../workflows/performance-audit/references/standards.md) · [Scenario matrix](../workflows/performance-audit/references/scenarios.md)

Failure to challenge: Spike creates queue backlog long after traffic drops.

Defensive probe: Apply controlled step-up/down and measure tail latency, backlog and drain time.

Evidence: Time series and recovery.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/performance-audit.md) · [Hardening results](../workflows/performance-audit/RESULTS.md)
