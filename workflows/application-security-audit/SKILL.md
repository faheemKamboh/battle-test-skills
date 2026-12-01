---
name: application-security-audit
description: Review authorized application security, threat models, access controls and privacy.
---

# Application security review

## Procedure

1. Confirm authorized target, scope and limitations. Identify assets, actors, trust boundaries, entry points and applicable OWASP ASVS/WSTG requirements.

2. Review authentication, account recovery, session invalidation, cookie controls, authorization per resource and action, privilege boundaries and tenant isolation using synthetic accounts.

3. Review untrusted input, upload/download controls, security headers, secrets, dependencies and sensitive data handling. Use approved static and dynamic scanners.

4. Execute bounded positive and negative tests against authorized isolated targets. Confirm suspected issues with minimal safe reproduction, redact secrets, report severity, evidence and remediation; retest.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: No unresolved critical findings; critical access boundaries are verified.

Suggested tools: OWASP ASVS/WSTG, security scanner, dependency advisories, secret scanner, test client.

## Coverage

* Threat modeling: Identify assets, trust boundaries and credible threats.
* Owasp security audit: Evaluate applicable OWASP security requirements.
* Static security analysis: Inspect source code for security weaknesses.
* Dynamic security testing: Check a running, authorized test application for vulnerabilities.
* Authentication testing: Check sign-in, sign-out and account recovery.
* Authorization testing: Check access controls for each relevant resource and action.
* Privilege escalation testing: Check that low-privilege test accounts cannot exceed their permissions.
* Tenant isolation testing: Verify isolation between test tenants.
* Injection testing: Check handling of untrusted input in an authorized test environment.
* Session security testing: Check session lifetime, invalidation and cookie controls.
* File upload security: Check upload validation and storage access controls.
* Secret scanning: Find accidentally committed secrets without exposing their values.
* Dependency vulnerability scanning: Check dependencies against vulnerability advisories.
* Security header audit: Check applicable HTTP security headers.
* Data privacy audit: Check sensitive data handling and unnecessary exposure.
