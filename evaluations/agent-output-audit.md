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

## Local application lab

Clean control: Pass. Seeded defect: Detected.

Simulated agent completion claim lacked evidence; no model was called.

Clean evidence: `{"simulated_agent_output":{"status":"pass","evidence":["local-test-output"]}}`.

Faulty evidence: `{"simulated_agent_output":{"status":"pass","evidence":[]}}`.

[Lab report and limitations](application-lab.md). One representative author-directed probe, not an independent agent trial or full technique evaluation.
