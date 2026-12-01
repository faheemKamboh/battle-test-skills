# Test quality and debugging: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| flaky-run | fail | fail | flaky-run |
| regression-not-reproduced | fail | fail | regression-not-reproduced |
| regression-still-fails | fail | fail | regression-still-fails |
| weak-assertion | fail | fail | weak-assertion |
| stale-evidence | fail | fail | stale-evidence |
| combined faults | fail | fail | flaky-run, regression-not-reproduced, regression-still-fails, stale-evidence, weak-assertion |
| missing evidence | blocked | blocked | missing-evidence |

8/8 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/test-quality-debugging/SKILL.md) · [Evaluation methodology](README.md)

## Local application lab

Clean control: Pass. Seeded defect: Detected.

Weak test allowed deliberately wrong calculation.

Clean evidence: `{"mutant_survived":false}`.

Faulty evidence: `{"mutant_survived":true}`.

[Lab report and limitations](application-lab.md). One representative author-directed probe, not an independent agent trial or full technique evaluation.
