# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| application-discovery | Hidden worker or scheduled entry point | Inventory routes, workers, tasks, CLI and webhooks; reconcile with repository manifests and runtime registry | Entry-point inventory with unmatched items |
| feature-inventory | Documented feature is missing or only partly wired | Trace each advertised feature from user action to durable outcome; exercise disabled and partially implemented paths | Feature matrix with runtime or source trace |
| requirements-traceability | Requirement silently contradicted by code | Trace approved requirement to implementation and acceptance test; surface disagreements rather than inventing rules | Requirement IDs and conflicting observations |
| user-journey-mapping | Alternative actor or interrupted journey omitted | Trace each critical journey for role, initial state, alternate entry, failure and recovery | Journey graph and completed or blocked transitions |
| incomplete-feature-detection | Happy-path UI hides an unfinished backend | Exercise incomplete operations to persistence; examine fallback and error paths | Actual side effects and missing steps |
| placeholder-detection | Demo content or placeholder response passes superficial check | Compare synthetic and real integrations in test; confirm placeholder reachability | Stub location and observed response |
| dead-code-detection | Dynamic registration makes code appear unused | Check reflection, plugin loading, references and runtime coverage before calling code dead | Reference and runtime evidence |
| integration-mapping | Unmapped dependency or hidden integration | Trace outbound calls and job/event flows; compare manifests and runtime traffic | Dependency graph including owners and failure modes |
| risk-based-testing | High-impact risk omitted by popularity ranking | Rank by impact, likelihood and detectability; challenge money, privacy and irreversible changes first | Risk register and rationale |
| production-readiness-audit | Release summary hides unknowns | Reconcile all critical requirements and open findings with gate evidence; label uncovered areas | Coverage ledger and unresolved blockers |
