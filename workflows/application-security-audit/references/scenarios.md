# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| threat-modeling | Unmapped asset or trust boundary | Map assets, flows and actors including jobs, storage and admin paths; assign threat and control | Threat model and control map |
| owasp-security-audit | Checklist passes without requirement coverage | Select applicable ASVS level and versioned requirements; trace each to observed evidence and exclusions | ASVS IDs and outcomes |
| static-security-analysis | Scanner finding treated as confirmed | Run approved static scanner and manually trace candidate to reachable behavior | Sanitized finding and reachability evidence |
| dynamic-security-testing | Dynamic scan runs beyond authorization | Restrict scanner targets and rates to approved isolated scope; verify findings minimally | Scope, tool settings and evidence |
| authentication-testing | Alternative authentication flow lacks same assurance | Test intended assurance across supported login, recovery and session flows using synthetic accounts | Auth-flow matrix and state |
| authorization-testing | Object-level permission absent | Use authorized synthetic roles and owned/non-owned test records; verify denial and unchanged state | Actor/resource matrix |
| privilege-escalation-testing | Role update fails to revoke privilege | Verify permission changes, session refresh and access decisions in synthetic roles | Before/after role and access trace |
| tenant-isolation-testing | Cross-tenant leakage through query, job or export | Verify each relevant data surface with two synthetic tenants and expected isolation | Tenant/action matrix and sanitized output |
| injection-testing | Untrusted input reaches unsafe interpretation | Use benign synthetic boundary inputs and approved tooling; verify parameterization or safe handling | Source trace and minimal safe case |
| session-security-testing | Session still valid after logout or expiry | Check logout, expiration, rotation and revocation behavior on test sessions | Session lifecycle outcomes |
| file-upload-security | Uploaded files can be served outside intended policy | Use harmless synthetic files; verify type, size, authorization and safe serving behavior | Upload and retrieval outcomes |
| secret-scanning | Secret scanner exposes secret in report | Check only sanitized fingerprints and locations; avoid printing values or exercising credentials | Redacted scanner results |
| dependency-vulnerability-scanning | Known dependency issue applies to reachable code | Check lockfile, official advisory, affected range and usage; verify mitigation | Advisory ID and installed version |
| security-header-audit | Headers are present but incorrect for context | Verify relevant headers, cookie flags and policy on actual responses | Response headers and applicable control |
| data-privacy-audit | Sensitive data appears in logs, exports or cache | Use marked synthetic data and inspect authorized surfaces; check redaction and retention | Sanitized data flow and observations |
