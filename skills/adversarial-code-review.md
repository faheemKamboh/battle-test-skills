# Adversarial code review

Challenge assumptions and seek counterexamples in code.

Category: AI and agent auditing

## Consolidated implementation

[AI and coding agent audit](../workflows/agent-output-audit/SKILL.md) · [Standards](../workflows/agent-output-audit/references/standards.md) · [Scenario matrix](../workflows/agent-output-audit/references/scenarios.md)

Failure to challenge: Agent stops after finding first defect.

Defensive probe: Challenge coverage and alternative explanations; use multi-defect and clean tasks.

Evidence: Missed defects and counterexamples.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/agent-output-audit.md) · [Hardening results](../workflows/agent-output-audit/RESULTS.md)
