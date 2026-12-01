# Regression testing

Check previously working behavior after changes.

Category: Functional testing

## Consolidated implementation

[Functional QA](../workflows/functional-qa/SKILL.md) · [Standards](../workflows/functional-qa/references/standards.md) · [Scenario matrix](../workflows/functional-qa/references/scenarios.md)

Failure to challenge: Regression test never reproduces defect.

Defensive probe: Run test against known faulty version then repaired version.

Evidence: Red-before and green-after logs.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/functional-qa.md) · [Hardening results](../workflows/functional-qa/RESULTS.md)
