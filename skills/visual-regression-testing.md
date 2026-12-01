# Visual regression testing

Compare rendered screens against approved baselines.

Category: Frontend and UX

## Consolidated implementation

[Frontend and UX testing](../workflows/frontend-ux-audit/SKILL.md) · [Standards](../workflows/frontend-ux-audit/references/standards.md) · [Scenario matrix](../workflows/frontend-ux-audit/references/scenarios.md)

Failure to challenge: Visual diff approves broken baseline.

Defensive probe: Compare to approved baseline and inspect changed region plus behavior.

Evidence: Baseline revision and diff.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/frontend-ux-audit.md) · [Hardening results](../workflows/frontend-ux-audit/RESULTS.md)
