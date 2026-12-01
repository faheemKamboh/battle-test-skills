# Application discovery: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| missing-implementation | fail | fail | missing-implementation |
| untested-requirement | fail | fail | untested-requirement |
| placeholder | fail | fail | placeholder |
| combined faults | fail | fail | missing-implementation, placeholder, untested-requirement |
| missing evidence | blocked | blocked | missing-evidence |

6/6 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/discovery-audit/SKILL.md) · [Evaluation methodology](README.md)
