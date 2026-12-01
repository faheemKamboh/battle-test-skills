---
name: functional-qa
description: Test acceptance criteria, features, regression and unit, integration or end-to-end behavior.
---

# Functional QA

## Procedure

1. Derive expected results from documented requirements; select critical smoke flows and define acceptance criteria.

2. Partition valid and invalid input classes; exercise boundaries, nulls, duplicates, empty values and representative configuration pairs.

3. Choose unit tests for isolated rules, integration tests for real boundaries and E2E tests for critical journeys. Assert actual persisted state and side effects.

4. Record expected and observed outcomes, reproduce failures, add regression cases and rerun focused and affected suites. Record skips and blockers.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: All required acceptance cases pass with meaningful assertions.

Suggested tools: Test runner, factories, integration database, browser or API runner.

## Coverage

* Unit testing: Check individual functions and classes.
* Integration testing: Check interactions between real components.
* End to end testing: Exercise complete user workflows.
* Regression testing: Check previously working behavior after changes.
* Smoke testing: Check a small set of critical functions.
* Acceptance testing: Check agreed business acceptance criteria.
* Negative testing: Exercise invalid inputs and forbidden operations.
* Boundary value testing: Test values at and around allowed limits.
* Equivalence partitioning: Choose representative cases from input classes.
* Pairwise testing: Exercise pairs of input and configuration values.
