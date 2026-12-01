# Tenant isolation testing

Verify isolation between test tenants.

Category: Security

## Consolidated implementation

[Application security review](../workflows/application-security-audit/SKILL.md) · [Standards](../workflows/application-security-audit/references/standards.md) · [Scenario matrix](../workflows/application-security-audit/references/scenarios.md)

Failure to challenge: Cross-tenant leakage through query, job or export.

Defensive probe: Verify each relevant data surface with two synthetic tenants and expected isolation.

Evidence: Tenant/action matrix and sanitized output.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/application-security-audit.md) · [Hardening results](../workflows/application-security-audit/RESULTS.md)
