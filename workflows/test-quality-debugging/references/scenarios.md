# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| test-coverage-analysis | Coverage percentage hides untested critical behavior | Map requirements and branch risk to meaningful assertions; inspect uncovered paths | Traceability and coverage gaps |
| test-quality-audit | Assertion passes without observing intended effect | Challenge test by changing actual behavior; verify assertion fails | Mutation or negative control |
| flaky-test-detection | Intermittent pass hides flakiness | Repeat in fresh process, order and seed; capture failure frequency and environmental factors | Run matrix and seed |
| test-suite-optimization | Optimization removes useful test coverage | Compare test behavior, sensitivity and duration before/after | Runtime and equivalent evidence |
| test-data-generation | Fixture data unrealistic or leaks private information | Generate synthetic distributions, boundary states and duplicates; verify representativeness | Fixture provenance and coverage |
| test-isolation-audit | Shared mutable state contaminates tests | Run isolated and randomized order; inspect cleanup and dependencies | Order-dependent reproduction |
| mock-abuse-detection | Mock substitutes behavior under test | Use real integration boundary or validate mock contract; demonstrate mismatch | Real vs mocked result |
| systematic-debugging | Fix targets symptom not cause | Reproduce, isolate first divergence and verify hypothesis before fix | Trace and falsified alternatives |
| regression-test-generation | Regression added after fix never fails on original | Run against faulty baseline and repaired revision without changing assertion | Red/green outputs |
| verification-before-completion | Completion claim uses stale or partial suite output | Bind fresh results to revision and required scope; report failures, skips and blocked checks | Run IDs, commands and exit statuses |
