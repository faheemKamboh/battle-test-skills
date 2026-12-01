# Reliability and recovery testing: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| recovery-time | fail | fail | recovery-time |
| data-loss | fail | fail | data-loss |
| duplicate-effect | fail | fail | duplicate-effect |
| fault-not-cleared | fail | fail | fault-not-cleared |
| combined faults | fail | fail | data-loss, duplicate-effect, fault-not-cleared, recovery-time |
| missing evidence | blocked | blocked | missing-evidence |

7/7 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/reliability-chaos-testing/SKILL.md) · [Evaluation methodology](README.md)
