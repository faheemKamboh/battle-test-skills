# Skill catalog

Each entry links to its own evaluation record. Each entry has a failure hypothesis, defensive probe, evidence requirement and link to its consolidated workflow. Individual agent evaluations remain pending.

## Discovery and scope

| Skill | Purpose |
| --- | --- |
| [Application discovery](skills/application-discovery.md) | Map the application, its entry points and major components. |
| [Feature inventory](skills/feature-inventory.md) | List existing features and their implementation status. |
| [Requirements traceability](skills/requirements-traceability.md) | Link requirements to code and test evidence. |
| [User journey mapping](skills/user-journey-mapping.md) | Map the paths users take to complete tasks. |
| [Incomplete feature detection](skills/incomplete-feature-detection.md) | Find unfinished functionality. |
| [Placeholder detection](skills/placeholder-detection.md) | Find dummy content, mock responses and unfinished screens. |
| [Dead code detection](skills/dead-code-detection.md) | Identify unreachable or unused code. |
| [Integration mapping](skills/integration-mapping.md) | Document dependencies between application components. |
| [Risk based testing](skills/risk-based-testing.md) | Prioritize tests by likelihood and impact of failure. |
| [Production readiness audit](skills/production-readiness-audit.md) | Assess release readiness against explicit criteria. |

## Code quality and architecture

| Skill | Purpose |
| --- | --- |
| [Deep code review](skills/deep-code-review.md) | Review correctness and edge cases in source code. |
| [Architecture audit](skills/architecture-audit.md) | Examine component boundaries and architectural risks. |
| [Design pattern review](skills/design-pattern-review.md) | Check whether design patterns fit the problem. |
| [Code complexity analysis](skills/code-complexity-analysis.md) | Identify code that is difficult to understand or change. |
| [Duplication detection](skills/duplication-detection.md) | Find duplicated business rules and implementation. |
| [Technical debt audit](skills/technical-debt-audit.md) | Identify shortcuts that increase future maintenance cost. |
| [Dependency audit](skills/dependency-audit.md) | Review dependency necessity, maintenance and compatibility. |
| [Error handling review](skills/error-handling-review.md) | Find unhandled failures and misleading error responses. |
| [Refactoring safety](skills/refactoring-safety.md) | Check that refactoring preserves intended behavior. |
| [Maintainability review](skills/maintainability-review.md) | Assess readability, ownership and ease of change. |

## Functional testing

| Skill | Purpose |
| --- | --- |
| [Unit testing](skills/unit-testing.md) | Check individual functions and classes. |
| [Integration testing](skills/integration-testing.md) | Check interactions between real components. |
| [End to end testing](skills/end-to-end-testing.md) | Exercise complete user workflows. |
| [Regression testing](skills/regression-testing.md) | Check previously working behavior after changes. |
| [Smoke testing](skills/smoke-testing.md) | Check a small set of critical functions. |
| [Acceptance testing](skills/acceptance-testing.md) | Check agreed business acceptance criteria. |
| [Negative testing](skills/negative-testing.md) | Exercise invalid inputs and forbidden operations. |
| [Boundary value testing](skills/boundary-value-testing.md) | Test values at and around allowed limits. |
| [Equivalence partitioning](skills/equivalence-partitioning.md) | Choose representative cases from input classes. |
| [Pairwise testing](skills/pairwise-testing.md) | Exercise pairs of input and configuration values. |

## Adversarial testing

| Skill | Purpose |
| --- | --- |
| [Exploratory testing](skills/exploratory-testing.md) | Explore behavior beyond scripted test cases. |
| [Monkey testing](skills/monkey-testing.md) | Try unexpected sequences of actions in a test environment. |
| [Fuzz testing](skills/fuzz-testing.md) | Generate unusual and malformed test inputs. |
| [Property based testing](skills/property-based-testing.md) | Generate cases to check general behavioral properties. |
| [Mutation testing](skills/mutation-testing.md) | Measure whether tests catch deliberately introduced defects. |
| [Differential testing](skills/differential-testing.md) | Compare behavior between implementations. |
| [Metamorphic testing](skills/metamorphic-testing.md) | Check expected relationships between related inputs and outputs. |
| [State machine testing](skills/state-machine-testing.md) | Exercise allowed and forbidden state transitions. |
| [Adversarial user simulation](skills/adversarial-user-simulation.md) | Test unusual or abusive user behavior within an authorized environment. |
| [Combinatorial testing](skills/combinatorial-testing.md) | Exercise interactions among multiple inputs and settings. |

## Frontend and UX

| Skill | Purpose |
| --- | --- |
| [Browser testing](skills/browser-testing.md) | Exercise the running application in a real browser. |
| [Cross browser testing](skills/cross-browser-testing.md) | Compare behavior in supported browsers. |
| [Responsive design testing](skills/responsive-design-testing.md) | Check layout at supported viewport sizes. |
| [Visual regression testing](skills/visual-regression-testing.md) | Compare rendered screens against approved baselines. |
| [Accessibility audit](skills/accessibility-audit.md) | Check keyboard access, semantics and accessibility criteria. |
| [Form testing](skills/form-testing.md) | Exercise forms, validation and submission behavior. |
| [Navigation audit](skills/navigation-audit.md) | Check links and navigation paths. |
| [Frontend state testing](skills/frontend-state-testing.md) | Check consistency between interface and server state. |
| [Usability audit](skills/usability-audit.md) | Identify confusing interactions and unnecessary steps. |
| [Localization testing](skills/localization-testing.md) | Check translations, formatting and locale-dependent behavior. |

## API and integrations

| Skill | Purpose |
| --- | --- |
| [Api testing](skills/api-testing.md) | Check endpoint behavior and responses. |
| [Api contract testing](skills/api-contract-testing.md) | Verify agreements between API providers and consumers. |
| [Api schema validation](skills/api-schema-validation.md) | Check payloads against documented schemas. |
| [Api version compatibility](skills/api-version-compatibility.md) | Identify breaking changes for existing clients. |
| [Api error testing](skills/api-error-testing.md) | Check status codes and error payloads. |
| [Webhook testing](skills/webhook-testing.md) | Check delivery, verification and repeated events. |
| [Third party integration testing](skills/third-party-integration-testing.md) | Check integrations and their failure behavior. |
| [Retry behavior testing](skills/retry-behavior-testing.md) | Check retry limits, delays and side effects. |
| [Idempotency testing](skills/idempotency-testing.md) | Check that repeated requests do not duplicate effects. |
| [Rate limit testing](skills/rate-limit-testing.md) | Check request limits and recovery after throttling. |

## Security

| Skill | Purpose |
| --- | --- |
| [Threat modeling](skills/threat-modeling.md) | Identify assets, trust boundaries and credible threats. |
| [Owasp security audit](skills/owasp-security-audit.md) | Evaluate applicable OWASP security requirements. |
| [Static security analysis](skills/static-security-analysis.md) | Inspect source code for security weaknesses. |
| [Dynamic security testing](skills/dynamic-security-testing.md) | Check a running, authorized test application for vulnerabilities. |
| [Authentication testing](skills/authentication-testing.md) | Check sign-in, sign-out and account recovery. |
| [Authorization testing](skills/authorization-testing.md) | Check access controls for each relevant resource and action. |
| [Privilege escalation testing](skills/privilege-escalation-testing.md) | Check that low-privilege test accounts cannot exceed their permissions. |
| [Tenant isolation testing](skills/tenant-isolation-testing.md) | Verify isolation between test tenants. |
| [Injection testing](skills/injection-testing.md) | Check handling of untrusted input in an authorized test environment. |
| [Session security testing](skills/session-security-testing.md) | Check session lifetime, invalidation and cookie controls. |
| [File upload security](skills/file-upload-security.md) | Check upload validation and storage access controls. |
| [Secret scanning](skills/secret-scanning.md) | Find accidentally committed secrets without exposing their values. |
| [Dependency vulnerability scanning](skills/dependency-vulnerability-scanning.md) | Check dependencies against vulnerability advisories. |
| [Security header audit](skills/security-header-audit.md) | Check applicable HTTP security headers. |
| [Data privacy audit](skills/data-privacy-audit.md) | Check sensitive data handling and unnecessary exposure. |

## Database and integrity

| Skill | Purpose |
| --- | --- |
| [Database schema audit](skills/database-schema-audit.md) | Review tables, types and relationships. |
| [Database constraint testing](skills/database-constraint-testing.md) | Check database-enforced invariants. |
| [Referential integrity testing](skills/referential-integrity-testing.md) | Check that relationships remain valid. |
| [Transaction integrity testing](skills/transaction-integrity-testing.md) | Check atomicity and consistency across operations. |
| [Race condition testing](skills/race-condition-testing.md) | Identify incorrect outcomes from overlapping operations. |
| [Deadlock testing](skills/deadlock-testing.md) | Check handling of competing database locks. |
| [Duplicate data detection](skills/duplicate-data-detection.md) | Find unintended duplicate records. |
| [Orphan record detection](skills/orphan-record-detection.md) | Find records with missing required relationships. |
| [Database migration testing](skills/database-migration-testing.md) | Check schema and data changes on representative test data. |
| [Migration rollback testing](skills/migration-rollback-testing.md) | Check reversal or documented recovery from migrations. |
| [Data import validation](skills/data-import-validation.md) | Check completeness and accuracy of imported records. |
| [Data export validation](skills/data-export-validation.md) | Check completeness and accuracy of exported records. |
| [Legacy data reconciliation](skills/legacy-data-reconciliation.md) | Compare migrated data with its original source. |
| [Database index audit](skills/database-index-audit.md) | Check indexing against query patterns. |
| [Large dataset testing](skills/large-dataset-testing.md) | Exercise behavior at realistic record counts. |

## Business and financial logic

| Skill | Purpose |
| --- | --- |
| [Business invariant testing](skills/business-invariant-testing.md) | Verify business rules that must always hold. |
| [Financial calculation audit](skills/financial-calculation-audit.md) | Check financial calculations against known examples. |
| [Decimal precision testing](skills/decimal-precision-testing.md) | Check currency precision and rounding rules. |
| [Ledger reconciliation](skills/ledger-reconciliation.md) | Reconcile ledger entries with underlying transactions. |
| [Balance integrity testing](skills/balance-integrity-testing.md) | Check balances against their transaction history. |
| [Payment integrity testing](skills/payment-integrity-testing.md) | Check payment recording and duplicate prevention. |
| [Inventory reconciliation](skills/inventory-reconciliation.md) | Compare stock records with expected movements. |
| [Business rule conflict testing](skills/business-rule-conflict-testing.md) | Identify contradictory or ambiguous business rules. |
| [Historical data integrity](skills/historical-data-integrity.md) | Verify that historical records and reports remain accurate. |
| [Audit trail verification](skills/audit-trail-verification.md) | Check traceability of sensitive changes. |

## Performance

| Skill | Purpose |
| --- | --- |
| [Performance profiling](skills/performance-profiling.md) | Identify slow execution paths using measurements. |
| [Load testing](skills/load-testing.md) | Measure performance under expected traffic. |
| [Stress testing](skills/stress-testing.md) | Measure behavior beyond expected capacity in a controlled environment. |
| [Spike testing](skills/spike-testing.md) | Measure response to sudden traffic increases. |
| [Soak testing](skills/soak-testing.md) | Measure behavior under sustained traffic. |
| [Concurrency testing](skills/concurrency-testing.md) | Exercise simultaneous operations and users. |
| [Memory leak detection](skills/memory-leak-detection.md) | Check memory usage over repeated workloads. |
| [Query performance audit](skills/query-performance-audit.md) | Inspect expensive queries and execution plans. |
| [N plus one detection](skills/n-plus-one-detection.md) | Find repeated queries caused by inefficient data access. |
| [Capacity planning](skills/capacity-planning.md) | Estimate resources needed for a defined workload. |

## Reliability and recovery

| Skill | Purpose |
| --- | --- |
| [Chaos engineering](skills/chaos-engineering.md) | Introduce controlled failures in an isolated environment. |
| [Network failure testing](skills/network-failure-testing.md) | Check behavior during interrupted or degraded connections. |
| [Database outage testing](skills/database-outage-testing.md) | Check behavior when the test database is unavailable. |
| [Resource exhaustion testing](skills/resource-exhaustion-testing.md) | Check behavior under controlled resource constraints. |
| [Service crash recovery](skills/service-crash-recovery.md) | Check recovery after an application process stops. |
| [Dependency outage testing](skills/dependency-outage-testing.md) | Check behavior when external dependencies fail. |
| [Timeout testing](skills/timeout-testing.md) | Check handling of operations that exceed deadlines. |
| [Background job reliability](skills/background-job-reliability.md) | Check job failures, retries and duplicate execution. |
| [Graceful degradation testing](skills/graceful-degradation-testing.md) | Check which functions remain available during partial failures. |
| [Disaster recovery testing](skills/disaster-recovery-testing.md) | Verify recovery procedures in an isolated environment. |

## Infrastructure and deployment

| Skill | Purpose |
| --- | --- |
| [Ci cd audit](skills/ci-cd-audit.md) | Review build, test and deployment pipeline controls. |
| [Deployment verification](skills/deployment-verification.md) | Check application health and behavior after deployment. |
| [Environment parity testing](skills/environment-parity-testing.md) | Identify relevant differences between environments. |
| [Configuration audit](skills/configuration-audit.md) | Check application and infrastructure configuration. |
| [Container security audit](skills/container-security-audit.md) | Review container images and runtime settings. |
| [Backup verification](skills/backup-verification.md) | Check backup creation and integrity. |
| [Restore verification](skills/restore-verification.md) | Restore a backup into an isolated environment and validate it. |
| [Deployment rollback testing](skills/deployment-rollback-testing.md) | Verify recovery from a faulty deployment. |
| [Zero downtime deployment testing](skills/zero-downtime-deployment-testing.md) | Check availability during a release. |
| [Cold start testing](skills/cold-start-testing.md) | Measure startup and first-request behavior. |

## Observability

| Skill | Purpose |
| --- | --- |
| [Logging audit](skills/logging-audit.md) | Check log usefulness, consistency and sensitive data handling. |
| [Error monitoring verification](skills/error-monitoring-verification.md) | Confirm expected errors reach monitoring. |
| [Health check testing](skills/health-check-testing.md) | Check that health endpoints reflect actual service state. |
| [Alert testing](skills/alert-testing.md) | Trigger controlled conditions and check alert delivery. |
| [Metrics audit](skills/metrics-audit.md) | Check that operational metrics are meaningful and accurate. |
| [Distributed tracing review](skills/distributed-tracing-review.md) | Check whether requests can be traced across services. |
| [Incident response simulation](skills/incident-response-simulation.md) | Exercise incident response with a controlled scenario. |
| [Silent failure detection](skills/silent-failure-detection.md) | Find operations that appear successful despite failure. |
| [Slo verification](skills/slo-verification.md) | Measure service behavior against defined objectives. |
| [Operational cost audit](skills/operational-cost-audit.md) | Identify unnecessary infrastructure consumption. |

## Test quality and debugging

| Skill | Purpose |
| --- | --- |
| [Test coverage analysis](skills/test-coverage-analysis.md) | Identify behavior that has no meaningful test coverage. |
| [Test quality audit](skills/test-quality-audit.md) | Review assertions, test design and evidence of correctness. |
| [Flaky test detection](skills/flaky-test-detection.md) | Identify inconsistent test outcomes. |
| [Test suite optimization](skills/test-suite-optimization.md) | Reduce test execution cost without weakening coverage. |
| [Test data generation](skills/test-data-generation.md) | Create representative synthetic test data. |
| [Test isolation audit](skills/test-isolation-audit.md) | Check dependencies between tests and shared state. |
| [Mock abuse detection](skills/mock-abuse-detection.md) | Find tests that substitute away the behavior under test. |
| [Systematic debugging](skills/systematic-debugging.md) | Reproduce defects and isolate their root causes. |
| [Regression test generation](skills/regression-test-generation.md) | Add tests that reproduce confirmed defects. |
| [Verification before completion](skills/verification-before-completion.md) | Check actual evidence before marking work complete. |

## AI and agent auditing

| Skill | Purpose |
| --- | --- |
| [Ai generated code audit](skills/ai-generated-code-audit.md) | Review AI-generated code for correctness and maintainability. |
| [Hallucinated api detection](skills/hallucinated-api-detection.md) | Check referenced methods, packages and interfaces against actual definitions. |
| [Implementation plan verification](skills/implementation-plan-verification.md) | Compare implementation with agreed requirements and plans. |
| [Independent agent review](skills/independent-agent-review.md) | Obtain an independent review of implementation and evidence. |
| [Adversarial code review](skills/adversarial-code-review.md) | Challenge assumptions and seek counterexamples in code. |
| [Prompt injection testing](skills/prompt-injection-testing.md) | Check AI-enabled applications against untrusted instructions in an authorized environment. |
| [Llm output validation](skills/llm-output-validation.md) | Check generated outputs against expected schemas and constraints. |
| [Agent permission audit](skills/agent-permission-audit.md) | Check agent access to tools, data and execution environments. |
| [False success detection](skills/false-success-detection.md) | Identify completion claims unsupported by test evidence. |
| [Skill effectiveness testing](skills/skill-effectiveness-testing.md) | Measure whether a skill improves results over a baseline. |
