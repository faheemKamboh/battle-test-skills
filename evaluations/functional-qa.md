# Functional QA: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| missing-case | fail | fail | missing-case |
| case-failed | fail | fail | case-failed |
| weak-assertion | fail | fail | weak-assertion |
| combined faults | fail | fail | case-failed, missing-case, weak-assertion |
| missing evidence | blocked | blocked | missing-evidence |

6/6 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/functional-qa/SKILL.md) · [Evaluation methodology](README.md)
