# Data privacy audit

Check sensitive data handling and unnecessary exposure.

Category: Security

## Consolidated implementation

[Application security review](../workflows/application-security-audit/SKILL.md) · [Standards](../workflows/application-security-audit/references/standards.md) · [Scenario matrix](../workflows/application-security-audit/references/scenarios.md)

Failure to challenge: Sensitive data appears in logs, exports or cache.

Defensive probe: Use marked synthetic data and inspect authorized surfaces; check redaction and retention.

Evidence: Sanitized data flow and observations.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/application-security-audit.md) · [Hardening results](../workflows/application-security-audit/RESULTS.md)
