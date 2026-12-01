# Deep code review

Review correctness and edge cases in source code.

Category: Code quality and architecture

## Consolidated implementation

[Code and architecture review](../workflows/code-architecture-review/SKILL.md) · [Standards](../workflows/code-architecture-review/references/standards.md) · [Scenario matrix](../workflows/code-architecture-review/references/scenarios.md)

Failure to challenge: Diff appears correct but caller violates an assumption.

Defensive probe: Trace inputs, nulls, failures, callers and external contracts; reproduce a counterexample.

Evidence: File lines, actual input and outcome.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/code-architecture-review.md) · [Hardening results](../workflows/code-architecture-review/RESULTS.md)
