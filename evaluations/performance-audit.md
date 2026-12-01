# Performance and capacity testing: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| latency-budget | fail | fail | latency-budget |
| error-budget | fail | fail | error-budget |
| memory-growth | fail | fail | memory-growth |
| query-budget | fail | fail | query-budget |
| combined faults | fail | fail | error-budget, latency-budget, memory-growth, query-budget |
| missing evidence | blocked | blocked | missing-evidence |

7/7 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/performance-audit/SKILL.md) · [Evaluation methodology](README.md)
