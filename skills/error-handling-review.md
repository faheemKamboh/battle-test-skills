# Error handling review

Find unhandled failures and misleading error responses.

Category: Code quality and architecture

## Consolidated implementation

[Code and architecture review](../workflows/code-architecture-review/SKILL.md) · [Standards](../workflows/code-architecture-review/references/standards.md) · [Scenario matrix](../workflows/code-architecture-review/references/scenarios.md)

Failure to challenge: Failure gets swallowed or resource leaked.

Defensive probe: Inject bounded exception and inspect result, cleanup, transaction and logging.

Evidence: Error path and cleanup evidence.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/code-architecture-review.md) · [Hardening results](../workflows/code-architecture-review/RESULTS.md)
