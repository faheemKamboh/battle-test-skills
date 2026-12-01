# Balance integrity testing

Check balances against their transaction history.

Category: Business and financial logic

## Consolidated implementation

[Business and financial integrity](../workflows/business-financial-audit/SKILL.md) · [Standards](../workflows/business-financial-audit/references/standards.md) · [Scenario matrix](../workflows/business-financial-audit/references/scenarios.md)

Failure to challenge: Balance changes after backdated edit.

Defensive probe: Recompute opening, movements and closing by effective date and entity.

Evidence: Independent period reconciliation.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/business-financial-audit.md) · [Hardening results](../workflows/business-financial-audit/RESULTS.md)
