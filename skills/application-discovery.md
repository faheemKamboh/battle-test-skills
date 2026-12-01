# Application discovery

Map the application, its entry points and major components.

Category: Discovery and scope

## Consolidated implementation

[Application discovery](../workflows/discovery-audit/SKILL.md) · [Standards](../workflows/discovery-audit/references/standards.md) · [Scenario matrix](../workflows/discovery-audit/references/scenarios.md)

Failure to challenge: Hidden worker or scheduled entry point.

Defensive probe: Inventory routes, workers, tasks, CLI and webhooks; reconcile with repository manifests and runtime registry.

Evidence: Entry-point inventory with unmatched items.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/discovery-audit.md) · [Hardening results](../workflows/discovery-audit/RESULTS.md)
