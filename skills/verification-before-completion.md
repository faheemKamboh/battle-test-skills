# Verification before completion

Check actual evidence before marking work complete.

Category: Test quality and debugging

## Consolidated implementation

[Test quality and debugging](../workflows/test-quality-debugging/SKILL.md) · [Standards](../workflows/test-quality-debugging/references/standards.md) · [Scenario matrix](../workflows/test-quality-debugging/references/scenarios.md)

Failure to challenge: Completion claim uses stale or partial suite output.

Defensive probe: Bind fresh results to revision and required scope; report failures, skips and blocked checks.

Evidence: Run IDs, commands and exit statuses.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/test-quality-debugging.md) · [Hardening results](../workflows/test-quality-debugging/RESULTS.md)
