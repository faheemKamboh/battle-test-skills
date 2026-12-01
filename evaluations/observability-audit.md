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

## Local application lab

Clean control: Pass. Seeded defect: Detected.

Synthetic error log missing trace identifier.

Clean evidence: `{"error_logs":[{"error":"synthetic","trace_id":"test-1"}]}`.

Faulty evidence: `{"error_logs":[{"error":"synthetic"}]}`.

[Lab report and limitations](application-lab.md). One representative author-directed probe, not an independent agent trial or full technique evaluation.
