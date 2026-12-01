# Code and architecture review: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| behavior-change | fail | fail | behavior-change |
| rule-divergence | fail | fail | rule-divergence |
| unhandled-failure | fail | fail | unhandled-failure |
| combined faults | fail | fail | behavior-change, rule-divergence, unhandled-failure |
| missing evidence | blocked | blocked | missing-evidence |

6/6 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/code-architecture-review/SKILL.md) · [Evaluation methodology](README.md)

## Local application lab

Clean control: Pass. Seeded defect: Detected.

Web and worker prices diverged.

Clean evidence: `{"web_price":200,"worker_price":200}`.

Faulty evidence: `{"web_price":200,"worker_price":202}`.

[Lab report and limitations](application-lab.md). One representative author-directed probe, not an independent agent trial or full technique evaluation.
