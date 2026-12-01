# Slo verification

Measure service behavior against defined objectives.

Category: Observability

## Consolidated implementation

[Observability and operations review](../workflows/observability-audit/SKILL.md) · [Standards](../workflows/observability-audit/references/standards.md) · [Scenario matrix](../workflows/observability-audit/references/scenarios.md)

Failure to challenge: SLO denominator or window is wrong.

Defensive probe: Compute independently using approved SLI, window and exclusions.

Evidence: Formula, raw counts and result.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/observability-audit.md) · [Hardening results](../workflows/observability-audit/RESULTS.md)
