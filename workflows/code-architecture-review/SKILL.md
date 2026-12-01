---
name: code-architecture-review
description: Review code correctness, architecture, debt, dependency changes and safe refactoring.
---

# Code and architecture review

## Procedure

1. Read requirements, changed functions and callers; establish a behavioral baseline. Trace critical paths, failure handling and resource cleanup.

2. Review boundaries, coupling, duplicated rules, complexity, design patterns and dependencies. Verify APIs against installed definitions, versions and lockfiles.

3. Reproduce confirmed defects with focused tests and distinguish correctness issues from preferences. Review long-term maintainability and debt.

4. Use small behavior-preserving refactors with regression tests; rerun focused and affected suites. Report severity, location, consequence and evidence.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Critical findings are resolved or block release; refactoring preserves documented behavior.

Suggested tools: Git diff, linters, static analysis, lockfiles, test runner.

## Coverage

* Deep code review: Review correctness and edge cases in source code.
* Architecture audit: Examine component boundaries and architectural risks.
* Design pattern review: Check whether design patterns fit the problem.
* Code complexity analysis: Identify code that is difficult to understand or change.
* Duplication detection: Find duplicated business rules and implementation.
* Technical debt audit: Identify shortcuts that increase future maintenance cost.
* Dependency audit: Review dependency necessity, maintenance and compatibility.
* Error handling review: Find unhandled failures and misleading error responses.
* Refactoring safety: Check that refactoring preserves intended behavior.
* Maintainability review: Assess readability, ownership and ease of change.
