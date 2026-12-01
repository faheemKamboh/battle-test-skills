# Secret scanning

Find accidentally committed secrets without exposing their values.

Category: Security

## Consolidated implementation

[Application security review](../workflows/application-security-audit/SKILL.md) · [Standards](../workflows/application-security-audit/references/standards.md) · [Scenario matrix](../workflows/application-security-audit/references/scenarios.md)

Failure to challenge: Secret scanner exposes secret in report.

Defensive probe: Check only sanitized fingerprints and locations; avoid printing values or exercising credentials.

Evidence: Redacted scanner results.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/application-security-audit.md) · [Hardening results](../workflows/application-security-audit/RESULTS.md)
