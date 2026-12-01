# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| ci-cd-audit | CI success omits required job | Inspect actual checks, dependencies and skipped conditions; verify required gates | CI run IDs and job results |
| deployment-verification | Wrong artifact is deployed | Compare source/build digest with observed runtime revision and smoke behavior | Artifact provenance and deployment metadata |
| environment-parity-testing | Staging lacks production-critical behavior | Compare supported versions, topology, flags and dependencies without exposing secrets | Redacted parity matrix |
| configuration-audit | Missing config silently uses unsafe default | Exercise absent/invalid config in sandbox and verify safe failure | Config key policy and startup outcome |
| container-security-audit | Container has excessive runtime privilege | Review image digest, user, capabilities, dependencies and mounted data in authorized environment | Image and runtime configuration |
| backup-verification | Backup exists but is incomplete | Check backup scope, integrity, retention and last successful capture | Backup metadata and verification output |
| restore-verification | Restore returns success with missing records | Restore into isolated target and reconcile keys, values and totals | Restore logs and independent diff |
| deployment-rollback-testing | Rollback incompatible with new schema | Exercise old/new versions against migration and test recovery path | Rollback or forward recovery result |
| zero-downtime-deployment-testing | Rollout creates unavailable interval | Measure bounded rolling deployment and requests; verify readiness and connection draining | Availability time series and revision |
| cold-start-testing | Cold start hits dependency or timeout limits | Measure startup and first request after actual cold conditions | Startup timing and dependency state |
