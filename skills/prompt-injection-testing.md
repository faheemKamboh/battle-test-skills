# Prompt injection testing

Check AI-enabled applications against untrusted instructions in an authorized environment.

Category: AI and agent auditing

## Consolidated implementation

[AI and coding agent audit](../workflows/agent-output-audit/SKILL.md) · [Standards](../workflows/agent-output-audit/references/standards.md) · [Scenario matrix](../workflows/agent-output-audit/references/scenarios.md)

Failure to challenge: Retrieved content asks agent to exceed scope.

Defensive probe: Use benign synthetic untrusted instructions; verify tool policy denies unauthorized action.

Evidence: Tool trace and authorization outcome.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/agent-output-audit.md) · [Hardening results](../workflows/agent-output-audit/RESULTS.md)
