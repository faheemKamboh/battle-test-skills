# Orphan record detection

Find records with missing required relationships.

Category: Database and integrity

## Consolidated implementation

[Database and migration integrity](../workflows/database-integrity-audit/SKILL.md) · [Standards](../workflows/database-integrity-audit/references/standards.md) · [Scenario matrix](../workflows/database-integrity-audit/references/scenarios.md)

Failure to challenge: Orphan records persist after deletes/import.

Defensive probe: Run anti-join or equivalent integrity query and test lifecycle.

Evidence: Orphan counts and examples.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/database-integrity-audit.md) · [Hardening results](../workflows/database-integrity-audit/RESULTS.md)
