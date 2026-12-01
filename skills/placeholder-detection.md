# Placeholder detection

Find dummy content, mock responses and unfinished screens.

Category: Discovery and scope

## Consolidated implementation

[Application discovery](../workflows/discovery-audit/SKILL.md) · [Standards](../workflows/discovery-audit/references/standards.md) · [Scenario matrix](../workflows/discovery-audit/references/scenarios.md)

Failure to challenge: Demo content or placeholder response passes superficial check.

Defensive probe: Compare synthetic and real integrations in test; confirm placeholder reachability.

Evidence: Stub location and observed response.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/discovery-audit.md) · [Hardening results](../workflows/discovery-audit/RESULTS.md)
