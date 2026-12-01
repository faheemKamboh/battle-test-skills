# Business invariant testing

Verify business rules that must always hold.

Category: Business and financial logic

## Consolidated implementation

[Business and financial integrity](../workflows/business-financial-audit/SKILL.md) · [Standards](../workflows/business-financial-audit/references/standards.md) · [Scenario matrix](../workflows/business-financial-audit/references/scenarios.md)

Failure to challenge: Invariant holds per operation but fails across sequence.

Defensive probe: Generate permitted and prohibited sequences; compare independent invariant after every step.

Evidence: Sequence and expected/actual state.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/business-financial-audit.md) · [Hardening results](../workflows/business-financial-audit/RESULTS.md)
