---
name: reliability-chaos-testing
description: Test resilience, dependency outages, resource pressure, crash recovery and disaster recovery.
---

# Reliability and recovery testing

## Procedure

1. Define steady state, recovery objectives, fault scope, abort limits and cleanup. Use only disposable or explicitly authorized test environments.

2. Introduce bounded faults individually: network delay/disconnect, dependency/database unavailability, process restart, timeout and resource pressure.

3. Observe availability, data integrity, retries, queue behavior and graceful degradation. Exercise interrupted writes and repeated jobs.

4. Remove faults, verify recovery, check queues and data for loss or duplicates; exercise disaster recovery in isolation. Record timeline, recovery time, loss and cleanup.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Recovery meets agreed objectives without unexplained loss or duplicates.

Suggested tools: Toxiproxy, local fault injection, sandbox dependencies, queue and metrics.

## Coverage

* Chaos engineering: Introduce controlled failures in an isolated environment.
* Network failure testing: Check behavior during interrupted or degraded connections.
* Database outage testing: Check behavior when the test database is unavailable.
* Resource exhaustion testing: Check behavior under controlled resource constraints.
* Service crash recovery: Check recovery after an application process stops.
* Dependency outage testing: Check behavior when external dependencies fail.
* Timeout testing: Check handling of operations that exceed deadlines.
* Background job reliability: Check job failures, retries and duplicate execution.
* Graceful degradation testing: Check which functions remain available during partial failures.
* Disaster recovery testing: Verify recovery procedures in an isolated environment.
