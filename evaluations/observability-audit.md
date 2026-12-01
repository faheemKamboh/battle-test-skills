# Observability and operations review: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| silent-failure | fail | fail | silent-failure |
| missing-alert | fail | fail | missing-alert |
| slo-breach | fail | fail | slo-breach |
| false-readiness | fail | fail | false-readiness |
| sensitive-log | fail | fail | sensitive-log |
| combined faults | fail | fail | false-readiness, missing-alert, sensitive-log, silent-failure, slo-breach |
| missing evidence | blocked | blocked | missing-evidence |

8/8 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/observability-audit/SKILL.md) · [Evaluation methodology](README.md)
