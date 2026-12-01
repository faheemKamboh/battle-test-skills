# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| chaos-engineering | Experiment lacks steady-state baseline | Measure normal state and define bounded fault, abort and cleanup before injecting | Hypothesis and before/during/after metrics |
| network-failure-testing | Intermittent network causes ambiguous commit | Simulate bounded delay/disconnect in isolated service and check retry/consistency | Fault timeline and state |
| database-outage-testing | Database outage yields false success | Temporarily isolate disposable DB; verify readiness, error behavior and recovery | Observed responses and state |
| resource-exhaustion-testing | Resource pressure causes cascading failure | Apply capped isolated CPU/memory/disk pressure; stop at threshold and recover | Resource limits and recovery |
| service-crash-recovery | Crash between steps leaves partially applied work | Restart disposable process at controlled checkpoint and verify persisted state | Checkpoint, restart and state |
| dependency-outage-testing | Dependency outage triggers cascading retries | Simulate unavailable or degraded sandbox dependency and verify bounded fallback | Retry counts and user-visible outcome |
| timeout-testing | Timeout does not cancel downstream work | Check deadline propagation, cancellation and eventual effects | Timing and downstream state |
| background-job-reliability | Job retry duplicates effect or loses work | Use repeated delivery, interrupted job and retry exhaustion in isolated queue | Job IDs, attempts and durable state |
| graceful-degradation-testing | Fallback returns misleading stale data | Verify allowed degradation, freshness indication and restoration | User-visible behavior and source freshness |
| disaster-recovery-testing | Recovery plan has never been exercised | Restore into isolation, measure RTO/RPO against approved objectives and reconcile data | Recovery timeline and restored records |
