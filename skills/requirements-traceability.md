# Requirements traceability

Link requirements to code and test evidence.

Category: Discovery and scope

## Consolidated implementation

[Application discovery](../workflows/discovery-audit/SKILL.md) · [Standards](../workflows/discovery-audit/references/standards.md) · [Scenario matrix](../workflows/discovery-audit/references/scenarios.md)

Failure to challenge: Requirement silently contradicted by code.

Defensive probe: Trace approved requirement to implementation and acceptance test; surface disagreements rather than inventing rules.

Evidence: Requirement IDs and conflicting observations.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/discovery-audit.md) · [Hardening results](../workflows/discovery-audit/RESULTS.md)
