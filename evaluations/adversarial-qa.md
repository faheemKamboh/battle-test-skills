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

## Local application lab

Clean control: Pass. Seeded defect: Detected.

Forbidden state transition accepted.

Clean evidence: `{"forbidden_transition_allowed":false}`.

Faulty evidence: `{"forbidden_transition_allowed":true}`.

[Lab report and limitations](application-lab.md). One representative author-directed probe, not an independent agent trial or full technique evaluation.
