# Standards and documented failures

Reference entry points checked 2026-12-02. Read applicable primary material at execution time, pin the edition and locator, and check newer final guidance. These are candidate sources, not pre-certified requirement mappings. Full ISO text may require access; domain-specific compliance requires an authorized expert.

## SRE-LAUNCH

[Google SRE launch checklist](https://sre.google/sre-book/launch-checklist/)

Type: industry guidance.

Application: Use capacity, recovery, deployment and operational readiness practices.

## SRE-MON

[Google SRE monitoring](https://sre.google/sre-book/monitoring-distributed-systems/)

Type: industry guidance.

Application: Define user-visible indicators, alerting and actionable signals.

## CLOUDFLARE

[Cloudflare July 2, 2019 incident](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

Type: first-party postmortem.

Application: CPU exhaustion following a deployed rule and missing protection: test resource bounds, regression controls and rollout containment.

For each adopted requirement, record exact locator, version, applicability, expected behavior and independent evidence. Research actual stack advisories, incident reports and vendor docs; add relevant failures to the approved test plan. Do not use a generic list as a substitute for this research.
