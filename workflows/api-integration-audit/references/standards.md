# Standards and documented failures

Reference entry points checked 2026-12-02. Read applicable primary material at execution time, pin the edition and locator, and check newer final guidance. These are candidate sources, not pre-certified requirement mappings. Full ISO text may require access; domain-specific compliance requires an authorized expert.

## OPENAPI

[OpenAPI 3.2.1 (2026-09-10)](https://spec.openapis.org/oas/v3.2.1.html)

Type: specification.

Application: Use the application's actual supported version/dialect, not necessarily the newest.

## HTTP

[RFC 9110 (2022)](https://www.rfc-editor.org/rfc/rfc9110.html)

Type: IETF standards-track.

Application: Check method, status, caching and representation semantics.

## PROBLEM

[RFC 9457 (2023)](https://www.rfc-editor.org/rfc/rfc9457.html)

Type: IETF standards-track.

Application: Check problem details if that contract is adopted.

## OWASP-API

[OWASP API Security Top 10 (2023)](https://owasp.org/projects/api-security-project)

Type: risk awareness guidance.

Application: Use risks to generate controls; not a complete compliance standard.

For each adopted requirement, record exact locator, version, applicability, expected behavior and independent evidence. Research actual stack advisories, incident reports and vendor docs; add relevant failures to the approved test plan. Do not use a generic list as a substitute for this research.
