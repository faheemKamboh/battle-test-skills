# Session security testing

Check session lifetime, invalidation and cookie controls.

Category: Security

## Consolidated implementation

[Application security review](../workflows/application-security-audit/SKILL.md) · [Standards](../workflows/application-security-audit/references/standards.md) · [Scenario matrix](../workflows/application-security-audit/references/scenarios.md)

Failure to challenge: Session still valid after logout or expiry.

Defensive probe: Check logout, expiration, rotation and revocation behavior on test sessions.

Evidence: Session lifecycle outcomes.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/application-security-audit.md) · [Hardening results](../workflows/application-security-audit/RESULTS.md)
