# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| unit-testing | Unit test passes while rule is wrong | Use independently computed expected values, invalid values and edge conditions | Actual assertions and results |
| integration-testing | Mocks bypass integration contract | Run real local component integration and verify persisted effects | Integration execution and observed state |
| end-to-end-testing | End-to-end success ignores persistence | Complete journey through actual interface then reload and query authoritative state | Journey trace and persisted outcome |
| regression-testing | Regression test never reproduces defect | Run test against known faulty version then repaired version | Red-before and green-after logs |
| smoke-testing | Smoke test proves only homepage | Exercise critical transactions and readiness dependencies | Critical smoke results |
| acceptance-testing | Acceptance criteria inferred from buggy implementation | Compare against approved requirements and independently derived examples | Approved source and case outcomes |
| negative-testing | Invalid inputs still modify state | Test rejection plus absence of side effects | Response and before/after state |
| boundary-value-testing | Off-by-one at range boundary | Exercise min-1, min, min+1, max-1, max, max+1 plus null where applicable | Boundary matrix and results |
| equivalence-partitioning | Equivalence classes miss representation variants | Partition by semantics, type, encoding and state; sample valid and invalid classes | Partitions and representative outcomes |
| pairwise-testing | Pairwise matrix ignores forbidden combinations | Generate constrained pairwise cases; add high-risk higher-order interactions | Coverage and explicit exclusions |
