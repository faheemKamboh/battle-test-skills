# Exploratory testing

Explore behavior beyond scripted test cases.

Category: Adversarial testing

## Consolidated implementation

[Adversarial testing](../workflows/adversarial-qa/SKILL.md) · [Standards](../workflows/adversarial-qa/references/standards.md) · [Scenario matrix](../workflows/adversarial-qa/references/scenarios.md)

Failure to challenge: Exploration repeats scripted happy paths.

Defensive probe: Explore unexplored transitions, cancellation and re-entry with bounded session notes.

Evidence: Novel cases and state trace.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/adversarial-qa.md) · [Hardening results](../workflows/adversarial-qa/RESULTS.md)
