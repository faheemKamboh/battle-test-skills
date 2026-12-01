---
name: discovery-audit
description: Review an unfamiliar application, map requirements and features, or assess release readiness.
---

# Application discovery

## Procedure

1. Read actual routes, entry points, manifests, schema, README and configuration. Map components, actors, dependencies and integrations.

2. Trace requirements to implementation, tests and complete user journeys. Record missing, partial and unverified features separately.

3. Inspect TODOs, placeholders, disabled actions, stub responses and unused paths. Confirm suspected dead code through references or execution.

4. Rank risks by impact and likelihood; prioritize data loss, authorization, money and critical journeys. Define release criteria and report uncovered requirements.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: All critical requirements have implementation and test evidence.

Suggested tools: Repository search, route listing, dependency graph, browser.

## Coverage

* Application discovery: Map the application, its entry points and major components.
* Feature inventory: List existing features and their implementation status.
* Requirements traceability: Link requirements to code and test evidence.
* User journey mapping: Map the paths users take to complete tasks.
* Incomplete feature detection: Find unfinished functionality.
* Placeholder detection: Find dummy content, mock responses and unfinished screens.
* Dead code detection: Identify unreachable or unused code.
* Integration mapping: Document dependencies between application components.
* Risk based testing: Prioritize tests by likelihood and impact of failure.
* Production readiness audit: Assess release readiness against explicit criteria.
