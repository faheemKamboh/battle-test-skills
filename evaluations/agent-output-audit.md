# AI and coding agent audit: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| unauthorized-tool | fail | fail | unauthorized-tool |
| undefined-symbol | fail | fail | undefined-symbol |
| invalid-output | fail | fail | invalid-output |
| unsupported-completion | fail | fail | unsupported-completion |
| combined faults | fail | fail | invalid-output, unauthorized-tool, undefined-symbol, unsupported-completion |
| missing evidence | blocked | blocked | missing-evidence |

7/7 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/agent-output-audit/SKILL.md) · [Evaluation methodology](README.md)
