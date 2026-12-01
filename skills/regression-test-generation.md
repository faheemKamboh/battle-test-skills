# Regression test generation

Add tests that reproduce confirmed defects.

Category: Test quality and debugging

## Consolidated implementation

[Test quality and debugging](../workflows/test-quality-debugging/SKILL.md) · [Standards](../workflows/test-quality-debugging/references/standards.md) · [Scenario matrix](../workflows/test-quality-debugging/references/scenarios.md)

Failure to challenge: Regression added after fix never fails on original.

Defensive probe: Run against faulty baseline and repaired revision without changing assertion.

Evidence: Red/green outputs.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/test-quality-debugging.md) · [Hardening results](../workflows/test-quality-debugging/RESULTS.md)
