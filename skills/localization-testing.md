# Localization testing

Check translations, formatting and locale-dependent behavior.

Category: Frontend and UX

## Consolidated implementation

[Frontend and UX testing](../workflows/frontend-ux-audit/SKILL.md) · [Standards](../workflows/frontend-ux-audit/references/standards.md) · [Scenario matrix](../workflows/frontend-ux-audit/references/scenarios.md)

Failure to challenge: Locale changes amount or date meaning.

Defensive probe: Exercise long translations, RTL if supported, locale number/date/time formats and timezone boundaries.

Evidence: Locale matrix and actual values.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/frontend-ux-audit.md) · [Hardening results](../workflows/frontend-ux-audit/RESULTS.md)
