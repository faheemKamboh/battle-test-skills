# Test quality audit

Review assertions, test design and evidence of correctness.

Category: Test quality and debugging

## Consolidated implementation

[Test quality and debugging](../workflows/test-quality-debugging/SKILL.md) · [Standards](../workflows/test-quality-debugging/references/standards.md) · [Scenario matrix](../workflows/test-quality-debugging/references/scenarios.md)

Failure to challenge: Assertion passes without observing intended effect.

Defensive probe: Challenge test by changing actual behavior; verify assertion fails.

Evidence: Mutation or negative control.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/test-quality-debugging.md) · [Hardening results](../workflows/test-quality-debugging/RESULTS.md)
