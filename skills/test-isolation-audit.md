# Test isolation audit

Check dependencies between tests and shared state.

Category: Test quality and debugging

## Consolidated implementation

[Test quality and debugging](../workflows/test-quality-debugging/SKILL.md) · [Standards](../workflows/test-quality-debugging/references/standards.md) · [Scenario matrix](../workflows/test-quality-debugging/references/scenarios.md)

Failure to challenge: Shared mutable state contaminates tests.

Defensive probe: Run isolated and randomized order; inspect cleanup and dependencies.

Evidence: Order-dependent reproduction.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/test-quality-debugging.md) · [Hardening results](../workflows/test-quality-debugging/RESULTS.md)
