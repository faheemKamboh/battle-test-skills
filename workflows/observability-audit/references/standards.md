# Standards and documented failures

Reference entry points checked 2026-12-02. Read applicable primary material at execution time, pin the edition and locator, and check newer final guidance. These are candidate sources, not pre-certified requirement mappings. Full ISO text may require access; domain-specific compliance requires an authorized expert.

## OTEL

[OpenTelemetry semantic conventions](https://opentelemetry.io/docs/concepts/semantic-conventions/)

Type: specification; version-specific.

Application: Pin installed conventions and verify telemetry attributes across components.

## SRE-MON

[Google SRE monitoring](https://sre.google/sre-book/monitoring-distributed-systems/)

Type: industry guidance.

Application: Define user-visible indicators, alerting and actionable signals.

## KNIGHT

[SEC Knight Capital order announcement (2013), incident 2012](https://www.sec.gov/newsroom/press-releases/2013-222)

Type: regulator account.

Application: Deployment inconsistency and ignored signals: verify artifact identity, reject unintended effects and alert response.

## AWS-INCIDENT

[AWS S3 disruption February 28, 2017](https://aws.amazon.com/message/41926/)

Type: first-party post-event summary.

Application: Review operational controls, dependencies, restart/recovery behavior and blast-radius limits.

For each adopted requirement, record exact locator, version, applicability, expected behavior and independent evidence. Research actual stack advisories, incident reports and vendor docs; add relevant failures to the approved test plan. Do not use a generic list as a substitute for this research.
