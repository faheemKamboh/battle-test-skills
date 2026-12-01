# State machine testing

Exercise allowed and forbidden state transitions.

Category: Adversarial testing

## Consolidated implementation

[Adversarial testing](../workflows/adversarial-qa/SKILL.md) · [Standards](../workflows/adversarial-qa/references/standards.md) · [Scenario matrix](../workflows/adversarial-qa/references/scenarios.md)

Failure to challenge: Forbidden state reachable through sequence.

Defensive probe: Model transition guards and exercise repeated, reordered and interrupted actions.

Evidence: State trace and invariant.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/adversarial-qa.md) · [Hardening results](../workflows/adversarial-qa/RESULTS.md)
