# Mutation testing

Measure whether tests catch deliberately introduced defects.

Category: Adversarial testing

## Consolidated implementation

[Adversarial testing](../workflows/adversarial-qa/SKILL.md) · [Standards](../workflows/adversarial-qa/references/standards.md) · [Scenario matrix](../workflows/adversarial-qa/references/scenarios.md)

Failure to challenge: Mutation suite reports success despite survivors.

Defensive probe: Introduce targeted reversible mutants; distinguish equivalent mutants and review survivors.

Evidence: Mutant report with denominator.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/adversarial-qa.md) · [Hardening results](../workflows/adversarial-qa/RESULTS.md)
