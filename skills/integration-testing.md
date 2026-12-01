# Integration testing

Check interactions between real components.

Category: Functional testing

## Consolidated implementation

[Functional QA](../workflows/functional-qa/SKILL.md) · [Standards](../workflows/functional-qa/references/standards.md) · [Scenario matrix](../workflows/functional-qa/references/scenarios.md)

Failure to challenge: Mocks bypass integration contract.

Defensive probe: Run real local component integration and verify persisted effects.

Evidence: Integration execution and observed state.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/functional-qa.md) · [Hardening results](../workflows/functional-qa/RESULTS.md)
