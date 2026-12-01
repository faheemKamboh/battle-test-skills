# Dead code detection

Identify unreachable or unused code.

Category: Discovery and scope

## Consolidated implementation

[Application discovery](../workflows/discovery-audit/SKILL.md) · [Standards](../workflows/discovery-audit/references/standards.md) · [Scenario matrix](../workflows/discovery-audit/references/scenarios.md)

Failure to challenge: Dynamic registration makes code appear unused.

Defensive probe: Check reflection, plugin loading, references and runtime coverage before calling code dead.

Evidence: Reference and runtime evidence.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/discovery-audit.md) · [Hardening results](../workflows/discovery-audit/RESULTS.md)
