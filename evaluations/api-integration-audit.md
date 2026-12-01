# API and integration testing: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| wrong-status | fail | fail | wrong-status |
| schema-mismatch | fail | fail | schema-mismatch |
| duplicate-effect | fail | fail | duplicate-effect |
| retry-limit | fail | fail | retry-limit |
| combined faults | fail | fail | duplicate-effect, retry-limit, schema-mismatch, wrong-status |
| missing evidence | blocked | blocked | missing-evidence |

7/7 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/api-integration-audit/SKILL.md) · [Evaluation methodology](README.md)
