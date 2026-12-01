# References

Potential sources for implementations and testing guidance. Inclusion is not an endorsement or a completed evaluation. Check each project's current license and instructions before reuse; this repository does not redistribute their files.

| Source | Focus |
| --- | --- |
| [QA Skills](https://github.com/petrkindlmann/qa-skills) | Quality assurance |
| [Software Tester Skills](https://github.com/mejbaurbahar/software-tester-skills) | Software testing |
| [Superpowers](https://github.com/obra/superpowers) | Development and debugging workflows |
| [Trail of Bits Skills](https://github.com/trailofbits/skills) | Security engineering |
| [Borghei Claude Skills](https://github.com/borghei/Claude-Skills) | Engineering and operations |
| [Arjun Prabhulal's Agent Skills](https://github.com/arjunprabhulal/agent-skills) | Engineering |
| [J4flmao Agent Skills](https://github.com/j4flmao/agent-skills) | Engineering |
| [MQ Malagris Agent Skills](https://github.com/mqmalagris/agent-skills) | Review and auditing |
| [Anthropic Skills](https://github.com/anthropics/skills) | Agent skills |
| [OpenAI Skills](https://github.com/openai/skills) | Agent skills |
| [Playwright best practices](https://github.com/currents-dev/playwright-best-practices-skill) | Browser tests |
| [OWASP ASVS](https://owasp.org/projects/ASVS/) | Security requirements |
| [OWASP WSTG](https://owasp.org/www-project-web-security-testing-guide/) | Web security testing |
| [Google SRE](https://sre.google/sre-book/launch-checklist/) | Production readiness |

## References reviewed for consolidation

The following sources informed original workflows; no third-party skill files were copied or executed.

* [Anthropic webapp testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing): browser execution and evidence.
* [Anthropic skill creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator): concrete evaluation cases.
* [Superpowers verification](https://github.com/obra/superpowers/tree/main/skills/verification-before-completion): fresh evidence before completion.
* [Superpowers debugging](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging): reproduce and trace failures.
* [Trail of Bits property-based testing](https://github.com/trailofbits/skills/tree/main/plugins/property-based-testing): meaningful properties and counterexamples.
* [OpenAI threat model](https://github.com/openai/skills/tree/main/skills/.curated/security-threat-model): assets and trust boundaries.
* [Playwright best practices](https://playwright.dev/docs/best-practices): observable browser behavior.
* [OWASP WSTG](https://wstg.owasp.org/): security testing methodology.

## Primary sources for version 2

Entry points checked 2026-12-02. A referenced standard is not automatically applicable; resolve version and requirement locator at execution time. Incident lessons are guidance, not formal requirements.

* ISO25010: [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html). formal product quality model. Use quality characteristics to structure coverage; full text may require licensed access.
* ISO29119: [ISO/IEC/IEEE 29119-2:2021](https://www.iso.org/standard/79428.html). formal test process standard. Use the public scope and applicable licensed text; do not claim clause compliance from the abstract.
* GOOGLE-REVIEW: [Google Engineering Practices](https://google.github.io/eng-practices/). community/industry guidance; living. Review design, correctness, complexity, tests and code health.
* SSDF: [NIST SP 800-218 v1.1 final](https://csrc.nist.gov/pubs/sp/800/218/final). government guidance. Use secure development practices; check newer final editions, not draft as binding.
* NIST-VERIFY: [NIST IR 8397 (2021)](https://csrc.nist.gov/pubs/ir/8397/final). government guidance. Combine verification techniques and negative tests.
* NIST-COMB: [NIST combinatorial testing](https://www.nist.gov/programs-projects/combinatorial-testing). research and guidance; living. Choose interaction strength based on risk, constraints and evidence.
* WCAG22: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). W3C Recommendation. Select applicable conformance level and criterion identifiers.
* WAI-TOOLS: [W3C WAI evaluation tools guidance](https://www.w3.org/WAI/test-evaluate/tools/selecting/). community guidance; living. Use manual checks where automated tools cannot establish conformance.
* OPENAPI: [OpenAPI 3.2.1 (2026-09-10)](https://spec.openapis.org/oas/v3.2.1.html). specification. Use the application's actual supported version/dialect, not necessarily the newest.
* HTTP: [RFC 9110 (2022)](https://www.rfc-editor.org/rfc/rfc9110.html). IETF standards-track. Check method, status, caching and representation semantics.
* PROBLEM: [RFC 9457 (2023)](https://www.rfc-editor.org/rfc/rfc9457.html). IETF standards-track. Check problem details if that contract is adopted.
* OWASP-API: [OWASP API Security Top 10 (2023)](https://owasp.org/projects/api-security-project). risk awareness guidance. Use risks to generate controls; not a complete compliance standard.
* ASVS: [OWASP ASVS 5.0.0](https://owasp.org/projects/ASVS). verification standard. Choose applicable assurance level and exact versioned control IDs.
* WSTG: [OWASP WSTG](https://wstg.owasp.org/). testing guide; select stable version. Pin the actual test guide edition and test identifiers; distinguish development content.
* CWE: [MITRE CWE Top 25 (2025 edition)](https://cwe.mitre.org/top25/archive/2025/2025_cwe_top25). weakness taxonomy and prioritization. Use weakness patterns for defensive checks; inspect newer editions when relevant.
* PG-ISO: [PostgreSQL transaction isolation documentation](https://www.postgresql.org/docs/current/transaction-iso.html). vendor reference; version-specific. Pin actual database engine/version and isolation level; for another engine use its official docs.
* IAS2: [IAS 2 Inventories](https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/). accounting standard; applicability depends on jurisdiction/entity. Verify inventory rules with the responsible domain owner.
* IAS8: [IAS 8](https://www.ifrs.org/issued-standards/list-of-standards/ias-8-basis-of-preparation-of-financial-statements/). accounting standard; applicability depends on effective edition/jurisdiction. Check effective edition and approved correction/reporting policy.
* SRE-LAUNCH: [Google SRE launch checklist](https://sre.google/sre-book/launch-checklist/). industry guidance. Use capacity, recovery, deployment and operational readiness practices.
* SRE-MON: [Google SRE monitoring](https://sre.google/sre-book/monitoring-distributed-systems/). industry guidance. Define user-visible indicators, alerting and actionable signals.
* CHAOS: [Principles of Chaos Engineering (2019 update)](https://principlesofchaos.org/). community guidance. Define steady state, controlled fault and minimized blast radius.
* SLSA: [SLSA v1.2](https://slsa.dev/spec/v1.2/). industry consensus specification. Validate source/build provenance at the chosen level.
* OTEL: [OpenTelemetry semantic conventions](https://opentelemetry.io/docs/concepts/semantic-conventions/). specification; version-specific. Pin installed conventions and verify telemetry attributes across components.
* AI-RMF: [NIST AI RMF 1.0 / AI 600-1](https://www.nist.gov/itl/ai-risk-management-framework). risk management guidance; revision underway. Map risks, measurements and controls; check final revisions.
* GENAI: [OWASP GenAI Security, LLM Top 10 2026](https://genai.owasp.org/initiative/owasp-top-10-for-llm-and-genai/). community guidance. Evaluate actual controls at model/tool/data boundaries.
* AGENT-SKILLS: [Agent Skills specification](https://agentskills.io/specification). open format specification; living. Keep standalone skills compact with progressive loading.
* CLOUDFLARE: [Cloudflare July 2, 2019 incident](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/). first-party postmortem. CPU exhaustion following a deployed rule and missing protection: test resource bounds, regression controls and rollout containment.
* KNIGHT: [SEC Knight Capital order announcement (2013), incident 2012](https://www.sec.gov/newsroom/press-releases/2013-222). regulator account. Deployment inconsistency and ignored signals: verify artifact identity, reject unintended effects and alert response.
* GITHUB-INCIDENT: [GitHub October 21, 2018 incident](https://github.blog/news-insights/company-news/october21-incident-report/). first-party postmortem. Network partition and database failover produced inconsistent state: test recovery, replication and reconciliation.
* AWS-INCIDENT: [AWS S3 disruption February 28, 2017](https://aws.amazon.com/message/41926/). first-party post-event summary. Review operational controls, dependencies, restart/recovery behavior and blast-radius limits.
