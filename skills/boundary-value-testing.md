# Boundary value testing

Test values at and around allowed limits.

Category: Functional testing

## Consolidated implementation

[Functional QA](../workflows/functional-qa/SKILL.md) · [Standards](../workflows/functional-qa/references/standards.md) · [Scenario matrix](../workflows/functional-qa/references/scenarios.md)

Failure to challenge: Off-by-one at range boundary.

Defensive probe: Exercise min-1, min, min+1, max-1, max, max+1 plus null where applicable.

Evidence: Boundary matrix and results.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/functional-qa.md) · [Hardening results](../workflows/functional-qa/RESULTS.md)
