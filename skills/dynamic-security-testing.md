# Dynamic security testing

Check a running, authorized test application for vulnerabilities.

Category: Security

## Consolidated implementation

[Application security review](../workflows/application-security-audit/SKILL.md) · [Standards](../workflows/application-security-audit/references/standards.md) · [Scenario matrix](../workflows/application-security-audit/references/scenarios.md)

Failure to challenge: Dynamic scan runs beyond authorization.

Defensive probe: Restrict scanner targets and rates to approved isolated scope; verify findings minimally.

Evidence: Scope, tool settings and evidence.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/application-security-audit.md) · [Hardening results](../workflows/application-security-audit/RESULTS.md)
