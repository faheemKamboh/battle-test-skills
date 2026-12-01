# Code complexity analysis

Identify code that is difficult to understand or change.

Category: Code quality and architecture

## Consolidated implementation

[Code and architecture review](../workflows/code-architecture-review/SKILL.md) · [Standards](../workflows/code-architecture-review/references/standards.md) · [Scenario matrix](../workflows/code-architecture-review/references/scenarios.md)

Failure to challenge: Complex branch hides untested state.

Defensive probe: Enumerate branches and meaningful conditions; target high-risk combinations rather than raw complexity alone.

Evidence: Branch and case evidence.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/code-architecture-review.md) · [Hardening results](../workflows/code-architecture-review/RESULTS.md)
