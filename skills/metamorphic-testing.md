# Metamorphic testing

Check expected relationships between related inputs and outputs.

Category: Adversarial testing

## Consolidated implementation

[Adversarial testing](../workflows/adversarial-qa/SKILL.md) · [Standards](../workflows/adversarial-qa/references/standards.md) · [Scenario matrix](../workflows/adversarial-qa/references/scenarios.md)

Failure to challenge: Metamorphic relationship is unjustified.

Defensive probe: Derive a legitimate transformation and predicted relationship; challenge with counterexamples.

Evidence: Property rationale and observed pair.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/adversarial-qa.md) · [Hardening results](../workflows/adversarial-qa/RESULTS.md)
