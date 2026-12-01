# Referential integrity testing

Check that relationships remain valid.

Category: Database and integrity

## Consolidated implementation

[Database and migration integrity](../workflows/database-integrity-audit/SKILL.md) · [Standards](../workflows/database-integrity-audit/references/standards.md) · [Scenario matrix](../workflows/database-integrity-audit/references/scenarios.md)

Failure to challenge: Foreign key missing or cascade destroys needed records.

Defensive probe: Verify referenced keys and delete/update policy with synthetic relationships.

Evidence: Constraint and before/after rows.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/database-integrity-audit.md) · [Hardening results](../workflows/database-integrity-audit/RESULTS.md)
