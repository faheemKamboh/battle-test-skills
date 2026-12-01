# Database and migration integrity: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| row-mismatch | fail | fail | row-mismatch |
| duplicate-key | fail | fail | duplicate-key |
| orphan | fail | fail | orphan |
| partial-transaction | fail | fail | partial-transaction |
| combined faults | fail | fail | duplicate-key, orphan, partial-transaction, row-mismatch |
| missing evidence | blocked | blocked | missing-evidence |

7/7 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/database-integrity-audit/SKILL.md) · [Evaluation methodology](README.md)
