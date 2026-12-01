# Api error testing

Check status codes and error payloads.

Category: API and integrations

## Consolidated implementation

[API and integration testing](../workflows/api-integration-audit/SKILL.md) · [Standards](../workflows/api-integration-audit/references/standards.md) · [Scenario matrix](../workflows/api-integration-audit/references/scenarios.md)

Failure to challenge: Misleading status or leaked error details.

Defensive probe: Check HTTP semantics and stable sanitized problem responses.

Evidence: Status, headers and body.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/api-integration-audit.md) · [Hardening results](../workflows/api-integration-audit/RESULTS.md)
