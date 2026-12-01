# Application security review: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| access-control | fail | fail | access-control |
| expired-session | fail | fail | expired-session |
| missing-header | fail | fail | missing-header |
| sensitive-log | fail | fail | sensitive-log |
| combined faults | fail | fail | access-control, expired-session, missing-header, sensitive-log |
| missing evidence | blocked | blocked | missing-evidence |

7/7 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/application-security-audit/SKILL.md) · [Evaluation methodology](README.md)
