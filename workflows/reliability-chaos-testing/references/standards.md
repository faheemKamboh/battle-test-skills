# Standards and documented failures

Reference entry points checked 2026-12-02. Read applicable primary material at execution time, pin the edition and locator, and check newer final guidance. These are candidate sources, not pre-certified requirement mappings. Full ISO text may require access; domain-specific compliance requires an authorized expert.

## CHAOS

[Principles of Chaos Engineering (2019 update)](https://principlesofchaos.org/)

Type: community guidance.

Application: Define steady state, controlled fault and minimized blast radius.

## SRE-LAUNCH

[Google SRE launch checklist](https://sre.google/sre-book/launch-checklist/)

Type: industry guidance.

Application: Use capacity, recovery, deployment and operational readiness practices.

## GITHUB-INCIDENT

[GitHub October 21, 2018 incident](https://github.blog/news-insights/company-news/october21-incident-report/)

Type: first-party postmortem.

Application: Network partition and database failover produced inconsistent state: test recovery, replication and reconciliation.

## AWS-INCIDENT

[AWS S3 disruption February 28, 2017](https://aws.amazon.com/message/41926/)

Type: first-party post-event summary.

Application: Review operational controls, dependencies, restart/recovery behavior and blast-radius limits.

For each adopted requirement, record exact locator, version, applicability, expected behavior and independent evidence. Research actual stack advisories, incident reports and vendor docs; add relevant failures to the approved test plan. Do not use a generic list as a substitute for this research.
