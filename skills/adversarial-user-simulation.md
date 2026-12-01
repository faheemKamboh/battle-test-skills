# Adversarial user simulation

Test unusual or abusive user behavior within an authorized environment.

Category: Adversarial testing

## Consolidated implementation

[Adversarial testing](../workflows/adversarial-qa/SKILL.md) · [Standards](../workflows/adversarial-qa/references/standards.md) · [Scenario matrix](../workflows/adversarial-qa/references/scenarios.md)

Failure to challenge: Abusive but authorized use bypasses business limits.

Defensive probe: Use synthetic user roles and bounded misuse sequences; inspect durable effects.

Evidence: Role, sequence and actual state.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/adversarial-qa.md) · [Hardening results](../workflows/adversarial-qa/RESULTS.md)
