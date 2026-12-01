# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| database-schema-audit | Schema accepts invalid domain representation | Compare column types, nullability, constraints and approved domain rules | DDL and rejected/accepted test writes |
| database-constraint-testing | App-only validation fails under concurrent writes | Exercise database-level uniqueness, checks and nullability through separate test connections | Constraint and actual write outcomes |
| referential-integrity-testing | Foreign key missing or cascade destroys needed records | Verify referenced keys and delete/update policy with synthetic relationships | Constraint and before/after rows |
| transaction-integrity-testing | Partial transaction survives mid-operation failure | Interrupt isolated operation after one write; verify all-or-nothing durable result | Transaction trace and full state |
| race-condition-testing | Read-modify-write loses concurrent update | Coordinate two test connections at real isolation level; verify resulting invariant | Interleaving and observed state |
| deadlock-testing | Deadlock or serialization failure is mishandled | Create bounded competing transactions in isolated database; verify rollback/retry | Database errors and final state |
| duplicate-data-detection | Duplicates hidden by aggregate counts | Compare key multiplicities and documented uniqueness rules | Duplicate groups and source keys |
| orphan-record-detection | Orphan records persist after deletes/import | Run anti-join or equivalent integrity query and test lifecycle | Orphan counts and examples |
| database-migration-testing | Migration works only on empty database | Apply to representative previous schema and data; verify both versions and locks | Migration log and reconciliation |
| migration-rollback-testing | Rollback restores schema but loses data | Test recovery path on disposable snapshot including irreversible changes | Restored schema/data comparison |
| data-import-validation | Import drops or transforms rows silently | Reconcile by key, values, rejects and duplicates with independent source | Per-key diff and totals |
| data-export-validation | Export omits rows or alters precision | Compare export against source, reimport where appropriate; test escaping and encoding | Row/value reconciliation |
| legacy-data-reconciliation | Legacy migration preserves totals but swaps values | Compare keys, normalized fields, provenance and documented transforms | Independent row-level diff |
| database-index-audit | Index looks useful but is unused or costly | Use actual query plans and representative distributions; measure write overhead | EXPLAIN and measurements |
| large-dataset-testing | Small fixture hides scale-dependent failure | Use realistic synthetic volume, skew, nulls and contention; record environment and limits | Dataset distribution and measured results |
