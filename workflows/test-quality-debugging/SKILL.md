---
name: test-quality-debugging
description: Review coverage, assertions, mocks, flaky tests, execution cost and root causes.
---

# Test quality and debugging

## Procedure

1. Reproduce the defect, record environment and seed, trace the first incorrect state and test one hypothesis at a time.

2. Map critical behavior to meaningful assertions; inspect coverage gaps, mock misuse, fixtures and isolation. Coverage percentage is not correctness.

3. Repeat tests independently and in different orders; profile slow setup and optimize without weakening checks.

4. Add a regression that fails before the fix; fix the cause, verify the regression and affected suites with fresh output. Record skipped tests, surviving mutations and nondeterministic outcomes.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Regression evidence is fresh and critical assertions observe real behavior.

Suggested tools: Test runner, coverage, mutation tester, profiler, deterministic seeds.

## Coverage

* Test coverage analysis: Identify behavior that has no meaningful test coverage.
* Test quality audit: Review assertions, test design and evidence of correctness.
* Flaky test detection: Identify inconsistent test outcomes.
* Test suite optimization: Reduce test execution cost without weakening coverage.
* Test data generation: Create representative synthetic test data.
* Test isolation audit: Check dependencies between tests and shared state.
* Mock abuse detection: Find tests that substitute away the behavior under test.
* Systematic debugging: Reproduce defects and isolate their root causes.
* Regression test generation: Add tests that reproduce confirmed defects.
* Verification before completion: Check actual evidence before marking work complete.
