# Database constraint testing

Check database-enforced invariants.

Category: Database and integrity

## Consolidated implementation

[Database and migration integrity](../workflows/database-integrity-audit/SKILL.md) · [Standards](../workflows/database-integrity-audit/references/standards.md) · [Scenario matrix](../workflows/database-integrity-audit/references/scenarios.md)

Failure to challenge: App-only validation fails under concurrent writes.

Defensive probe: Exercise database-level uniqueness, checks and nullability through separate test connections.

Evidence: Constraint and actual write outcomes.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/database-integrity-audit.md) · [Hardening results](../workflows/database-integrity-audit/RESULTS.md)
