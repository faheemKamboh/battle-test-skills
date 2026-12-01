---
name: database-integrity-audit
description: Audit schema, database constraints, transactions, concurrency, migrations, imports and exports.
---

# Database and migration integrity

## Procedure

1. Inspect schema, constraints, indexes, migrations and transaction boundaries. Capture independent source counts, totals, keys and transform rules.

2. Check uniqueness, foreign keys, nulls, orphan records and conversions. Reconcile source and target per key, not only totals; account for rejects and duplicate inputs.

3. Exercise failure rollback, repeat imports, concurrent writes, competing locks and deadlocks in isolation. Verify atomicity at database level.

4. Test migration and recovery on representative data; verify exports by reconciliation or reimport; inspect query plans at realistic scale. Preserve source data and never reset production without approval.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: All source records are accounted for; transaction and recovery invariants hold.

Suggested tools: Database client, migration runner, EXPLAIN, isolated snapshot, reconciliation script.

## Coverage

* Database schema audit: Review tables, types and relationships.
* Database constraint testing: Check database-enforced invariants.
* Referential integrity testing: Check that relationships remain valid.
* Transaction integrity testing: Check atomicity and consistency across operations.
* Race condition testing: Identify incorrect outcomes from overlapping operations.
* Deadlock testing: Check handling of competing database locks.
* Duplicate data detection: Find unintended duplicate records.
* Orphan record detection: Find records with missing required relationships.
* Database migration testing: Check schema and data changes on representative test data.
* Migration rollback testing: Check reversal or documented recovery from migrations.
* Data import validation: Check completeness and accuracy of imported records.
* Data export validation: Check completeness and accuracy of exported records.
* Legacy data reconciliation: Compare migrated data with its original source.
* Database index audit: Check indexing against query patterns.
* Large dataset testing: Exercise behavior at realistic record counts.
