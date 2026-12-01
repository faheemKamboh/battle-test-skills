---
name: observability-audit
description: Verify logging, errors, health checks, alerts, tracing, metrics, SLOs and operational costs.
---

# Observability and operations review

## Procedure

1. Identify critical journeys, failure modes, indicators, SLO windows, alert owners and cost budgets.

2. Review correlation, actionable errors and redaction; verify health distinguishes readiness from liveness and reflects dependencies.

3. Trigger a controlled failure in test; trace requests through components and verify errors, metrics and alert delivery. Reconcile successful responses with actual persisted outcomes.

4. Calculate SLOs from the agreed window; inspect cost trends and simulate an incident. Record detection, response and gaps; configuration alone is not proof.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Critical failures are observable and actionable; measured SLOs meet agreed targets.

Suggested tools: OpenTelemetry, log search, monitoring sandbox, metrics, alert history.

## Coverage

* Logging audit: Check log usefulness, consistency and sensitive data handling.
* Error monitoring verification: Confirm expected errors reach monitoring.
* Health check testing: Check that health endpoints reflect actual service state.
* Alert testing: Trigger controlled conditions and check alert delivery.
* Metrics audit: Check that operational metrics are meaningful and accurate.
* Distributed tracing review: Check whether requests can be traced across services.
* Incident response simulation: Exercise incident response with a controlled scenario.
* Silent failure detection: Find operations that appear successful despite failure.
* Slo verification: Measure service behavior against defined objectives.
* Operational cost audit: Identify unnecessary infrastructure consumption.
