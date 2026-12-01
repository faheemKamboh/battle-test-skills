# Mock abuse detection

Find tests that substitute away the behavior under test.

Category: Test quality and debugging

## Consolidated implementation

[Test quality and debugging](../workflows/test-quality-debugging/SKILL.md) · [Standards](../workflows/test-quality-debugging/references/standards.md) · [Scenario matrix](../workflows/test-quality-debugging/references/scenarios.md)

Failure to challenge: Mock substitutes behavior under test.

Defensive probe: Use real integration boundary or validate mock contract; demonstrate mismatch.

Evidence: Real vs mocked result.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/test-quality-debugging.md) · [Hardening results](../workflows/test-quality-debugging/RESULTS.md)
