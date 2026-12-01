# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| business-invariant-testing | Invariant holds per operation but fails across sequence | Generate permitted and prohibited sequences; compare independent invariant after every step | Sequence and expected/actual state |
| financial-calculation-audit | Shared calculation duplicates production error | Use independent exact arithmetic and approved examples for taxes, discounts and charges | Calculation breakdown and source rule |
| decimal-precision-testing | Repeated rounding accumulates discrepancies | Test fractional quantities, ties, negative adjustments and policy-defined rounding stage | Exact expected and observed amounts |
| ledger-reconciliation | Ledger totals match while entries misallocated | Reconcile transaction IDs, accounts, periods, currencies and balanced postings where applicable | Per-entry and aggregate reconciliation |
| balance-integrity-testing | Balance changes after backdated edit | Recompute opening, movements and closing by effective date and entity | Independent period reconciliation |
| payment-integrity-testing | Duplicate or interrupted payment creates two effects | Repeat synthetic payment, partial payment, reversal and timeout; verify durable effect | Payment IDs and ledger state |
| inventory-reconciliation | Concurrent sale oversells or misstates stock | Exercise reservations, transfers, returns, adjustments and concurrent sales with synthetic data | Per-lot movement and closing stock |
| business-rule-conflict-testing | Two approved rules conflict | Construct conflicting case and obtain domain decision rather than choosing silently | Rule IDs and unresolved or approved resolution |
| historical-data-integrity | Historical report changes after new policy | Verify historical as-of reporting and corrections under approved policy | Versioned report and event history |
| audit-trail-verification | Sensitive edit bypasses audit trail | Verify actor, timestamp, reason and old/new values or approved event references | Audit record and actual change |
