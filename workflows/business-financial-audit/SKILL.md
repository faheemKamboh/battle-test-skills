---
name: business-financial-audit
description: Verify ledger, balances, payments, inventory, precision and business rules.
---

# Business and financial integrity

## Procedure

1. Collect approved rules and independent examples for currency rounding, stock, accounting periods and allowed state transitions. Flag ambiguous or contradictory rules.

2. Recompute using integer minor units or domain decimal types. Reconcile transactions, ledgers, balances, payments and stock movements per entity and period.

3. Exercise reversals, duplicates, partial payments, precision boundaries, invalid state changes and concurrent adjustments; check actual persisted results.

4. Verify historical reports against source events and effective dates; verify audit trails. Report discrepancies with synthetic or sanitized evidence. Unexplained monetary or stock differences block release.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: No unexplained financial or inventory differences.

Suggested tools: Independent calculator, database queries, decimal arithmetic, fixture ledger.

## Coverage

* Business invariant testing: Verify business rules that must always hold.
* Financial calculation audit: Check financial calculations against known examples.
* Decimal precision testing: Check currency precision and rounding rules.
* Ledger reconciliation: Reconcile ledger entries with underlying transactions.
* Balance integrity testing: Check balances against their transaction history.
* Payment integrity testing: Check payment recording and duplicate prevention.
* Inventory reconciliation: Compare stock records with expected movements.
* Business rule conflict testing: Identify contradictory or ambiguous business rules.
* Historical data integrity: Verify that historical records and reports remain accurate.
* Audit trail verification: Check traceability of sensitive changes.
