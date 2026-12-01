# Incomplete feature detection

Find unfinished functionality.

Category: Discovery and scope

## Consolidated implementation

[Application discovery](../workflows/discovery-audit/SKILL.md) · [Standards](../workflows/discovery-audit/references/standards.md) · [Scenario matrix](../workflows/discovery-audit/references/scenarios.md)

Failure to challenge: Happy-path UI hides an unfinished backend.

Defensive probe: Exercise incomplete operations to persistence; examine fallback and error paths.

Evidence: Actual side effects and missing steps.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/discovery-audit.md) · [Hardening results](../workflows/discovery-audit/RESULTS.md)
