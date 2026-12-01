# Business and financial integrity: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| balance-mismatch | fail | fail | balance-mismatch |
| stock-mismatch | fail | fail | stock-mismatch |
| duplicate-payment | fail | fail | duplicate-payment |
| missing-audit | fail | fail | missing-audit |
| combined faults | fail | fail | balance-mismatch, duplicate-payment, missing-audit, stock-mismatch |
| missing evidence | blocked | blocked | missing-evidence |

7/7 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/business-financial-audit/SKILL.md) · [Evaluation methodology](README.md)

## Local application lab

Clean control: Pass. Seeded defect: Detected.

One-cent reconciliation discrepancy.

Clean evidence: `{"expected_cents":1000,"actual_cents":1000}`.

Faulty evidence: `{"expected_cents":1000,"actual_cents":1001}`.

[Lab report and limitations](application-lab.md). One representative author-directed probe, not an independent agent trial or full technique evaluation.
