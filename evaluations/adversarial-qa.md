# Adversarial testing: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| invalid-transition | fail | fail | invalid-transition |
| property-failed | fail | fail | property-failed |
| surviving-mutant | fail | fail | surviving-mutant |
| combined faults | fail | fail | invalid-transition, property-failed, surviving-mutant |
| missing evidence | blocked | blocked | missing-evidence |

6/6 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/adversarial-qa/SKILL.md) · [Evaluation methodology](README.md)
