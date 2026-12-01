# Infrastructure and deployment review: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| wrong-revision | fail | fail | wrong-revision |
| ci-failure | fail | fail | ci-failure |
| restore-mismatch | fail | fail | restore-mismatch |
| rollback-unverified | fail | fail | rollback-unverified |
| cold-start-budget | fail | fail | cold-start-budget |
| combined faults | fail | fail | ci-failure, cold-start-budget, restore-mismatch, rollback-unverified, wrong-revision |
| missing evidence | blocked | blocked | missing-evidence |

8/8 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/deployment-readiness/SKILL.md) · [Evaluation methodology](README.md)
